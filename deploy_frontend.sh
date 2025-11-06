#!/bin/bash

# Frontend Deployment Script for AWS S3 + CloudFront
# Run this script from your local machine

set -e  # Exit on error

echo "🎨 Starting frontend deployment..."

# Configuration
S3_BUCKET="hint-generation-frontend"
CLOUDFRONT_DISTRIBUTION_ID=""  # Add your CloudFront distribution ID here
BACKEND_URL=""  # Add your backend URL here (e.g., https://api.yourdomain.com/api)

# Check if AWS CLI is installed
if ! command -v aws &> /dev/null; then
    echo "❌ AWS CLI is not installed. Please install it first:"
    echo "   https://aws.amazon.com/cli/"
    exit 1
fi

# Check if AWS is configured
if ! aws sts get-caller-identity &> /dev/null; then
    echo "❌ AWS CLI is not configured. Please run:"
    echo "   aws configure"
    exit 1
fi

# Prompt for backend URL if not set
if [ -z "$BACKEND_URL" ]; then
    read -p "Enter your backend API URL (e.g., https://api.yourdomain.com/api): " BACKEND_URL
fi

# Navigate to frontend directory
cd "$(dirname "$0")/frontend"

# Update .env.production with backend URL
echo "📝 Updating .env.production..."
echo "REACT_APP_API_URL=$BACKEND_URL" > .env.production

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Build the app
echo "🔨 Building React app..."
npm run build

# Check if build was successful
if [ ! -d "build" ]; then
    echo "❌ Build failed! build/ directory not found."
    exit 1
fi

echo "✅ Build successful!"

# Upload to S3
echo "☁️  Uploading to S3 bucket: $S3_BUCKET..."
aws s3 sync build/ s3://$S3_BUCKET --delete

# Set proper content types
echo "📄 Setting content types..."
aws s3 cp s3://$S3_BUCKET s3://$S3_BUCKET --recursive \
    --exclude "*" \
    --include "*.html" \
    --content-type "text/html" \
    --metadata-directive REPLACE

aws s3 cp s3://$S3_BUCKET s3://$S3_BUCKET --recursive \
    --exclude "*" \
    --include "*.css" \
    --content-type "text/css" \
    --metadata-directive REPLACE

aws s3 cp s3://$S3_BUCKET s3://$S3_BUCKET --recursive \
    --exclude "*" \
    --include "*.js" \
    --content-type "application/javascript" \
    --metadata-directive REPLACE

# Invalidate CloudFront cache if distribution ID is provided
if [ -n "$CLOUDFRONT_DISTRIBUTION_ID" ]; then
    echo "🔄 Invalidating CloudFront cache..."
    aws cloudfront create-invalidation \
        --distribution-id $CLOUDFRONT_DISTRIBUTION_ID \
        --paths "/*"
    echo "✅ CloudFront cache invalidated"
else
    echo "⚠️  CloudFront distribution ID not set. Skipping cache invalidation."
    echo "   To invalidate manually, run:"
    echo "   aws cloudfront create-invalidation --distribution-id YOUR_ID --paths '/*'"
fi

# Get S3 website URL
REGION=$(aws s3api get-bucket-location --bucket $S3_BUCKET --query 'LocationConstraint' --output text)
if [ "$REGION" == "None" ] || [ -z "$REGION" ]; then
    REGION="us-east-1"
fi

S3_URL="http://$S3_BUCKET.s3-website-$REGION.amazonaws.com"

echo ""
echo "✅ =========================================="
echo "✅ Frontend Deployment Complete!"
echo "✅ =========================================="
echo ""
echo "📍 Your app is available at:"
echo "   S3: $S3_URL"
if [ -n "$CLOUDFRONT_DISTRIBUTION_ID" ]; then
    echo "   CloudFront: https://YOUR_CLOUDFRONT_DOMAIN"
fi
echo ""
echo "🔗 Backend API: $BACKEND_URL"
echo ""
echo "📝 Next Steps:"
echo "1. Test your app in the browser"
echo "2. Check browser console for any errors"
echo "3. Verify API calls are working"
echo "4. Set up custom domain (if not done)"
echo "5. Configure SSL certificate"
echo ""
echo "🎉 Deployment successful!"

