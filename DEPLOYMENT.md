# Deployment Guide

This guide provides detailed instructions for deploying the Invoice Bank Verification Web App to production.

## 🎯 Deployment Options

### Option 1: Railway (Recommended)

Railway provides both PostgreSQL hosting and Node.js application hosting in one platform.

#### Step 1: Create Railway Account

1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub

#### Step 2: Create New Project

1. Click "New Project"
2. Select "Deploy PostgreSQL"
3. Wait for PostgreSQL to deploy

#### Step 3: Deploy Application

1. Click "New" → "GitHub Repo"
2. Select your repository
3. Railway will auto-detect Node.js and deploy

#### Step 4: Configure Environment Variables

In Railway dashboard, add these variables:

```
ADMIN_KEY=your-secure-random-key-here
NODE_ENV=production
PORT=3000
```

`DATABASE_URL` is automatically set by Railway when you add PostgreSQL.

#### Step 5: Initialize Database

In Railway terminal:

```bash
npm run init-db
```

Or use Railway CLI:

```bash
railway run npm run init-db
```

#### Step 6: Access Your App

Railway provides a public URL like: `https://your-app.railway.app`

---

### Option 2: Heroku

#### Prerequisites

- Heroku CLI installed
- Git repository initialized

#### Step 1: Create Heroku App

```bash
heroku create your-app-name
```

#### Step 2: Add PostgreSQL

```bash
heroku addons:create heroku-postgresql:hobby-dev
```

#### Step 3: Set Environment Variables

```bash
heroku config:set ADMIN_KEY=your-secure-key
heroku config:set NODE_ENV=production
```

#### Step 4: Deploy

```bash
git push heroku main
```

#### Step 5: Initialize Database

```bash
heroku run npm run init-db
```

#### Step 6: Open App

```bash
heroku open
```

---

### Option 3: DigitalOcean App Platform

#### Step 1: Create Account

Sign up at [digitalocean.com](https://www.digitalocean.com)

#### Step 2: Create App

1. Go to App Platform
2. Click "Create App"
3. Connect your GitHub repository

#### Step 3: Add Database

1. Add a "Database" component
2. Select PostgreSQL
3. Choose plan (Dev database is free)

#### Step 4: Configure Environment

Add environment variables:
- `ADMIN_KEY`
- `NODE_ENV=production`

#### Step 5: Deploy

DigitalOcean will automatically build and deploy.

#### Step 6: Initialize Database

Use the console to run:

```bash
npm run init-db
```

---

### Option 4: AWS (Advanced)

#### Services Needed

- **EC2**: Application server
- **RDS**: PostgreSQL database
- **Elastic Load Balancer**: Load balancing
- **Route 53**: DNS management

#### Step 1: Launch RDS PostgreSQL

1. Go to RDS console
2. Create PostgreSQL database
3. Note connection details

#### Step 2: Launch EC2 Instance

1. Choose Ubuntu Server
2. Configure security groups (allow port 3000)
3. SSH into instance

#### Step 3: Install Dependencies

```bash
sudo apt update
sudo apt install nodejs npm postgresql-client
```

#### Step 4: Deploy Application

```bash
git clone <your-repo>
cd verifyflow
npm install
```

#### Step 5: Configure Environment

Create `.env`:

```bash
DATABASE_URL=postgresql://user:pass@rds-endpoint:5432/dbname
ADMIN_KEY=your-secure-key
NODE_ENV=production
PORT=3000
```

#### Step 6: Initialize Database

```bash
npm run init-db
```

#### Step 7: Use PM2 for Process Management

```bash
npm install -g pm2
pm2 start server.js --name invoice-verification
pm2 startup
pm2 save
```

#### Step 8: Configure Nginx (Optional)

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

---

## 🔒 Security Checklist

Before deploying to production:

- [ ] Change `ADMIN_KEY` to a strong, random string (at least 32 characters)
- [ ] Set `NODE_ENV=production`
- [ ] Enable HTTPS/SSL (most platforms do this automatically)
- [ ] Configure database backups
- [ ] Set up monitoring and alerts
- [ ] Review rate limiting settings
- [ ] Ensure database credentials are secure
- [ ] Test admin access with the production key
- [ ] Verify all environment variables are set correctly

## 📊 Post-Deployment

### 1. Test the Application

- Visit homepage and verify it loads
- Test invoice verification with sample data
- Access admin panel with your `ADMIN_KEY`
- Add, edit, and delete test invoices

### 2. Add Initial Data

Access admin panel:
```
https://your-domain.com/admin?key=YOUR_ADMIN_KEY
```

Add your first invoices through the web interface.

### 3. Monitor Logs

**Railway:**
```bash
railway logs
```

**Heroku:**
```bash
heroku logs --tail
```

**PM2 (AWS/VPS):**
```bash
pm2 logs invoice-verification
```

### 4. Set Up Backups

**Railway/Heroku:**
- Automatic backups are included in paid plans
- Enable continuous protection in dashboard

**AWS RDS:**
```bash
aws rds modify-db-instance \
  --db-instance-identifier your-db \
  --backup-retention-period 7 \
  --preferred-backup-window "03:00-04:00"
```

## 🔄 Continuous Deployment

### GitHub Actions (Example)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Railway

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Install Railway
        run: npm install -g @railway/cli
      
      - name: Deploy
        run: railway up
        env:
          RAILWAY_TOKEN: ${{ secrets.RAILWAY_TOKEN }}
```

## 📈 Scaling Considerations

### Database Optimization

1. Add indexes for frequently queried fields:
```sql
CREATE INDEX idx_invoice_number ON invoices(invoice_number);
CREATE INDEX idx_verified_at ON verification_logs(verified_at);
```

2. Set up connection pooling (already configured in `config/database.js`)

3. Monitor query performance

### Application Scaling

- **Horizontal Scaling**: Add more instances behind a load balancer
- **Vertical Scaling**: Increase server resources (CPU/RAM)
- **Caching**: Add Redis for frequently accessed data

### Monitoring

Set up monitoring with:
- **Uptime monitoring**: UptimeRobot, Pingdom
- **Error tracking**: Sentry, Rollbar
- **Performance**: New Relic, DataDog

## 🆘 Troubleshooting

### Application Won't Start

1. Check logs for errors
2. Verify all environment variables are set
3. Ensure database is accessible
4. Check port availability

### Database Connection Failed

1. Verify `DATABASE_URL` format
2. Check database is running
3. Verify network connectivity
4. Check firewall rules

### Admin Access Not Working

1. Verify `ADMIN_KEY` is set correctly
2. Check URL includes `?key=YOUR_KEY`
3. Clear browser cache
4. Check server logs for errors

## 📞 Support

For deployment issues:
1. Check application logs
2. Review this guide
3. Consult platform-specific documentation
4. Open an issue in the repository

---

**Good luck with your deployment! 🚀**
