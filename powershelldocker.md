# 1. Install Docker
sudo dnf install -y docker
sudo systemctl start docker
sudo systemctl enable docker

# 2. Add user to docker group and refresh
sudo usermod -a -G docker $USER
newgrp docker

# 3. Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# 4. Verify both are installed
docker --version
docker-compose --version