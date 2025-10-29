# Backend Dockerfile — lightweight and production ready
FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    DEBIAN_FRONTEND=noninteractive \
    PIP_NO_CACHE_DIR=1 \
    PIP_DISABLE_PIP_VERSION_CHECK=1

WORKDIR /app

# Install dependencies
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    libpq-dev \
    curl \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# Copy and install requirements
COPY requirements*.txt ./
RUN pip install --upgrade pip setuptools wheel \
 && pip install -r requirements_production.txt --no-cache-dir \
 && pip install -r requirements.txt --no-cache-dir

# Copy source code
COPY . .

# Create non-root user FIRST
RUN useradd -m appuser

# Prepare directories with proper ownership
RUN mkdir -p /app/staticfiles /app/media /var/log/django \
 && chmod -R 755 /app/staticfiles /app/media /var/log/django \
 && chown -R appuser:appuser /app /var/log/django  # 👈 ADD THIS LINE

USER appuser

EXPOSE 8000

HEALTHCHECK CMD curl -f http://localhost:8000/api/ || exit 1

# Final run command (Gunicorn)
CMD ["gunicorn", "hint_system.wsgi:application", "--bind", "0.0.0.0:8000"]