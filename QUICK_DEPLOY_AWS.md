# ⚡ Quick AWS Deployment Guide

## 🎯 Overview

This guide will help you deploy your Hint Generation System to AWS in **under 2 hours**.

---

## 📋 Prerequisites Checklist

Before starting, make sure you have:

- [ ] AWS account with billing configured
- [ ] AWS CLI installed and configured (`aws configure`)
- [ ] OpenRouter API key
- [ ] SSH key pair (.pem file) for EC2
- [ ] Domain name (optional but recommended)

---

## 🚀 Deployment Steps (30 Minutes)

### STEP 1: Create AWS Resources (10 minutes)

#### 1.1 Create EC2 Instance

```bash
# Via AWS Console:
1. Go to EC2 → Launch Instance
2. Name: hint-generation-backend
3. AMI: Ubuntu Server 22.04 LTS
4. Instance Type: t3.medium
5. Key Pair: Create new or select existing
6. Security Group: Allow ports 22, 80, 443
7. Storage: 30 GB
8. Launch Instance
```

#### 1.2 Create Elastic IP

```bash
1. EC2 → Elastic IPs → Allocate
2. Associate with your EC2 instance
3. Note the IP: ___________________
```

#### 1.3 Create RDS Database

```bash
1. RDS → Create Database
2. Engine: PostgreSQL 15
3. Template: Free tier
4. DB Name: hint_generation_db
5. Username: postgres
6. Password: [Create strong password]
7. Note credentials:
   - Endpoint: _______________________
   - Password: _______________________
```

#### 1.4 Create S3 Bucket

```bash
aws s3 mb s3://hint-generation-frontend-YOUR_NAME --region us-east-1

# Enable static website hosting
aws s3 website s3://hint-generation-frontend-YOUR_NAME \
    --index-document index.html \
    --error-document index.html
```

---

### STEP 2: Deploy Backend (15 minutes)

#### 2.1 Connect to EC2

```bash
chmod 400 your-key.pem
ssh -i your-key.pem ubuntu@YOUR_ELASTIC_IP
```

#### 2.2 Upload Code

**Option A: Using Git**
```bash
cd /var/www
sudo git clone https://github.com/yourusername/Hint_Generation.git hint_generation
sudo chown -R ubuntu:ubuntu hint_generation
```

**Option B: Using SCP (from local machine)**
```bash
scp -i your-key.pem -r "c:\Users\admin\Documents\Git Cloud\Hint_Generation\backend" ubuntu@YOUR_ELASTIC_IP:/tmp/
ssh -i your-key.pem ubuntu@YOUR_ELASTIC_IP
sudo mkdir -p /var/www/hint_generation
sudo mv /tmp/backend /var/www/hint_generation/
sudo chown -R ubuntu:ubuntu /var/www/hint_generation
```

#### 2.3 Run Deployment Script

```bash
cd /var/www/hint_generation/backend
chmod +x deploy.sh
./deploy.sh
```

#### 2.4 Configure Environment

```bash
nano .env

# Update these values:
OPENROUTER_API_KEY=sk-or-v1-YOUR_KEY
DB_PASSWORD=YOUR_RDS_PASSWORD
DB_HOST=YOUR_RDS_ENDPOINT
EC2_PUBLIC_IP=YOUR_ELASTIC_IP
CORS_ALLOWED_ORIGINS=https://yourdomain.com

# Save: Ctrl+O, Enter, Ctrl+X
```

#### 2.5 Run Migrations

```bash
source venv/bin/activate
python manage.py migrate
python manage.py collectstatic --noinput
sudo systemctl restart gunicorn
```

#### 2.6 Test Backend

```bash
curl http://localhost/api/
# Should return: {"hints": "http://localhost/api/hints/"}
```

---

### STEP 3: Deploy Frontend (5 minutes)

#### 3.1 Build Frontend (on local machine)

```bash
cd "c:\Users\admin\Documents\Git Cloud\Hint_Generation\frontend"

# Update .env.production
echo REACT_APP_API_URL=http://YOUR_ELASTIC_IP/api > .env.production

# Build
npm run build
```

#### 3.2 Upload to S3

```bash
aws s3 sync build/ s3://hint-generation-frontend-YOUR_NAME --delete
```

#### 3.3 Test Frontend

```bash
# Open in browser:
http://hint-generation-frontend-YOUR_NAME.s3-website-us-east-1.amazonaws.com
```

---

## ✅ Verification (5 minutes)

### Backend Checks

```bash
# SSH to EC2
ssh -i your-key.pem ubuntu@YOUR_ELASTIC_IP

# Check Gunicorn
sudo systemctl status gunicorn

# Check Nginx
sudo systemctl status nginx

# Check logs
sudo journalctl -u gunicorn -n 50
sudo tail -f /var/log/nginx/error.log
```

