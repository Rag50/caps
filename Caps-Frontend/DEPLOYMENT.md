# CapsAI Frontend Deployment Guide - Google Cloud Platform

This document outlines the step-by-step process for deploying the CapsAI frontend application on Google Cloud Platform.

## Prerequisites

- SSH access to the GCP instance
- PM2 process manager installed
- Git repository access
- Node.js and npm installed

## Deployment Steps..

### 1. Connect to Server.

```bash
# SSH into your GCP instance
ssh [username]@[server-ip]/
```

### 2. Navigate to Application Directory

```bash
# Change to the service directory
cd /srv

# Navigate to the app folder
cd app

# Enter the CapsAI frontend directory
cd Caps-Frontend
```

### 3. Check Current Process Status

```bash
# List all PM2 processes to check current status
pm2 list
```

### 4. Stop the Application

```bash
# Stop the CapsAI application
pm2 stop capsai
```

### 5. Clean Up Previous Build Artifacts

```bash
# Navigate to public directory
cd public

# Remove existing sitemap if present (prevents conflicts)
rm sitemap-0.xml

# Return to root directory
cd ..
```

### 6. Pull Latest Changes

```bash
# Fetch and merge latest changes from repository
git pull origin main
```

### 7. Build the Application

```bash
# Build the production version of the application
npm run build
```

### 8. Start the Application

```bash
# Start the CapsAI application with PM2
pm2 start npm --name "capsai" -- run start

```

### 9. Verify Deployment

```bash
# Check that all processes are running correctly
pm2 list
```

**Expected Output:** All processes should show status as "online"

### 10. Exit Server

```bash
# Return to home directory
cd

# Exit SSH session
exit
```


### Rollback Process
```bash
# If deployment fails, rollback to previous version
pm2 stop capsai
git reset --hard HEAD~1
npm run build
pm2 start capsai
```

## Security Notes

- Always verify the source of changes before pulling
- Monitor application logs after deployment
- Keep regular backups of the application
- Ensure firewall rules are properly configured

## Support

For deployment issues, check:
1. PM2 process logs: `pm2 logs capsai`
2. System logs: `sudo journalctl -u capsai`

---

**Last Updated:** 17 October 2025  
