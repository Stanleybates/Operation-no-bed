# CareFlow HMS - Deployment Guide

**How to deploy CareFlow HMS to production**

---

## Table of Contents

1. [Deployment Options](#deployment-options)
2. [Local Deployment](#local-deployment)
3. [Web Server Deployment](#web-server-deployment)
4. [Cloud Deployment](#cloud-deployment)
5. [Security Considerations](#security-considerations)
6. [Performance Optimization](#performance-optimization)
7. [Monitoring & Maintenance](#monitoring--maintenance)
8. [Troubleshooting Deployment](#troubleshooting-deployment)

---

## Deployment Options

### Quick Comparison

| Option | Ease | Cost | Uptime | Best For |
|--------|------|------|--------|----------|
| Local/USB | Very Easy | Free | N/A | Testing, demo |
| Shared Hosting | Easy | $5-20/mo | 99.5% | Small hospitals |
| VPS | Moderate | $20-100/mo | 99.9% | Medium hospitals |
| Cloud (AWS/Azure) | Complex | Variable | 99.99% | Large enterprises |
| Docker | Complex | Varies | Excellent | DevOps teams |

---

## Local Deployment

### Option 1: Direct File Opening

**Simplest method - No server needed**

```bash
# Windows
# Right-click index.html → Open with → Your browser

# Mac/Linux
# Double-click index.html
# Or drag to browser window
```

**Pros:**
- No installation
- Works immediately
- Good for testing

**Cons:**
- File:// URL scheme
- Limited to local use
- Some features may be restricted

### Option 2: USB Drive Deployment

**Carry CareFlow on USB stick**

```
Steps:
1. Copy entire CareFlow-HMS folder to USB drive
2. Plug USB into any computer
3. Open index.html from USB
4. Works without installation
```

**Pros:**
- Portable
- No installation
- Works offline

**Cons:**
- Limited transfer speeds
- USB reliability
- No multi-user access

### Option 3: Local Python Server

**Quick local server for testing**

```bash
# Python 3 (recommended)
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Then open: http://localhost:8000
```

**Pros:**
- Easy to set up
- Good HTTP simulation
- Good for development

**Cons:**
- Local only
- Requires Python installed
- Stops when terminal closes

### Option 4: Local Node.js Server

**Using Node.js and http-server**

```bash
# Install globally
npm install -g http-server

# Start server
http-server

# Then open: http://localhost:8080
```

**Pros:**
- Fast
- Cross-platform
- Good for development

**Cons:**
- Requires Node.js
- Not production-grade

### Option 5: Local PHP Server

**Using PHP for local hosting**

```bash
# PHP 5.4+
php -S localhost:8000

# Then open: http://localhost:8000
```

**Pros:**
- Built into many systems
- Simple
- Good for testing

**Cons:**
- Requires PHP installed
- Not production-grade

---

## Web Server Deployment

### Option 1: Shared Hosting

**Best for: Small hospitals, limited budget**

#### Steps:

**1. Purchase Hosting**
- Choose provider (GoDaddy, Bluehost, etc.)
- Select shared hosting plan
- Get FTP/SFTP access

**2. Connect via FTP**
```
Software: FileZilla, WinSCP, or CyberDuck

Connection Info:
- Host: ftp.yourdomain.com
- Username: Your login
- Password: Your password
- Port: 21 (FTP) or 22 (SFTP)
```

**3. Upload Files**
```
Upload Structure:
public_html/
├── index.html
├── css/
│   ├── styles.css
│   └── responsive.css
└── js/
    └── app.js
```

**4. Configure Domain**
- Point domain to hosting
- Wait for DNS propagation (24-48 hours)
- Access via yourdomain.com

**5. Test Installation**
- Open yourdomain.com
- Test login functionality
- Verify all features work

#### Popular Shared Hosting Providers:
- ✅ GoDaddy - $6-12/month
- ✅ Bluehost - $3-13/month
- ✅ HostGator - $3-10/month
- ✅ DreamHost - $3-5/month

### Option 2: Virtual Private Server (VPS)

**Best for: Medium hospitals, more control**

#### Steps:

**1. Purchase VPS**
- Provider: DigitalOcean, Linode, AWS Lightsail
- Choose Linux distribution (Ubuntu 20.04 recommended)
- Get SSH access credentials

**2. Connect to Server**
```bash
ssh root@your.server.ip

# Or use PuTTY (Windows)
# Server: your.server.ip
# Port: 22
# Username: root
```

**3. Install Web Server**
```bash
# Update system
apt update && apt upgrade -y

# Install Nginx
apt install nginx -y

# Start Nginx
systemctl start nginx
systemctl enable nginx
```

**4. Upload Files**
```bash
# Using SFTP
sftp root@your.server.ip

put -r CareFlow-HMS/* /var/www/html/

# Or using SCP
scp -r CareFlow-HMS/* root@your.server.ip:/var/www/html/
```

**5. Configure Nginx**
```nginx
# /etc/nginx/sites-available/default

server {
    listen 80 default_server;
    listen [::]:80 default_server;

    server_name yourdomain.com;

    root /var/www/html;

    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static files
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

**6. Restart Nginx**
```bash
systemctl restart nginx
```

**7. Enable HTTPS**
```bash
# Install Certbot
apt install certbot python3-certbot-nginx -y

# Get SSL Certificate
certbot --nginx -d yourdomain.com

# Auto-renewal enabled by default
```

#### Popular VPS Providers:
- ✅ DigitalOcean - $5-50/month
- ✅ Linode - $5-80/month
- ✅ AWS Lightsail - $3.50-160/month
- ✅ Vultr - $2.50-24/month

---

## Cloud Deployment

### Option 1: AWS (Amazon Web Services)

**Best for: Enterprise, high availability**

```bash
# 1. Create AWS Account
# 2. Launch EC2 instance (Ubuntu)
# 3. Configure Security Group (port 80, 443)
# 4. Connect and install web server (Nginx)
# 5. Upload CareFlow files
# 6. Point domain to instance
```

### Option 2: Azure (Microsoft)

**Best for: Enterprise, Windows integration**

```bash
# 1. Create Azure Account
# 2. Create App Service
# 3. Deploy using Git or FTP
# 4. Configure custom domain
# 5. Enable HTTPS
```

### Option 3: Google Cloud

**Best for: Enterprise, Google integration**

```bash
# 1. Create GCP Project
# 2. Deploy to Cloud Run or App Engine
# 3. Configure domain
# 4. Enable HTTPS
```

### Option 4: Heroku

**Best for: Quick cloud deployment**

```bash
# 1. Sign up at heroku.com
# 2. Install Heroku CLI
# 3. Create Procfile
# 4. Deploy using Git
# 5. Custom domain setup
```

---

## Docker Deployment

**Best for: Containerized deployments**

### Creating Dockerfile

**File: Dockerfile**
```dockerfile
FROM nginx:alpine

# Copy application files
COPY . /usr/share/nginx/html

# Copy nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
```

### Building Docker Image

```bash
# Build image
docker build -t careflow-hms:1.0 .

# Run container
docker run -d -p 80:80 --name careflow careflow-hms:1.0

# Access at http://localhost
```

### Docker Compose

**File: docker-compose.yml**
```yaml
version: '3.8'

services:
  careflow:
    build: .
    ports:
      - "80:80"
    volumes:
      - ./:/usr/share/nginx/html
    environment:
      - NODE_ENV=production
```

**Run:**
```bash
docker-compose up -d
```

---

## Security Considerations

### Before Production Deployment

**1. Enable HTTPS/SSL**
```bash
# Install SSL certificate
# Use Let's Encrypt (free)
# Or commercial certificate

# Update index.html links
<link rel="stylesheet" href="https://yourdomain.com/css/styles.css">
```

**2. Set Security Headers**
```nginx
# Add to Nginx config
add_header X-Frame-Options "SAMEORIGIN";
add_header X-Content-Type-Options "nosniff";
add_header X-XSS-Protection "1; mode=block";
add_header Referrer-Policy "strict-origin-when-cross-origin";
```

**3. Configure CORS** (if needed)
```nginx
add_header Access-Control-Allow-Origin "*";
```

**4. Hide Server Version**
```nginx
server_tokens off;
```

**5. Implement Rate Limiting**
```nginx
limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;
limit_req zone=api burst=20;
```

**6. Database Security** (if adding backend)
- Use strong passwords
- Implement SQL injection prevention
- Enable connection encryption
- Regular backups

**7. Access Control**
- Implement proper authentication
- Use role-based access
- Log all access attempts
- Monitor suspicious activity

### Security Checklist

- ✅ Enable HTTPS/SSL
- ✅ Set security headers
- ✅ Use strong passwords (future: hashed)
- ✅ Enable firewall rules
- ✅ Regular security updates
- ✅ Backup data regularly
- ✅ Monitor access logs
- ✅ Implement rate limiting
- ✅ Use CORS carefully
- ✅ Audit trail logging

---

## Performance Optimization

### Content Delivery Network (CDN)

```
Provider: Cloudflare, AWS CloudFront

Benefits:
- Faster content delivery
- Global distribution
- DDoS protection
- Caching
- SSL included
```

### Compression

```nginx
# Enable Gzip compression
gzip on;
gzip_vary on;
gzip_min_length 1000;
gzip_types text/plain text/css text/xml text/javascript 
           application/json application/javascript application/xml+rss;
```

### Browser Caching

```nginx
# Cache static files for 1 year
location ~* \.(js|css|png|jpg|jpeg|gif|ico)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}

# Don't cache HTML
location ~ \.html?$ {
    expires 1h;
    add_header Cache-Control "public, must-revalidate";
}
```

### Image Optimization

- Use WEBP format
- Compress images
- Lazy loading
- Responsive images

### Minification

```bash
# Current files are already optimized
# For future versions:

# Minify HTML
html-minifier index.html

# Minify CSS
csso css/styles.css

# Minify JavaScript
terser js/app.js
```

### Load Balancing

```
For multiple servers:
- Use Nginx load balancing
- AWS Application Load Balancer
- Azure Load Balancer
- Geographic distribution
```

---

## Monitoring & Maintenance

### Uptime Monitoring

```
Services:
- UptimeRobot (free)
- Pingdom
- StatusCake
- New Relic

Alert when:
- Site goes down
- Response time > 2s
- Error rate increases
```

### Log Analysis

```bash
# View Nginx access logs
tail -f /var/log/nginx/access.log

# View error logs
tail -f /var/log/nginx/error.log

# Search logs
grep "404" /var/log/nginx/access.log

# Analyze traffic
goaccess /var/log/nginx/access.log
```

### Regular Backups

```bash
# Daily backup script
#!/bin/bash

BACKUP_DIR="/backups"
DATE=$(date +%Y%m%d_%H%M%S)

tar -czf $BACKUP_DIR/careflow_$DATE.tar.gz \
    /var/www/html/

# Keep last 30 days
find $BACKUP_DIR -type f -mtime +30 -delete
```

### Performance Monitoring

```
Monitor:
- CPU usage
- Memory usage
- Disk space
- Network bandwidth
- Request response time
- Error rates

Tools:
- New Relic
- Datadog
- Prometheus
- Grafana
```

### Security Updates

```bash
# Check for updates
apt update

# List updates
apt list --upgradable

# Apply updates
apt upgrade -y

# Reboot if needed
reboot
```

---

## Troubleshooting Deployment

### Issue: Site Not Accessible

**Symptoms:** Cannot reach site at domain

**Solutions:**
```bash
# 1. Check DNS
nslookup yourdomain.com

# 2. Check firewall
# Ensure ports 80 and 443 are open

# 3. Check web server
systemctl status nginx

# 4. Check file permissions
chmod 755 /var/www/html

# 5. Check error logs
tail /var/log/nginx/error.log
```

### Issue: HTTPS Not Working

**Symptoms:** Mixed content warning or connection errors

**Solutions:**
```bash
# 1. Check SSL certificate
ssl_certificate /path/to/cert.pem;
ssl_certificate_key /path/to/key.pem;

# 2. Update URLs to HTTPS
# All resources should use https://

# 3. Redirect HTTP to HTTPS
server {
    listen 80;
    server_name yourdomain.com;
    return 301 https://$server_name$request_uri;
}
```

### Issue: Slow Performance

**Symptoms:** Page loads slowly or times out

**Solutions:**
```bash
# 1. Check server resources
top
df -h
free -h

# 2. Enable compression
gzip on;

# 3. Enable caching
expires 1y;

# 4. Scale up resources
# More RAM, CPU, or additional servers

# 5. Use CDN
# Cloudflare or AWS CloudFront
```

### Issue: 404 Error

**Symptoms:** Page not found when accessing site

**Solutions:**
```bash
# 1. Check files exist
ls -la /var/www/html/

# 2. Check file permissions
chmod 644 index.html

# 3. Configure index file
index index.html;

# 4. Check nginx config
nginx -t

# 5. Try clean URL
try_files $uri $uri/ /index.html;
```

### Issue: Data Loss

**Symptoms:** Data disappeared after restart

**Solutions:**
```bash
# 1. Check localStorage still present
# Browser dev tools → Application → LocalStorage

# 2. Browser privacy mode clears data
# Use normal mode

# 3. Restore from backup
tar -xzf /backups/careflow_backup.tar.gz

# 4. Check disk space
df -h

# 5. Enable automatic backups
# Schedule daily backups
```

---

## Deployment Checklist

### Pre-Deployment
- [ ] Test all features locally
- [ ] Check browser compatibility
- [ ] Optimize images
- [ ] Minify code (future)
- [ ] Create backup plan
- [ ] Document configuration
- [ ] Prepare HTTPS certificate

### Deployment
- [ ] Upload files to server
- [ ] Set file permissions (755 for dirs, 644 for files)
- [ ] Configure web server
- [ ] Test all functionality
- [ ] Enable HTTPS/SSL
- [ ] Set up backups
- [ ] Configure monitoring
- [ ] Test on mobile

### Post-Deployment
- [ ] Monitor uptime
- [ ] Check error logs
- [ ] Verify backups working
- [ ] Test HTTPS
- [ ] Load test with multiple users
- [ ] Get feedback from users
- [ ] Document any issues
- [ ] Plan maintenance window

---

## Scaling Strategies

### When to Scale

- More than 100 concurrent users
- Average response time > 2 seconds
- CPU usage consistently > 70%
- Memory usage consistently > 80%

### Horizontal Scaling

```
Multiple servers behind load balancer:

[Users]
   ↓
[Load Balancer (Nginx/HAProxy)]
   ↓
[Server 1] [Server 2] [Server 3]
   ↓       ↓       ↓
[Shared Storage/Database]
```

### Vertical Scaling

- Increase server RAM
- Upgrade CPU
- More disk space
- Better network

### Caching Strategies

- Browser caching (1 year for static)
- HTTP caching headers
- CDN caching
- Database query caching

---

## Disaster Recovery

### Backup Strategy

```
Frequency: Daily
Retention: 30 days
Storage: Multiple locations
Encryption: AES-256

Files backed up:
- Database (if using)
- Application code
- Configuration files
- User data (localStorage migration)
```

### Recovery Process

```
1. Identify problem
2. Stop services
3. Restore from backup
4. Verify data integrity
5. Restart services
6. Monitor closely
7. Document incident
```

### High Availability

- Primary + Standby servers
- Automatic failover
- Load balancing
- Data replication
- Health checks

---

## Support Resources

- **Technical Documentation** - Developer reference
- **User Manual** - End-user guide
- **Quick Start Guide** - Quick reference
- **Community** - Stack Overflow, GitHub
- **Professional Services** - Hire consultants

---

**CareFlow HMS v1.0 - Deployment Guide**
*Last Updated: January 30, 2026*
*For questions, refer to Technical Documentation*
