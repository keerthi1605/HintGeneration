# 🚀 AWS Deployment Cheatsheet

## 📋 Quick Reference Commands

### AWS Setup

```bash
# Configure AWS CLI
aws configure

# Create S3 bucket
aws s3 mb s3://hint-generation-frontend --region us-east-1

# Enable S3 website hosting
aws s3 website s3://hint-generation-frontend \
    --index-document index.html \
    --error-document index.html
```

---

### Backend Deployment

```bash
# Connect to EC2
ssh -i your-key.pem ubuntu@YOUR_ELASTIC_IP

# Upload code (from local machine)
scp -i your-key.pem -r backend ubuntu@YOUR_ELASTIC_IP:/tmp/

# On EC2: Run deployment
cd /var/www/hint_generation/backend
chmod +x deploy.sh
./deploy.sh

# Configure .env
nano .env

# Run migrations
source venv/bin/activate
python manage.py migrate
python manage.py collectstatic --noinput
python manage.py createsuperuser

# Restart services
sudo systemctl restart gunicorn
sudo systemctl restart nginx
```

---

### Frontend Deployment

```bash
# Build frontend
cd frontend
echo REACT_APP_API_URL=http://YOUR_IP/api > .env.production
npm run build

# Deploy to S3
aws s3 sync build/ s3://hint-generation-frontend --delete

# Invalidate CloudFront (if using)
aws cloudfront create-invalidation \
    --distribution-id YOUR_ID \
    --paths "/*"
```

---

### Service Management

```bash
# Check status
sudo systemctl status gunicorn
sudo systemctl status nginx

# Restart services
sudo systemctl restart gunicorn
sudo systemctl restart nginx

# Enable on boot
sudo systemctl enable gunicorn
sudo systemctl enable nginx
```

---

### Logs

```bash
# Gunicorn logs
sudo journalctl -u gunicorn -f
sudo journalctl -u gunicorn -n 100

# Nginx logs
sudo tail -f /var/log/nginx/error.log
sudo tail -f /var/log/nginx/access.log

# Django logs
sudo tail -f /var/log/django/hint_generation.log
sudo tail -f /var/log/django/hint_generation_errors.log
```

---

### Database

```bash
# Connect to RDS
psql -h YOUR_RDS_ENDPOINT -U postgres -d hint_generation_db

# Backup database
pg_dump -h YOUR_RDS_ENDPOINT -U postgres hint_generation_db > backup.sql

# Restore database
psql -h YOUR_RDS_ENDPOINT -U postgres hint_generation_db < backup.sql

# Run migrations
python manage.py migrate
python manage.py showmigrations
```

---

### Testing

```bash
# Test backend API
curl http://localhost/api/
curl http://YOUR_ELASTIC_IP/api/

# Test hint generation
curl -X POST http://localhost/api/hints/request_hint/ \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": 123,
    "problem_id": 1,
    "user_code": "def test(): pass",
    "problem_data": {"title": "Test", "description": "Test", "difficulty": "Easy"},
    "user_progress": {"attempts": 1, "failed_attempts": 0, "hint_level": 1}
  }'
```

---

### SSL Setup (Let's Encrypt)

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Get certificate
sudo certbot --nginx -d api.yourdomain.com

# Auto-renewal
sudo systemctl status certbot.timer
sudo certbot renew --dry-run
```

---

### Update Code

```bash
# Pull latest code
cd /var/www/hint_generation
git pull

# Update backend
cd backend
source venv/bin/activate
pip install -r requirements_production.txt
python manage.py migrate
python manage.py collectstatic --noinput
sudo systemctl restart gunicorn

# Update frontend
cd ../frontend
npm install
npm run build
aws s3 sync build/ s3://hint-generation-frontend --delete
```

---

### Troubleshooting

```bash
# Check Gunicorn socket
ls -la /var/www/hint_generation/backend/gunicorn.sock

# Test Gunicorn manually
cd /var/www/hint_generation/backend
source venv/bin/activate
gunicorn --bind 0.0.0.0:8000 hint_system.wsgi:application

# Test Nginx config
sudo nginx -t

# Reload Nginx
sudo nginx -s reload

# Check disk space
df -h

# Check memory
free -h

# Check processes
ps aux | grep gunicorn
ps aux | grep nginx
```

---

### Security

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Check firewall (if using UFW)
sudo ufw status
sudo ufw allow 22
sudo ufw allow 80
sudo ufw allow 443
sudo ufw enable

# Check open ports
sudo netstat -tulpn | grep LISTEN
```

---

### Monitoring

```bash
# CPU usage
top
htop

# Disk usage
df -h
du -sh /var/www/hint_generation/*

# Memory usage
free -h

# Network connections
sudo netstat -an | grep :80
sudo netstat -an | grep :443
```

---

## 📝 Important File Locations

```
/var/www/hint_generation/backend/          # Backend code
/var/www/hint_generation/backend/.env      # Environment variables
/var/www/hint_generation/backend/venv/     # Virtual environment
/etc/systemd/system/gunicorn.service       # Gunicorn service
/etc/nginx/sites-available/hint_generation # Nginx config
/var/log/django/                           # Django logs
/var/log/nginx/                            # Nginx logs
```

---

## 🔑 Environment Variables

```env
# Required
DJANGO_SECRET_KEY=
OPENROUTER_API_KEY=
DB_PASSWORD=
DB_HOST=
EC2_PUBLIC_IP=

# Optional
LANGSMITH_API_KEY=
CORS_ALLOWED_ORIGINS=
```

---

## 🌐 URLs

```
Backend API:     http://YOUR_ELASTIC_IP/api/
Admin Panel:     http://YOUR_ELASTIC_IP/admin/
Frontend (S3):   http://BUCKET.s3-website-REGION.amazonaws.com
CloudFront:      https://DISTRIBUTION_ID.cloudfront.net
```

---

## 💰 AWS Services

| Service | Instance | Monthly Cost |
|---------|----------|--------------|
| EC2 | t3.medium | $30 |
| RDS | db.t3.micro | $15 |
| S3 | 5 GB | $1 |
| CloudFront | 50 GB | $4 |
| **Total** | | **~$50** |

---

## ✅ Deployment Checklist

- [ ] EC2 instance running
- [ ] Elastic IP allocated
- [ ] RDS database created
- [ ] S3 bucket created
- [ ] Code uploaded to EC2
- [ ] .env configured
- [ ] Migrations run
- [ ] Gunicorn running
- [ ] Nginx running
- [ ] Backend API accessible
- [ ] Frontend built
- [ ] Frontend uploaded to S3
- [ ] Frontend accessible
- [ ] Hints working end-to-end
- [ ] HTTPS configured
- [ ] Domain configured
- [ ] Monitoring set up

---

## 🆘 Emergency Commands

```bash
# Stop everything
sudo systemctl stop gunicorn
sudo systemctl stop nginx

# Start everything
sudo systemctl start gunicorn
sudo systemctl start nginx

# Restart everything
sudo systemctl restart gunicorn
sudo systemctl restart nginx

# Check all logs
sudo journalctl -u gunicorn -n 100
sudo tail -n 100 /var/log/nginx/error.log
sudo tail -n 100 /var/log/django/hint_generation.log
```

---

**Quick Access:**
- Full Guide: `AWS_DEPLOYMENT_GUIDE.md`
- Quick Start: `QUICK_DEPLOY_AWS.md`
- Summary: `AWS_DEPLOYMENT_SUMMARY.md`

