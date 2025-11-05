# Deployment Guide - Boynton Company

Complete guide for deploying the Boynton Holdings Command Network Interface to production.

---

## Pre-Deployment Checklist

Before deploying, ensure:

- ✅ All features tested locally (see SETUP.md)
- ✅ Production build succeeds (`npm run build`)
- ✅ No TypeScript errors (`npm run lint`)
- ✅ Environment variables documented
- ✅ Supabase production database ready
- ✅ Git repository is clean and pushed

---

## Option 1: Deploy to Vercel (Recommended)

Vercel is built by the creators of Next.js and provides optimal performance.

### Step 1: Prepare Repository

```bash
# Initialize git if not already done
git init

# Add all files
git add .

# Commit
git commit -m "Initial deployment: Boynton Command Interface"

# Create GitHub repository and push
git remote add origin https://github.com/yourusername/boynton-company.git
git branch -M main
git push -u origin main
```

### Step 2: Import to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository
4. Vercel will auto-detect Next.js settings

### Step 3: Configure Environment Variables

In Vercel dashboard:

1. Go to **Settings** → **Environment Variables**
2. Add these variables for **Production**:

```
NEXT_PUBLIC_SUPABASE_URL = your-production-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY = your-production-anon-key
```

**Important:** Use a separate Supabase project for production!

### Step 4: Deploy

1. Click **Deploy**
2. Wait 2-3 minutes for build to complete
3. Vercel will provide a URL: `https://boynton-company.vercel.app`

### Step 5: Configure Custom Domain

1. In Vercel dashboard, go to **Settings** → **Domains**
2. Add `boynton.company`
3. Follow DNS configuration instructions:

**For most DNS providers:**

Add these records to your domain:

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

4. Wait for DNS propagation (can take up to 48 hours, usually faster)
5. Vercel will automatically provision SSL certificate

---

## Option 2: Deploy to Netlify

### Step 1: Prepare Repository

Same as Vercel - push to GitHub.

### Step 2: Import to Netlify

1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Choose GitHub and select your repository

### Step 3: Configure Build Settings

```
Build command: npm run build
Publish directory: .next
```

### Step 4: Environment Variables

Add in Netlify dashboard under **Site settings** → **Environment variables**:

```
NEXT_PUBLIC_SUPABASE_URL = your-production-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY = your-production-anon-key
```

### Step 5: Deploy

Click "Deploy site" and wait for build to complete.

---

## Option 3: Self-Hosted (VPS/Cloud)

For advanced users who want full control.

### Requirements

- Ubuntu 22.04 LTS server (or similar)
- Node.js 18+ installed
- Nginx for reverse proxy
- PM2 for process management
- SSL certificate (Let's Encrypt)

### Step 1: Server Setup

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PM2
sudo npm install -g pm2

# Install Nginx
sudo apt install -y nginx

# Install Certbot for SSL
sudo apt install -y certbot python3-certbot-nginx
```

### Step 2: Clone and Build

```bash
# Clone repository
cd /var/www
sudo git clone https://github.com/yourusername/boynton-company.git
cd boynton-company

# Install dependencies
sudo npm install

# Create .env.local with production variables
sudo nano .env.local
# Add your Supabase credentials

# Build
sudo npm run build
```

### Step 3: Configure PM2

```bash
# Create PM2 ecosystem file
sudo nano ecosystem.config.js
```

Add:

```javascript
module.exports = {
  apps: [{
    name: 'boynton-company',
    script: 'npm',
    args: 'start',
    cwd: '/var/www/boynton-company',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    }
  }]
}
```

Start application:

```bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

### Step 4: Configure Nginx

```bash
sudo nano /etc/nginx/sites-available/boynton-company
```

Add:

```nginx
server {
    listen 80;
    server_name boynton.company www.boynton.company;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Enable site:

```bash
sudo ln -s /etc/nginx/sites-available/boynton-company /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### Step 5: Set Up SSL

```bash
sudo certbot --nginx -d boynton.company -d www.boynton.company
```

Follow prompts to complete SSL setup.

---

## Post-Deployment Steps

### 1. Verify Deployment

