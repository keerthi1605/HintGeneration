# 🐳 Docker Deployment Guide

## 🎯 Overview

Deploy your **Hint Generation System** using Docker in just **5 minutes**! This guide uses Docker Compose to orchestrate all services.

---

## 📦 What's Included

### **Services:**
- 🐍 **Backend**: Django + Gunicorn (Port 8000)
- ⚛️ **Frontend**: React + Nginx (Port 80)
- 🗄️ **Database**: PostgreSQL 15 (Port 5432)
- 🌐 **Nginx Proxy**: Reverse proxy (Port 443) - Optional

### **Features:**
- ✅ Multi-stage builds for optimized images
- ✅ Health checks for all services
- ✅ Automatic database migrations
- ✅ Static file collection
- ✅ Volume persistence
- ✅ Network isolation
- ✅ Production-ready configuration

---

## 🚀 Quick Start (5 Minutes)

### **Step 1: Prerequisites**

Make sure you have installed:
- [Docker](https://docs.docker.com/get-docker/) (20.10+)
- [Docker Compose](https://docs.docker.com/compose/install/) (2.0+)

Verify installation:
```bash
docker --version
docker-compose --version
```

### **Step 2: Configure Environment**

```bash
# Copy environment template
cp .env.example .env

# Edit with your values
notepad .env  # Windows
# OR
nano .env     # Linux/Mac
```

**Required values to change:**
```env
DJANGO_SECRET_KEY=your-secret-key-here
DB_PASSWORD=your-strong-password
OPENROUTER_API_KEY=sk-or-v1-your-key-here
```

### **Step 3: Build and Run**

```bash
# Build and start all services
docker-compose up -d --build

# View logs
docker-compose logs -f
```

### **Step 4: Access Your Application**

- **Frontend**: http://localhost
- **Backend API**: http://localhost:8000/api/
- **Admin Panel**: http://localhost:8000/admin/

---

## 📋 Detailed Commands

### **Build Services**

```bash
# Build all services
docker-compose build

# Build specific service
docker-compose build backend
docker-compose build frontend

# Build without cache
docker-compose build --no-cache
```

### **Start Services**

```bash
# Start all services
docker-compose up -d

# Start specific service
docker-compose up -d backend

# Start with logs
docker-compose up

# Start and rebuild
docker-compose up -d --build
```

### **Stop Services**

```bash
# Stop all services
docker-compose down

# Stop and remove volumes (⚠️ deletes data)
docker-compose down -v

# Stop specific service
docker-compose stop backend
```

### **View Logs**

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f db

# Last 100 lines
docker-compose logs --tail=100 backend
```

### **Execute Commands**

```bash
# Django shell
docker-compose exec backend python manage.py shell

# Create superuser
docker-compose exec backend python manage.py createsuperuser

# Run migrations
docker-compose exec backend python manage.py migrate

# Collect static files
docker-compose exec backend python manage.py collectstatic --noinput

# Access database
docker-compose exec db psql -U postgres -d hint_generation_db

# Access backend shell
docker-compose exec backend bash

# Access frontend shell
docker-compose exec frontend sh
```

---

## 🔧 Service Details

### **Backend Service**

**Image**: Custom Django + Gunicorn  
**Port**: 8000  
**Volumes**:
- `static_volume`: Static files
- `media_volume`: Media uploads
- `logs_volume`: Application logs

**Environment Variables**:
- `DJANGO_SECRET_KEY`: Django secret key
- `OPENROUTER_API_KEY`: Required for hint generation
- `DB_*`: Database credentials

### **Frontend Service**

**Image**: Custom React + Nginx  
**Port**: 80  
**Build Args**:
- `REACT_APP_API_URL`: Backend API URL

**Features**:
- Multi-stage build (smaller image)
- Gzip compression
- Cache headers
- React Router support

### **Database Service**

**Image**: PostgreSQL 15 Alpine  
**Port**: 5432  
**Volume**: `postgres_data`

**Default Credentials**:
- Database: `hint_generation_db`
- User: `postgres`
- Password: Set in `.env`

---

## 🌐 Production Deployment

### **Option 1: Deploy to AWS EC2**

```bash
# 1. SSH to EC2
ssh -i your-key.pem ubuntu@YOUR_IP

# 2. Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker ubuntu

# 3. Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# 4. Clone repository
git clone https://github.com/yourusername/Hint_Generation.git
cd Hint_Generation

# 5. Configure environment
cp .env.example .env
nano .env

# 6. Deploy
docker-compose up -d --build

# 7. Check status
docker-compose ps
docker-compose logs -f
```

### **Option 2: Deploy to DigitalOcean**

```bash
# Use DigitalOcean Docker Droplet
# Follow same steps as AWS EC2
```

### **Option 3: Deploy to Heroku**

```bash
# Install Heroku CLI
# Login
heroku login

# Create app
heroku create hint-generation-app

# Set environment variables
heroku config:set OPENROUTER_API_KEY=your-key
heroku config:set DJANGO_SECRET_KEY=your-secret

# Deploy
git push heroku main
```

---

## 🔒 Production Configuration

### **Update .env for Production**

```env
# Django
DEBUG=False
DJANGO_SECRET_KEY=your-very-strong-secret-key

# Database
DB_PASSWORD=very-strong-password-here

# Server
BACKEND_DOMAIN=api.yourdomain.com
CORS_ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com

# Frontend
REACT_APP_API_URL=https://api.yourdomain.com/api
```

### **Enable HTTPS (Optional)**

Create `nginx/nginx.conf`:
```nginx
server {
    listen 443 ssl;
    server_name yourdomain.com;

    ssl_certificate /etc/nginx/ssl/cert.pem;
    ssl_certificate_key /etc/nginx/ssl/key.pem;

    location / {
        proxy_pass http://frontend:80;
    }

    location /api/ {
        proxy_pass http://backend:8000;
    }
}
```

Start with production profile:
```bash
docker-compose --profile production up -d
```

---

## 🧪 Testing

### **Health Checks**

```bash
# Backend health
curl http://localhost:8000/api/

# Frontend health
curl http://localhost/health

# Database health
docker-compose exec db pg_isready -U postgres
```

### **Test Hint Generation**

```bash
curl -X POST http://localhost:8000/api/hints/request_hint/ \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": 123,
    "problem_id": 1,
    "user_code": "def twoSum(nums, target):\n    pass",
    "problem_data": {
      "title": "Two Sum",
      "description": "Find two numbers that add up to target",
      "difficulty": "Medium"
    },
    "user_progress": {
      "attempts": 1,
      "failed_attempts": 0,
      "hint_level": 1
    }
  }'
```

---

## 🐛 Troubleshooting

### **Issue 1: Backend won't start**

```bash
# Check logs
docker-compose logs backend

# Common causes:
# - Missing OPENROUTER_API_KEY
# - Database not ready
# - Port 8000 already in use

# Fix: Check .env file
cat .env | grep OPENROUTER_API_KEY
```

### **Issue 2: Database connection error**

```bash
# Check database status
docker-compose ps db

# Restart database
docker-compose restart db

# Check database logs
docker-compose logs db
```

### **Issue 3: Frontend can't connect to backend**

```bash
# Check CORS settings in .env
cat .env | grep CORS

# Rebuild frontend with correct API URL
docker-compose build --no-cache frontend
docker-compose up -d frontend
```

### **Issue 4: Port already in use**

```bash
# Find process using port
# Windows
netstat -ano | findstr :8000

# Linux/Mac
lsof -i :8000

# Change port in docker-compose.yml
# ports:
#   - "8001:8000"  # Use 8001 instead
```

---

## 📊 Monitoring

### **View Resource Usage**

```bash
# All containers
docker stats

# Specific container
docker stats hint_generation_backend
```

### **View Volumes**

```bash
# List volumes
docker volume ls

# Inspect volume
docker volume inspect hint_generation_postgres_data

# Backup volume
docker run --rm -v hint_generation_postgres_data:/data -v $(pwd):/backup alpine tar czf /backup/db_backup.tar.gz /data
```

---

## 🔄 Updates and Maintenance

### **Update Application**

```bash
# Pull latest code
git pull

# Rebuild and restart
docker-compose down
docker-compose up -d --build

# Run migrations
docker-compose exec backend python manage.py migrate
```

### **Backup Database**

```bash
# Create backup
docker-compose exec db pg_dump -U postgres hint_generation_db > backup_$(date +%Y%m%d).sql

# Restore backup
docker-compose exec -T db psql -U postgres hint_generation_db < backup_20240101.sql
```

### **Clean Up**

```bash
# Remove stopped containers
docker-compose rm

# Remove unused images
docker image prune -a

# Remove unused volumes (⚠️ careful!)
docker volume prune

# Complete cleanup
docker system prune -a --volumes
```

---

## 📁 File Structure

```
Hint_Generation/
├── backend/
│   ├── Dockerfile              # Backend Docker image
│   ├── .dockerignore          # Backend ignore file
│   └── ...
├── frontend/
│   ├── Dockerfile              # Frontend Docker image
│   ├── .dockerignore          # Frontend ignore file
│   ├── nginx.conf             # Nginx configuration
│   └── ...
├── docker-compose.yml          # Orchestration file
├── .env.example               # Environment template
├── .env                       # Your configuration (create this)
└── DOCKER_DEPLOYMENT.md       # This file
```

---

## ✅ Deployment Checklist

- [ ] Docker and Docker Compose installed
- [ ] `.env` file created and configured
- [ ] `OPENROUTER_API_KEY` added to `.env`
- [ ] `DB_PASSWORD` set in `.env`
- [ ] `DJANGO_SECRET_KEY` generated
- [ ] Services built: `docker-compose build`
- [ ] Services started: `docker-compose up -d`
- [ ] Backend accessible: http://localhost:8000/api/
- [ ] Frontend accessible: http://localhost
- [ ] Hint generation tested
- [ ] Logs checked: `docker-compose logs`

---

## 💰 Resource Requirements

### **Minimum:**
- CPU: 2 cores
- RAM: 4 GB
- Disk: 20 GB

### **Recommended:**
- CPU: 4 cores
- RAM: 8 GB
- Disk: 50 GB

---

## 🎉 Success!

Your application is now running in Docker containers!

**Access URLs:**
- Frontend: http://localhost
- Backend: http://localhost:8000/api/
- Admin: http://localhost:8000/admin/

**Next Steps:**
1. Create Django superuser
2. Test hint generation
3. Configure domain and HTTPS
4. Set up monitoring
5. Configure backups

---

**All rights reserved @Kee**

