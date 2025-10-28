# 🚀 AWS Deployment Guide - Complete Step-by-Step

## 📋 Table of Contents
1. [Architecture Overview](#architecture-overview)
2. [Prerequisites](#prerequisites)
3. [AWS Services Setup](#aws-services-setup)
4. [Backend Preparation](#backend-preparation)
5. [Frontend Preparation](#frontend-preparation)
6. [Deployment Steps](#deployment-steps)
7. [Post-Deployment Configuration](#post-deployment-configuration)
8. [Testing & Verification](#testing--verification)
9. [Cost Estimation](#cost-estimation)

---

## 🏗️ Architecture Overview

### Recommended AWS Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         AWS Cloud                            │
│                                                              │
│  ┌──────────────┐         ┌──────────────┐                 │
│  │   Route 53   │────────▶│  CloudFront  │                 │
│  │   (DNS)      │         │   (CDN)      │                 │
│  └──────────────┘         └──────┬───────┘                 │
│                                   │                          │
│                    ┌──────────────┴──────────────┐          │
│                    │                             │          │
│            ┌───────▼────────┐          ┌────────▼────────┐ │
│            │   S3 Bucket    │          │   EC2 Instance  │ │
│            │  (React Build) │          │  (Django API)   │ │
│            └────────────────┘          └────────┬────────┘ │
│                                                  │          │
│                                        ┌─────────▼────────┐ │
│                                        │   RDS PostgreSQL │ │
│                                        │   (Database)     │ │
│                                        └──────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

### Components:
- **Frontend**: React app → S3 + CloudFront
- **Backend**: Django API → EC2 + Nginx + Gunicorn
- **Database**: PostgreSQL → RDS
- **DNS**: Route 53 (optional)
- **SSL**: AWS Certificate Manager

---

## ✅ Prerequisites

### 1. AWS Account
- [ ] AWS account created
- [ ] Billing alerts configured
- [ ] IAM user with admin access

### 2. Local Tools
- [ ] AWS CLI installed
- [ ] Git installed
- [ ] Node.js & npm installed
- [ ] Python 3.11+ installed

### 3. API Keys
- [ ] OpenRouter API key
- [ ] LangSmith API key (optional)

### 4. Domain (Optional)
- [ ] Domain name purchased
- [ ] Access to DNS settings

---

## 🔧 AWS Services Setup

### Step 1: Create EC2 Instance (Backend)

#### 1.1 Launch EC2 Instance

```bash
# Via AWS Console:
1. Go to EC2 Dashboard
2. Click "Launch Instance"
3. Configure:
   - Name: hint-generation-backend
   - AMI: Ubuntu Server 22.04 LTS
   - Instance Type: t3.medium (2 vCPU, 4 GB RAM)
   - Key Pair: Create new or use existing
   - Security Group: Create new
   - Storage: 30 GB gp3
```

#### 1.2 Configure Security Group

**Inbound Rules:**
```
Type            Protocol    Port    Source          Description
SSH             TCP         22      Your IP         SSH access
HTTP            TCP         80      0.0.0.0/0       HTTP traffic
HTTPS           TCP         443     0.0.0.0/0       HTTPS traffic
Custom TCP      TCP         8000    0.0.0.0/0       Django (temp, remove later)
```

#### 1.3 Allocate Elastic IP

```bash
1. Go to EC2 → Elastic IPs
2. Click "Allocate Elastic IP address"
3. Associate with your EC2 instance
4. Note the IP address
```

---

### Step 2: Create RDS Database (PostgreSQL)

#### 2.1 Launch RDS Instance

```bash
# Via AWS Console:
1. Go to RDS Dashboard
2. Click "Create database"
3. Configure:
   - Engine: PostgreSQL 15.x
   - Template: Free tier (or Production)
   - DB Instance: db.t3.micro (Free tier) or db.t3.small
   - DB Name: hint_generation_db
   - Master Username: postgres
   - Master Password: [Create strong password]
   - Storage: 20 GB gp3
   - Public Access: No
   - VPC Security Group: Create new
```

#### 2.2 Configure RDS Security Group

**Inbound Rules:**
```
Type            Protocol    Port    Source                  Description
PostgreSQL      TCP         5432    EC2 Security Group      Allow EC2 access
```

#### 2.3 Note Database Credentials

```
Endpoint: hint-generation-db.xxxxxxxxx.us-east-1.rds.amazonaws.com
Port: 5432
Database: hint_generation_db
Username: postgres
Password: [your-password]
```

---

### Step 3: Create S3 Bucket (Frontend)

#### 3.1 Create Bucket

```bash
# Via AWS CLI:
aws s3 mb s3://hint-generation-frontend --region us-east-1

# Or via Console:
1. Go to S3 Dashboard
2. Click "Create bucket"
3. Bucket name: hint-generation-frontend
4. Region: us-east-1
5. Uncheck "Block all public access"
6. Create bucket
```

#### 3.2 Enable Static Website Hosting

```bash
1. Select bucket → Properties
2. Scroll to "Static website hosting"
3. Enable
4. Index document: index.html
5. Error document: index.html
6. Save
```

#### 3.3 Configure Bucket Policy

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::hint-generation-frontend/*"
    }
  ]
}
```

---

### Step 4: Create CloudFront Distribution (Optional but Recommended)

```bash
1. Go to CloudFront Dashboard
2. Click "Create Distribution"
3. Configure:
   - Origin Domain: hint-generation-frontend.s3.amazonaws.com
   - Origin Path: (leave empty)
   - Viewer Protocol Policy: Redirect HTTP to HTTPS
   - Allowed HTTP Methods: GET, HEAD, OPTIONS
   - Cache Policy: CachingOptimized
   - Default Root Object: index.html
4. Create distribution
5. Note CloudFront URL: d1234567890abc.cloudfront.net
```

---

## 🔨 Backend Preparation

### Step 1: Update Django Settings for Production

Create `backend/hint_system/settings_production.py`:

```python
from .settings import *
import os

# Security Settings
DEBUG = False
SECRET_KEY = os.getenv('DJANGO_SECRET_KEY')
ALLOWED_HOSTS = [
    os.getenv('BACKEND_DOMAIN', ''),  # e.g., 'api.yourdomain.com'
    os.getenv('EC2_PUBLIC_IP', ''),   # EC2 Elastic IP
    'localhost',
    '127.0.0.1',
]

# Database - PostgreSQL on RDS
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': os.getenv('DB_NAME', 'hint_generation_db'),
        'USER': os.getenv('DB_USER', 'postgres'),
        'PASSWORD': os.getenv('DB_PASSWORD'),
        'HOST': os.getenv('DB_HOST'),  # RDS endpoint
        'PORT': os.getenv('DB_PORT', '5432'),
    }
}

# Static files
STATIC_URL = '/static/'
STATIC_ROOT = os.path.join(BASE_DIR, 'staticfiles')

# CORS - Update with your frontend domain
CORS_ALLOWED_ORIGINS = [
    'https://yourdomain.com',
    'https://d1234567890abc.cloudfront.net',  # CloudFront URL
    'http://localhost:3000',  # For local testing
]

# Security Headers
SECURE_SSL_REDIRECT = True
SESSION_COOKIE_SECURE = True
CSRF_COOKIE_SECURE = True
SECURE_BROWSER_XSS_FILTER = True
SECURE_CONTENT_TYPE_NOSNIFF = True
X_FRAME_OPTIONS = 'DENY'

# Logging
LOGGING = {
    'version': 1,
    'disable_existing_loggers': False,
    'handlers': {
        'file': {
            'level': 'INFO',
            'class': 'logging.FileHandler',
            'filename': '/var/log/django/hint_generation.log',
        },
        'console': {
            'class': 'logging.StreamHandler',
        },
    },
    'root': {
        'handlers': ['console', 'file'],
        'level': 'INFO',
    },
}
```

### Step 2: Create Production Requirements

Create `backend/requirements_production.txt`:

```txt
# Include all from requirements.txt
-r requirements.txt

# Production-specific packages
gunicorn==21.2.0
psycopg2-binary==2.9.10
whitenoise==6.6.0
```

### Step 3: Create Deployment Scripts

Create `backend/deploy.sh`:

```bash
#!/bin/bash

# Update system
sudo apt update && sudo apt upgrade -y

# Install Python and dependencies
sudo apt install -y python3.11 python3.11-venv python3-pip nginx postgresql-client

# Create app directory
sudo mkdir -p /var/www/hint_generation
sudo chown -R ubuntu:ubuntu /var/www/hint_generation

# Clone or copy your code
cd /var/www/hint_generation

# Create virtual environment
python3.11 -m venv venv
source venv/bin/activate

# Install dependencies
pip install --upgrade pip
pip install -r requirements_production.txt

# Create .env file
cat > .env << EOF
DJANGO_SECRET_KEY=$(python -c 'from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())')
DJANGO_SETTINGS_MODULE=hint_system.settings_production
DEBUG=False
OPENROUTER_API_KEY=your_openrouter_key_here
LANGSMITH_API_KEY=your_langsmith_key_here
DB_NAME=hint_generation_db
DB_USER=postgres
DB_PASSWORD=your_rds_password_here
DB_HOST=your-rds-endpoint.rds.amazonaws.com
DB_PORT=5432
BACKEND_DOMAIN=your-domain.com
EC2_PUBLIC_IP=your-elastic-ip
EOF

# Run migrations
python manage.py migrate

# Collect static files
python manage.py collectstatic --noinput

# Create log directory
sudo mkdir -p /var/log/django
sudo chown -R ubuntu:ubuntu /var/log/django

echo "✅ Backend setup complete!"
```

---

## 🎨 Frontend Preparation

### Step 1: Update API URL

Edit `frontend/src/services/api.js`:

```javascript
// Use environment variable for API URL
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://127.0.0.1:8000/api';

export const requestHint = async (hintData) => {
  const response = await axios.post(`${API_BASE_URL}/hints/request_hint/`, hintData);
  return response.data;
};

export const checkAutoTrigger = async (checkData) => {
  const response = await axios.post(`${API_BASE_URL}/hints/check_auto_trigger/`, checkData);
  return response.data;
};
```

### Step 2: Create Production Environment File

Create `frontend/.env.production`:

```env
REACT_APP_API_URL=https://your-backend-domain.com/api
```

### Step 3: Build Frontend

```bash
cd frontend
npm run build
```

This creates a `build/` folder with optimized production files.

---

## 🚀 Deployment Steps

### PHASE 1: Deploy Backend to EC2

#### Step 1: Connect to EC2

```bash
# Download your .pem key file
# Set permissions
chmod 400 your-key.pem

# Connect via SSH
ssh -i your-key.pem ubuntu@YOUR_ELASTIC_IP
```

#### Step 2: Upload Code to EC2

**Option A: Using Git (Recommended)**

```bash
# On EC2 instance
cd /var/www
sudo git clone https://github.com/yourusername/Hint_Generation.git hint_generation
sudo chown -R ubuntu:ubuntu hint_generation
cd hint_generation/backend
```

**Option B: Using SCP**

```bash
# From your local machine
scp -i your-key.pem -r "c:\Users\admin\Documents\Git Cloud\Hint_Generation\backend" ubuntu@YOUR_ELASTIC_IP:/var/www/hint_generation/
```

#### Step 3: Run Deployment Script

```bash
# On EC2 instance
cd /var/www/hint_generation/backend
chmod +x deploy.sh
./deploy.sh

# Edit .env with actual values
nano .env
```

#### Step 4: Configure Gunicorn

Create `/etc/systemd/system/gunicorn.service`:

```ini
[Unit]
Description=Gunicorn daemon for Hint Generation
After=network.target

[Service]
User=ubuntu
Group=www-data
WorkingDirectory=/var/www/hint_generation/backend
Environment="PATH=/var/www/hint_generation/backend/venv/bin"
EnvironmentFile=/var/www/hint_generation/backend/.env
ExecStart=/var/www/hint_generation/backend/venv/bin/gunicorn \
    --workers 3 \
    --bind unix:/var/www/hint_generation/backend/gunicorn.sock \
    --timeout 300 \
    hint_system.wsgi:application

[Install]
WantedBy=multi-user.target
```

**Start Gunicorn:**

```bash
sudo systemctl start gunicorn
sudo systemctl enable gunicorn
sudo systemctl status gunicorn
```

#### Step 5: Configure Nginx

Create `/etc/nginx/sites-available/hint_generation`:

```nginx
server {
    listen 80;
    server_name YOUR_ELASTIC_IP your-domain.com;

    client_max_body_size 10M;

    location /static/ {
        alias /var/www/hint_generation/backend/staticfiles/;
    }

    location /api/ {
        proxy_pass http://unix:/var/www/hint_generation/backend/gunicorn.sock;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 300s;
        proxy_connect_timeout 300s;
    }

    location / {
        proxy_pass http://unix:/var/www/hint_generation/backend/gunicorn.sock;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

**Enable Nginx:**

```bash
sudo ln -s /etc/nginx/sites-available/hint_generation /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
sudo systemctl enable nginx
```

#### Step 6: Test Backend

```bash
# Check if backend is running
curl http://YOUR_ELASTIC_IP/api/

# Should return: {"hints": "http://YOUR_ELASTIC_IP/api/hints/"}
```

---

### PHASE 2: Deploy Frontend to S3

#### Step 1: Build Frontend with Production API URL

```bash
# On your local machine
cd "c:\Users\admin\Documents\Git Cloud\Hint_Generation\frontend"

# Create .env.production
echo REACT_APP_API_URL=http://YOUR_ELASTIC_IP/api > .env.production

# Build
npm run build
```

#### Step 2: Upload to S3

```bash
# Install AWS CLI if not already installed
# Configure AWS CLI
aws configure
# Enter: Access Key ID, Secret Access Key, Region (us-east-1), Output format (json)

# Upload build folder to S3
aws s3 sync build/ s3://hint-generation-frontend --delete

# Verify
aws s3 ls s3://hint-generation-frontend/
```

#### Step 3: Invalidate CloudFront Cache (if using CloudFront)

```bash
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
```

#### Step 4: Test Frontend

```bash
# Open in browser:
# S3: http://hint-generation-frontend.s3-website-us-east-1.amazonaws.com
# CloudFront: https://d1234567890abc.cloudfront.net
```

---

### PHASE 3: Configure SSL (HTTPS)

#### Step 1: Request SSL Certificate (AWS Certificate Manager)

```bash
1. Go to AWS Certificate Manager
2. Click "Request certificate"
3. Choose "Request a public certificate"
4. Domain names:
   - yourdomain.com
   - www.yourdomain.com
   - api.yourdomain.com
5. Validation method: DNS validation
6. Request certificate
7. Add CNAME records to your DNS (Route 53 or your domain provider)
8. Wait for validation (5-30 minutes)
```

#### Step 2: Add SSL to CloudFront

```bash
1. Go to CloudFront → Your Distribution
2. Edit → General
3. Alternate Domain Names (CNAMEs): yourdomain.com, www.yourdomain.com
4. Custom SSL Certificate: Select your ACM certificate
5. Save changes
```

#### Step 3: Configure SSL on EC2 (Using Certbot)

```bash
# On EC2 instance
sudo apt install -y certbot python3-certbot-nginx

# Get certificate
sudo certbot --nginx -d api.yourdomain.com

# Auto-renewal
sudo systemctl status certbot.timer
```

#### Step 4: Update Nginx for HTTPS

Nginx config will be auto-updated by Certbot. Verify:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

---

### PHASE 4: Configure DNS (Route 53 or Your Provider)

#### Using Route 53:

```bash
1. Go to Route 53 → Hosted Zones
2. Create hosted zone for yourdomain.com
3. Create records:

   A Record:
   - Name: api.yourdomain.com
   - Type: A
   - Value: YOUR_ELASTIC_IP

   CNAME Record:
   - Name: www.yourdomain.com
   - Type: CNAME
   - Value: d1234567890abc.cloudfront.net

   A Record (Alias):
   - Name: yourdomain.com
   - Type: A - Alias
   - Value: CloudFront distribution
```

---

## ✅ Post-Deployment Configuration

### 1. Update Frontend Environment

```bash
# Rebuild frontend with production domain
cd frontend
echo REACT_APP_API_URL=https://api.yourdomain.com/api > .env.production
npm run build
aws s3 sync build/ s3://hint-generation-frontend --delete
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
```

### 2. Update Django CORS Settings

```bash
# On EC2, edit .env
nano /var/www/hint_generation/backend/.env

# Add:
CORS_ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com

# Restart Gunicorn
sudo systemctl restart gunicorn
```

### 3. Set Up Monitoring

**CloudWatch Alarms:**
```bash
1. Go to CloudWatch → Alarms
2. Create alarms for:
   - EC2 CPU > 80%
   - RDS CPU > 80%
   - RDS Storage < 20%
   - CloudFront 5xx errors
```

### 4. Set Up Backups

**RDS Automated Backups:**
```bash
1. Go to RDS → Your Database
2. Modify
3. Backup retention period: 7 days
4. Backup window: Choose time
5. Apply immediately
```

**EC2 Snapshots:**
```bash
1. Go to EC2 → Volumes
2. Select volume → Actions → Create Snapshot
3. Set up automated snapshots using AWS Backup
```

---

## 🧪 Testing & Verification

### Backend Tests

```bash
# Test API endpoint
curl https://api.yourdomain.com/api/

# Test hint generation
curl -X POST https://api.yourdomain.com/api/hints/request_hint/ \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": 123,
    "problem_id": 1,
    "user_code": "def test(): pass",
    "problem_data": {
      "title": "Test Problem",
      "description": "Test",
      "difficulty": "Easy"
    },
    "user_progress": {
      "attempts": 1,
      "failed_attempts": 0,
      "hint_level": 1
    }
  }'
```

### Frontend Tests

```bash
1. Open https://yourdomain.com
2. Fill in problem form
3. Write code
4. Request hint
5. Verify hint appears
6. Check browser console for errors
7. Test on mobile devices
```

### Performance Tests

```bash
# Load testing with Apache Bench
ab -n 100 -c 10 https://api.yourdomain.com/api/

# Monitor CloudWatch metrics
# Check response times
# Verify auto-scaling (if configured)
```

---

## 💰 Cost Estimation

### Monthly Costs (Approximate)

| Service | Configuration | Monthly Cost |
|---------|--------------|--------------|
| EC2 (t3.medium) | 2 vCPU, 4 GB RAM | $30 |
| RDS (db.t3.micro) | Free tier / $15 | $0-15 |
| S3 | 5 GB storage, 10k requests | $0.50 |
| CloudFront | 50 GB transfer | $4 |
| Route 53 | 1 hosted zone | $0.50 |
| Data Transfer | 50 GB out | $4.50 |
| **Total** | | **$39.50 - $54.50** |

### Cost Optimization Tips:

1. **Use Reserved Instances** - Save 30-60% on EC2
2. **Enable S3 Lifecycle Policies** - Move old data to cheaper storage
3. **Use CloudFront Caching** - Reduce origin requests
4. **Right-size EC2** - Start with t3.small, scale up if needed
5. **Use RDS Free Tier** - First 12 months free
6. **Set up Billing Alerts** - Get notified at $10, $25, $50

---

## 📝 Quick Reference Commands

### Backend Management

```bash
# SSH to EC2
ssh -i your-key.pem ubuntu@YOUR_ELASTIC_IP

# View logs
sudo journalctl -u gunicorn -f
sudo tail -f /var/log/nginx/error.log
sudo tail -f /var/log/django/hint_generation.log

# Restart services
sudo systemctl restart gunicorn
sudo systemctl restart nginx

# Update code
cd /var/www/hint_generation
git pull
source backend/venv/bin/activate
pip install -r backend/requirements_production.txt
python backend/manage.py migrate
python backend/manage.py collectstatic --noinput
sudo systemctl restart gunicorn
```

### Frontend Deployment

```bash
# Build and deploy
cd frontend
npm run build
aws s3 sync build/ s3://hint-generation-frontend --delete
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
```

### Database Management

```bash
# Connect to RDS
psql -h your-rds-endpoint.rds.amazonaws.com -U postgres -d hint_generation_db

# Backup database
pg_dump -h your-rds-endpoint.rds.amazonaws.com -U postgres hint_generation_db > backup.sql

# Restore database
psql -h your-rds-endpoint.rds.amazonaws.com -U postgres hint_generation_db < backup.sql
```

---

## 🎯 Next Steps

1. ✅ Complete AWS services setup
2. ✅ Deploy backend to EC2
3. ✅ Deploy frontend to S3
4. ✅ Configure SSL certificates
5. ✅ Set up custom domain
6. ✅ Configure monitoring
7. ✅ Test production environment
8. ✅ Set up CI/CD (GitHub Actions)

---

**🎉 Congratulations! Your application is now live on AWS!**

Access your app at: **https://yourdomain.com**