### Frontend Checks

1. Open frontend URL in browser
2. Open browser console (F12)
3. Fill in problem form
4. Request a hint
5. Verify hint appears

---

## 🔧 Common Issues & Fixes

### Issue 1: Backend API returns 502 Bad Gateway

**Fix:**
```bash
sudo systemctl status gunicorn
sudo journalctl -u gunicorn -n 100
# Check for errors, usually .env misconfiguration
```

### Issue 2: Frontend can't connect to backend

**Fix:**
```bash
# Check CORS settings in backend/.env
CORS_ALLOWED_ORIGINS=http://your-s3-url.amazonaws.com

# Restart Gunicorn
sudo systemctl restart gunicorn
```

### Issue 3: Database connection error

**Fix:**
```bash
# Verify RDS security group allows EC2 access
# Test connection:
psql -h YOUR_RDS_ENDPOINT -U postgres -d hint_generation_db
```

### Issue 4: Static files not loading

**Fix:**
```bash
cd /var/www/hint_generation/backend
source venv/bin/activate
python manage.py collectstatic --noinput
sudo systemctl restart gunicorn
sudo systemctl restart nginx
```

---

## 🎯 Next Steps (Optional)

### 1. Set Up HTTPS (Recommended)

```bash
# On EC2
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d api.yourdomain.com
```

### 2. Set Up CloudFront (Recommended)

```bash
1. CloudFront → Create Distribution
2. Origin: S3 bucket
3. Viewer Protocol: Redirect HTTP to HTTPS
4. Note CloudFront URL
```

### 3. Configure Custom Domain

```bash
1. Route 53 → Create Hosted Zone
2. Add A record: api.yourdomain.com → EC2 Elastic IP
3. Add CNAME: www.yourdomain.com → CloudFront URL
```

### 4. Set Up Monitoring

```bash
1. CloudWatch → Create Alarms
2. Monitor: EC2 CPU, RDS CPU, Disk Space
3. Set up SNS notifications
```

---

## 💰 Cost Estimate

| Service | Cost/Month |
|---------|------------|
| EC2 t3.medium | $30 |
| RDS db.t3.micro | $15 |
| S3 + CloudFront | $5 |
| **Total** | **~$50/month** |

**Cost Saving Tips:**
- Use t3.small instead of t3.medium: Save $15/month
- Use RDS free tier (first 12 months): Save $15/month
- Reserved instances: Save 30-60%

---

## 📞 Support Commands

### View Logs
```bash
# Gunicorn logs
sudo journalctl -u gunicorn -f

# Nginx logs
sudo tail -f /var/log/nginx/error.log
sudo tail -f /var/log/nginx/access.log

# Django logs
sudo tail -f /var/log/django/hint_generation.log
```

### Restart Services
```bash
sudo systemctl restart gunicorn
sudo systemctl restart nginx
```

### Update Code
```bash
cd /var/www/hint_generation
git pull
source backend/venv/bin/activate
pip install -r backend/requirements_production.txt
python backend/manage.py migrate
python backend/manage.py collectstatic --noinput
sudo systemctl restart gunicorn
```

---

## ✅ Deployment Checklist

- [ ] EC2 instance created and running
- [ ] Elastic IP allocated and associated
- [ ] RDS database created
- [ ] S3 bucket created
- [ ] Backend deployed to EC2
- [ ] .env file configured
- [ ] Database migrations run
- [ ] Gunicorn running
- [ ] Nginx running
- [ ] Backend API accessible
- [ ] Frontend built
- [ ] Frontend uploaded to S3
- [ ] Frontend accessible
- [ ] Hint generation working end-to-end
- [ ] HTTPS configured (optional)
- [ ] Custom domain configured (optional)
- [ ] Monitoring set up (optional)

---

## 🎉 Success!

Your application is now live on AWS!

**Access URLs:**
- Frontend: http://your-s3-bucket.s3-website-us-east-1.amazonaws.com
- Backend API: http://YOUR_ELASTIC_IP/api/

**Next:** Set up HTTPS and custom domain for production use.

---

## 📚 Additional Resources

- [Full AWS Deployment Guide](AWS_DEPLOYMENT_GUIDE.md)
- [Backend Deploy Script](backend/deploy.sh)
- [Frontend Deploy Script](deploy_frontend.sh)
- [Production Settings](backend/hint_system/settings_production.py)

---

**Need Help?** Check the logs first:
```bash
sudo journalctl -u gunicorn -n 100
sudo tail -f /var/log/nginx/error.log
```

