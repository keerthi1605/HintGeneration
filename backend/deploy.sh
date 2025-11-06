#!/bin/bash

# Hint Generation System - AWS Deployment Script
# Run this script on your EC2 instance

set -e  # Exit on error

echo "🚀 Starting deployment..."

# Update system
echo "📦 Updating system packages..."
sudo apt update && sudo apt upgrade -y

# Install Python and dependencies
echo "🐍 Installing Python and dependencies..."
sudo apt install -y python3.11 python3.11-venv python3-pip nginx postgresql-client git

# Create app directory
echo "📁 Creating application directory..."
sudo mkdir -p /var/www/hint_generation
sudo chown -R ubuntu:ubuntu /var/www/hint_generation

# Navigate to app directory
cd /var/www/hint_generation

# If code is not already here, you need to clone or copy it
# Uncomment the following line if using Git:
# git clone https://github.com/yourusername/Hint_Generation.git .

# Navigate to backend
cd backend

# Create virtual environment
echo "🔧 Creating virtual environment..."
python3.11 -m venv venv
source venv/bin/activate

# Upgrade pip
pip install --upgrade pip

# Install dependencies
echo "📚 Installing Python dependencies..."
pip install -r requirements_production.txt

# Create .env file template
echo "📝 Creating .env file..."
if [ ! -f .env ]; then
    cat > .env << EOF
# Django Settings
DJANGO_SECRET_KEY=$(python -c 'from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())')
DJANGO_SETTINGS_MODULE=hint_system.settings_production
DEBUG=False

# OpenRouter API
OPENROUTER_API_KEY=your_openrouter_key_here

# LangSmith (Optional)
LANGSMITH_API_KEY=your_langsmith_key_here
LANGSMITH_PROJECT=hint-generation-system
LANGSMITH_TRACING_V2=true
LANGSMITH_ENDPOINT=https://api.smith.langchain.com

# Database (RDS PostgreSQL)
DB_NAME=hint_generation_db
DB_USER=postgres
DB_PASSWORD=your_rds_password_here
DB_HOST=your-rds-endpoint.rds.amazonaws.com
DB_PORT=5432

# Server Configuration
BACKEND_DOMAIN=api.yourdomain.com
EC2_PUBLIC_IP=your-elastic-ip

# CORS (comma-separated)
CORS_ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
EOF
    echo "⚠️  .env file created. Please edit it with your actual values:"
    echo "   nano .env"
else
    echo "✅ .env file already exists"
fi

# Create log directory
echo "📋 Creating log directory..."
sudo mkdir -p /var/log/django
sudo chown -R ubuntu:ubuntu /var/log/django

# Run migrations (only if .env is configured)
echo "🗄️  Running database migrations..."
echo "⚠️  Make sure you've configured .env before running migrations!"
read -p "Have you configured .env? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    python manage.py migrate
    
    # Collect static files
    echo "📦 Collecting static files..."
    python manage.py collectstatic --noinput
    
    # Create superuser (optional)
    echo "👤 Create Django superuser? (y/n)"
    read -p "" -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        python manage.py createsuperuser
    fi
else
    echo "⚠️  Skipping migrations. Run manually after configuring .env:"
    echo "   source venv/bin/activate"
    echo "   python manage.py migrate"
    echo "   python manage.py collectstatic --noinput"
fi

# Configure Gunicorn systemd service
echo "⚙️  Configuring Gunicorn service..."
sudo tee /etc/systemd/system/gunicorn.service > /dev/null << EOF
[Unit]
Description=Gunicorn daemon for Hint Generation System
After=network.target

[Service]
User=ubuntu
Group=www-data
WorkingDirectory=/var/www/hint_generation/backend
Environment="PATH=/var/www/hint_generation/backend/venv/bin"
EnvironmentFile=/var/www/hint_generation/backend/.env
ExecStart=/var/www/hint_generation/backend/venv/bin/gunicorn \\
    --workers 3 \\
    --bind unix:/var/www/hint_generation/backend/gunicorn.sock \\
    --timeout 300 \\
    --access-logfile /var/log/django/gunicorn_access.log \\
    --error-logfile /var/log/django/gunicorn_error.log \\
    hint_system.wsgi:application

[Install]
WantedBy=multi-user.target
EOF

# Start and enable Gunicorn
echo "🚀 Starting Gunicorn..."
sudo systemctl daemon-reload
sudo systemctl start gunicorn
sudo systemctl enable gunicorn

# Check Gunicorn status
sudo systemctl status gunicorn --no-pager

# Configure Nginx
echo "🌐 Configuring Nginx..."
sudo tee /etc/nginx/sites-available/hint_generation > /dev/null << 'EOF'
server {
    listen 80;
    server_name _;  # Replace with your domain or IP

    client_max_body_size 10M;

    # Static files
    location /static/ {
        alias /var/www/hint_generation/backend/staticfiles/;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }

    # Media files
    location /media/ {
        alias /var/www/hint_generation/backend/media/;
    }

    # API endpoints
    location /api/ {
        proxy_pass http://unix:/var/www/hint_generation/backend/gunicorn.sock;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 300s;
        proxy_connect_timeout 300s;
    }

    # Admin panel
    location /admin/ {
        proxy_pass http://unix:/var/www/hint_generation/backend/gunicorn.sock;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Root
    location / {
        proxy_pass http://unix:/var/www/hint_generation/backend/gunicorn.sock;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
EOF

# Enable Nginx site
echo "✅ Enabling Nginx site..."
sudo ln -sf /etc/nginx/sites-available/hint_generation /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default

# Test Nginx configuration
echo "🧪 Testing Nginx configuration..."
sudo nginx -t

# Restart Nginx
echo "🔄 Restarting Nginx..."
sudo systemctl restart nginx
sudo systemctl enable nginx

# Check Nginx status
sudo systemctl status nginx --no-pager

echo ""
echo "✅ =========================================="
echo "✅ Deployment Complete!"
echo "✅ =========================================="
echo ""
echo "📝 Next Steps:"
echo "1. Edit .env file with your actual credentials:"
echo "   nano /var/www/hint_generation/backend/.env"
echo ""
echo "2. Run migrations if you haven't:"
echo "   cd /var/www/hint_generation/backend"
echo "   source venv/bin/activate"
echo "   python manage.py migrate"
echo "   python manage.py collectstatic --noinput"
echo ""
echo "3. Restart Gunicorn:"
echo "   sudo systemctl restart gunicorn"
echo ""
echo "4. Test your API:"
echo "   curl http://localhost/api/"
echo ""
echo "5. View logs:"
echo "   sudo journalctl -u gunicorn -f"
echo "   sudo tail -f /var/log/nginx/error.log"
echo ""
echo "🎉 Your backend is ready!"

