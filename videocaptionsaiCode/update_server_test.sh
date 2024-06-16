#!/bin/bash
startTime=$(date +%s)

date
source ~/.envrc

cd ~/projects/videocaptionsai

## Fetch the current commit hash before pulling changes
current_commit=$(git rev-parse HEAD)

git reset --hard
git pull | grep "Already up to date."
if [ $? -eq 0 ]; then
    echo "Already up to date. No changes to deploy."
    exit 0
fi

cd build
npm install
cd ..

# backend build
cd backend
pm2 stop backend
pm2 delete backend
npm install
cd ..

pm2 start --name "backend" backend/index.js

# frontend build
cd frontend
npm install
npm run build
pm2 stop frontend
pm2 delete frontend
pm2 start npm --name "frontend" -- start
cd ..

## alert build deployed
endTime=$(date +%s)
durationMins=$((($endTime - $startTime) / 60))
durationSecs=$((($endTime - $startTime) % 60))
echo "Deployment took $durationMins minutes and $durationSecs seconds"

# ## Compare the new commit hash with the current one to ensure the deployment was successful
# new_commit=$(git rev-parse HEAD)
# if [ "$current_commit" != "$new_commit" ]; then
aws ses send-email --from 'dev+alerts@exponentialhost.com' --to 'dev+alerts@exponentialhost.com' \
    --subject "Build deployed" --region ap-south-1 \
    --html "\
            <b>Get Magic Link Server</b>
            <br/><br/>
            <div style=\"font-family: monospace\">\
                $(git log --pretty=full -1) \
            </div>\
            <br/><br/>\
            <b>Host</b>: $HOSTNAME <br/><br/>\
            Took $durationMins minutes and $durationSecs seconds"
