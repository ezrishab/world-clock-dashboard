# 🚀 Deployment Guide - World Clock Dashboard

Complete guide to deploy the World Clock Dashboard to various platforms.

## Table of Contents
1. [Vercel (Recommended)](#vercel-recommended)
2. [Netlify](#netlify)
3. [Docker](#docker)
4. [Traditional Server](#traditional-server)
5. [AWS](#aws)
6. [Google Cloud](#google-cloud)

---

## Vercel (Recommended)

Vercel is the creator of Next.js and offers the best integration.

### Prerequisites
- Vercel account (free tier available)
- GitHub, GitLab, or Bitbucket account

### Steps

1. **Push to Repository**
```bash
git add .
git commit -m "Add World Clock Dashboard"
git push origin main
```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your repository
   - Vercel auto-detects Next.js

3. **Configure Environment**
   - No environment variables needed for this project
   - Framework preset: Next.js (auto-selected)
   - Build command: `npm run build` (default)
   - Output directory: `.next` (default)

4. **Deploy**
   - Click "Deploy"
   - Wait 1-2 minutes for build

5. **Access Your Site**
   - Live URL provided automatically
   - Custom domain: Add in project settings
   - SSL certificate: Automatic

### Continuous Deployment
- Push to main branch → Auto-deploys
- Preview URLs for pull requests
- Rollback to previous versions with one click

### Benefits
✅ Free tier available  
✅ Automatic HTTPS  
✅ Global CDN  
✅ Serverless Functions  
✅ Analytics included  
✅ Database integration available  

---

## Netlify

Great alternative with similar ease of use.

### Prerequisites
- Netlify account (free tier available)
- Git repository

### Steps

1. **Connect Repository**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Select your repository
   - Authorize access

2. **Configure Build Settings**
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
   - **Node version:** 18+

3. **Deploy**
   - Netlify automatically builds and deploys
   - Deployment status visible in real-time

4. **Access Your Site**
   - Random subdomain assigned
   - Add custom domain in settings
   - Automatic SSL/TLS

### Environment Variables
```
No required environment variables
Optional: Add for future features
```

### Benefits
✅ User-friendly interface  
✅ Form handling built-in  
✅ Serverless functions  
✅ Split testing available  
✅ Analytics included  

---

## Docker

Self-hosted option for maximum control.

### Create Dockerfile

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source
COPY . .

# Build
RUN npm run build

# Expose port
EXPOSE 3000

# Start
CMD ["npm", "start"]
```

### Create .dockerignore

```
node_modules
npm-debug.log
.git
.gitignore
README.md
.env
.env.local
.next
out
.DS_Store
```

### Build and Run

```bash
# Build image
docker build -t world-clock-dashboard .

# Run container
docker run -p 3000:3000 world-clock-dashboard

# Access at http://localhost:3000
```

### Docker Compose (Optional)

```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    restart: unless-stopped
```

Run with:
```bash
docker-compose up -d
```

---

## Traditional Server

Deploy to your own server (Ubuntu/Debian example).

### Prerequisites
- Server with Node.js 18+
- Ubuntu 20.04 LTS or similar
- SSH access to server

### Installation Steps

1. **SSH into Server**
```bash
ssh user@your-server.com
```

2. **Install Node.js**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

3. **Install PM2 (Process Manager)**
```bash
sudo npm install -g pm2
```

4. **Clone Repository**
```bash
cd /opt
git clone https://github.com/your-username/world-clock-dashboard.git
cd world-clock-dashboard
```

5. **Install Dependencies**
```bash
npm ci --production
```

6. **Build Application**
```bash
npm run build
```

7. **Start with PM2**
```bash
pm2 start npm --name "world-clock" -- start
pm2 save
pm2 startup
```

8. **Setup Nginx Reverse Proxy**

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable config:
```bash
sudo ln -s /etc/nginx/sites-available/world-clock /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

9. **Setup SSL with Let's Encrypt**
```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

---

## AWS

Deploy to AWS using various options.

### Option 1: AWS Amplify (Easiest)

1. **Connect Repository**
   - Go to AWS Amplify Console
   - Click "New app" → "Host web app"
   - Select your Git provider
   - Authorize access

2. **Configure**
   - Build image: Ubuntu
   - Framework: Next.js
   - Deploy complete

### Option 2: EC2 + Nginx

Follow Traditional Server guide above, but on an EC2 instance.

### Option 3: Elastic Container Service (ECS)

1. **Build Docker Image**
```bash
docker build -t world-clock:latest .
```

2. **Push to ECR**
```bash
aws ecr create-repository --repository-name world-clock
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin YOUR_ECR_REGISTRY
docker tag world-clock:latest YOUR_ECR_REGISTRY/world-clock:latest
docker push YOUR_ECR_REGISTRY/world-clock:latest
```

3. **Create ECS Task Definition**
   - Memory: 512MB
   - CPU: 256
   - Container port: 3000
   - Image: Your ECR image

4. **Create Service**
   - Desired count: 2 (for HA)
   - Load balancer: Application Load Balancer
   - Target group: Create new

---

## Google Cloud

Deploy to Google Cloud Platform.

### Option 1: Cloud Run (Serverless)

1. **Build Docker Image**
```bash
docker build -t world-clock .
```

2. **Deploy to Cloud Run**
```bash
gcloud run deploy world-clock \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

### Option 2: App Engine

1. **Create app.yaml**
```yaml
runtime: nodejs18

env: standard

instance_class: F1

env_variables:
  NODE_ENV: "production"
```

2. **Deploy**
```bash
gcloud app deploy
```

### Option 3: Compute Engine

Follow Traditional Server guide on a Compute Engine VM.

---

## Performance Optimization

After deployment, optimize performance:

### Enable Caching Headers
```nginx
# Cache static assets for 1 year
location ~ ^/_next/static/ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}

# Cache images for 30 days
location ~ \.(jpg|jpeg|png|gif|ico)$ {
    expires 30d;
    add_header Cache-Control "public";
}

# Don't cache HTML files
location ~* \.html?$ {
    expires 0;
    add_header Cache-Control "no-cache, no-store, must-revalidate";
}
```

### Enable Compression
```nginx
gzip on;
gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
gzip_min_length 1000;
```

### Monitor Performance
- Vercel: Built-in analytics
- Netlify: Built-in analytics
- Self-hosted: Use tools like Datadog, New Relic, or open-source alternatives

---

## Monitoring & Maintenance

### Health Checks
```bash
# For load balancers
GET /api/health
# Returns 200 OK if service is running
```

### Logging
- Check PM2 logs: `pm2 logs world-clock`
- Check Nginx logs: `/var/log/nginx/error.log`
- Cloud services have built-in logging

### Updates
```bash
# Pull latest code
git pull origin main

# Rebuild
npm ci
npm run build

# Restart service
pm2 restart world-clock
```

---

## SSL/HTTPS Setup

### Vercel/Netlify
- Automatic ✅

### Self-hosted with Let's Encrypt
```bash
sudo certbot certonly --standalone -d your-domain.com
# Certificates in /etc/letsencrypt/live/your-domain.com/

# Renewal (automatic with certbot)
sudo certbot renew --dry-run
```

### Update Nginx
```nginx
server {
    listen 443 ssl http2;
    server_name your-domain.com;
    
    ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;
    
    # ... rest of config
}

# Redirect HTTP to HTTPS
server {
    listen 80;
    server_name your-domain.com;
    return 301 https://$server_name$request_uri;
}
```

---

## Cost Estimates (Monthly)

| Platform | Cost |
|----------|------|
| Vercel | Free - $20/month |
| Netlify | Free - $19/month |
| AWS Amplify | $0.015/GB served |
| Docker on VPS | $5-10/month |
| AWS EC2 | $10-50/month |
| Google Cloud Run | Pay per request (~free for low traffic) |

---

## Troubleshooting

### Port Already in Use
```bash
# Find process using port 3000
lsof -i :3000
kill -9 <PID>
```

### Build Fails
```bash
# Clear build cache
rm -rf .next
npm run build
```

### Memory Issues
```bash
# Increase Node.js memory
NODE_OPTIONS="--max-old-space-size=2048" npm start
```

### Timezone Not Working
- Ensure server timezone is correct
- Use UTC internally for calculations
- Browser displays local timezone automatically

---

## Performance Targets

- First Contentful Paint: < 2s
- Largest Contentful Paint: < 3s
- Cumulative Layout Shift: < 0.1
- Time to Interactive: < 3.5s
- Lighthouse Score: 90+

---

**Happy deploying! 🚀**