- ✅ Visit your domain (https://boynton.company)
- ✅ Test all navigation links
- ✅ Submit test access request
- ✅ Check mobile responsiveness
- ✅ Run Lighthouse audit (target: 90+ scores)
- ✅ Test in multiple browsers (Chrome, Firefox, Safari, Edge)

### 2. Set Up Monitoring

**Vercel Analytics (if using Vercel):**
- Enable in Vercel dashboard
- Tracks page views, performance metrics

**Supabase Monitoring:**
- Check database usage in Supabase dashboard
- Set up alerts for high API usage
- Monitor access_requests table growth

**Custom Monitoring:**
- Set up [Google Analytics](https://analytics.google.com)
- Configure [Sentry](https://sentry.io) for error tracking
- Set up uptime monitoring (e.g., [UptimeRobot](https://uptimerobot.com))

### 3. Configure Production Supabase

**Best Practice:** Use separate Supabase projects for development and production.

1. Create new Supabase project for production
2. Run the same SQL schema setup (see SETUP.md)
3. Update production environment variables
4. Enable database backups in Supabase dashboard
5. Set up email notifications for new access requests (optional)

### 4. Security Hardening

- ✅ Verify HTTPS is working
- ✅ Check security headers (use [securityheaders.com](https://securityheaders.com))
- ✅ Enable Supabase RLS policies
- ✅ Set up rate limiting for form submissions (Supabase)
- ✅ Configure CORS properly
- ✅ Review and rotate API keys regularly

### 5. Performance Optimization

Run Lighthouse audit and optimize:

```bash
# Install Lighthouse CLI
npm install -g lighthouse

# Run audit
lighthouse https://boynton.company --view
```

Target scores:
- **Performance:** 95+
- **Accessibility:** 95+
- **Best Practices:** 95+
- **SEO:** 95+

Common optimizations:
- Enable Vercel Image Optimization
- Add loading="lazy" to images
- Minimize third-party scripts
- Enable edge caching

---

## Continuous Deployment

### Automatic Deployments (Vercel/Netlify)

Once connected, every push to `main` branch triggers automatic deployment:

```bash
# Make changes
git add .
git commit -m "Update: description of changes"
git push origin main

# Deployment happens automatically!
```

### Manual Deployments (Self-Hosted)

Create deployment script:

```bash
# Create deploy.sh
nano deploy.sh
```

Add:

```bash
#!/bin/bash
cd /var/www/boynton-company
git pull origin main
npm install
npm run build
pm2 restart boynton-company
```

Make executable and run:

```bash
chmod +x deploy.sh
./deploy.sh
```

---

## Rollback Procedure

### Vercel/Netlify

1. Go to **Deployments** in dashboard
2. Find previous successful deployment
3. Click "Promote to Production"

### Self-Hosted

```bash
cd /var/www/boynton-company
git log --oneline  # Find previous commit hash
git checkout <previous-commit-hash>
npm install
npm run build
pm2 restart boynton-company
```

---

## Domain Configuration Details

### DNS Records for boynton.company

**Option A: Using Vercel DNS (Recommended)**

| Type | Name | Value |
|------|------|-------|
| A | @ | 76.76.21.21 |
| CNAME | www | cname.vercel-dns.com |

**Option B: Using Cloudflare (Advanced)**

1. Add site to Cloudflare
2. Update nameservers at domain registrar
3. Add DNS records:

| Type | Name | Value | Proxy Status |
|------|------|-------|--------------|
| A | @ | 76.76.21.21 | Proxied |
| CNAME | www | @ | Proxied |

Benefits:
- DDoS protection
- Faster global CDN
- Additional security features

---

## Troubleshooting

### Build Fails

```bash
# Check error logs
# Common issues:
- Missing environment variables → Add in deployment platform
- TypeScript errors → Run `npm run lint` locally
- Dependency issues → Delete node_modules, run `npm install`
```

### Form Not Working in Production

```bash
# Checklist:
- ✅ Environment variables set correctly?
- ✅ Supabase table exists in production database?
- ✅ RLS policies configured?
- ✅ Check browser console for CORS errors
```

### Slow Performance

```bash
# Common causes:
- Large images → Optimize with Next.js Image component
- Too many animations → Reduce or optimize
- No CDN → Use Vercel/Cloudflare edge network
- Database queries slow → Add indexes in Supabase
```

### SSL Certificate Issues

```bash
# Vercel/Netlify: Automatic, contact support if issues
# Self-hosted: Renew certificate
sudo certbot renew
sudo systemctl restart nginx
```

---

## Backup Strategy

### Database Backups

Supabase Pro plan includes automatic daily backups.

**Manual backup:**
1. Go to Supabase dashboard
2. Database → Backups
3. Click "Download backup"

### Code Backups

Git repository serves as version control. Additional backups:
- GitHub (already backed up)
- Clone to local machine regularly
- Use GitHub Actions for automated backups to S3/other storage

---

## Monitoring Checklist

Weekly checks:
- [ ] Site is accessible and loading fast
- [ ] Forms are submitting successfully
- [ ] No JavaScript console errors
- [ ] SSL certificate is valid
- [ ] Supabase database is within limits
- [ ] Review access request submissions

Monthly checks:
- [ ] Run Lighthouse audit
- [ ] Review analytics data
- [ ] Update dependencies (`npm outdated`)
- [ ] Check for security vulnerabilities (`npm audit`)
- [ ] Verify backups are working

---

## Support & Maintenance

For ongoing support:
- Monitor GitHub repository for issues
- Set up Sentry for error tracking
- Configure Supabase email alerts
- Use Vercel notifications for deployment status

---

**Deployment Complete!** 🚀

Your Boynton Holdings Command Network Interface is now live and operational.

*— Boynton Holdings Engineering Team*





