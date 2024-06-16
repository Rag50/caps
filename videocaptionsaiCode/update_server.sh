#!/bin/bash

build_log=""

startTime=$(date +%s)

build_log="$startTime \n "

date
# Source the environment configuration
source ~/.envrc
build_log="$build_log source  \n "

# Change to the project directory
cd ~/projects/videocaptionsai
build_log="$build_log cd to videocaptionsai \n "

## Fetch the current commit hash before pulling changes
current_commit=$(git rev-parse HEAD)

git reset --hard
build_log="$build_log git: reset head \n "
git pull | grep "Already up to date."

if [ $? -eq 0 ]; then
    echo "Already up to date. No changes to deploy."
    exit 0
fi

cd build
build_log="$build_log cd to build \n "
npm install
build_log="$build_log npm install in build \n "
cd ..

## Refresh Frontend
# Navigate to the frontend directory
cd frontend || exit 1
build_log="$build_log cd to frontend \n "

# Install npm dependencies
if ! npm install; then
    echo "Frontend npm install failed. Deployment aborted."
    build_log="{$build_log}Frontend npm install failed \n "

    # Send an email notification
    aws ses send-email --from 'dev+alerts@exponentialhost.com' --to 'dev+alerts@exponentialhost.com' \
        --subject "Frontend Npm Install Failed" --region ap-south-1 \
        --html "Frontend build failed on $HOSTNAME\n{$build_log}" \

    exit 1
fi
build_log="$build_log Frontend npm install\n"

# Build the frontend
if ! BUILD_DIR=temp npm run build; then
    echo "Frontend build failed. Deployment aborted."
    build_log="{$build_log}Frontend build failed \n "

    # Send an email notification
    aws ses send-email --from 'dev+alerts@exponentialhost.com' --to 'dev+alerts@exponentialhost.com' \
        --subject "Frontend Build Failed" --region ap-south-1 \
        --html "Frontend build failed on $HOSTNAME\n{$build_log}" \

    exit 1
fi
build_log="$build_log Frontend build complete \n "

# Clean up and move the build artifacts
rm -rf .next
mv temp .next
build_log="$build_log Clean up and move the build artifacts \n "

# Stop, delete, and restart the frontend using PM2
pm2 stop videocaptions-frontend
pm2 delete videocaptions-frontend
pm2 start npm --name "videocaptions-frontend" -- start
build_log="$build_log Stop, delete, and restart the frontend using PM2 \n "

# Return to the original directory
cd ..

## Backend build and Refresh backend
# Navigate to the backend directory
cd backend || exit 1
build_log="$build_log cd to backend \n "

# Install npm dependencies
if ! npm install; then
    echo "Backend npm install failed. Deployment aborted."
    build_log="$build_log Backend npm install failed \n "

    # Send an email notification
    aws ses send-email --from 'dev+alerts@exponentialhost.com' --to 'dev+alerts@exponentialhost.com' \
        --subject "Backend Npm Install Failed" --region ap-south-1 \
        --html "Frontend build failed on $HOSTNAME\n$build_log" \

    exit 1
fi
build_log="$build_log Backend npm install \n "

# Return to the original directory
cd ..

# Stop and delete the existing backend process from PM2
pm2 stop videocaptions-backend
pm2 delete videocaptions-backend

# Start the backend process using PM2
pm2 start --name "videocaptions-backend" backend/index.js
build_log="$build_log Stop, Delete and Start the backend process using PM2 \n "

## alert build deployed
endTime=$(date +%s)
durationMins=$((($endTime - $startTime) / 60))
durationSecs=$((($endTime - $startTime) % 60))
echo "Deployment took $durationMins minutes and $durationSecs seconds"
build_log="$build_log Deployment took $durationMins minutes and $durationSecs"

echo

# ## Compare the new commit hash with the current one to ensure the deployment was successful
# new_commit=$(git rev-parse HEAD)
# if [ "$current_commit" != "$new_commit" ]; then
aws ses send-email --from 'dev+alerts@exponentialhost.com' --to 'dev+alerts@exponentialhost.com' \
    --subject "Build deployed" --region ap-south-1 \
    --html "\
            <b>Video Captions Server</b>
            <br/><br/>
            <div style=\"font-family: monospace\">\
                $(git log --pretty=full -1) \
            </div>\
            <br/><br/>\
            <b>Host</b>: $HOSTNAME <br/><br/>\
            Took $durationMins minutes and $durationSecs seconds<br/><br/> \
            ${build_log}" \
