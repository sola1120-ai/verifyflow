# Quick Start Guide

Get the Invoice Bank Verification Web App running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- PostgreSQL installed and running
- Git (optional)

## Step-by-Step Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy the example environment file:

```bash
copy .env.example .env
```

Edit `.env` and set your values:

```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/invoice_verification
ADMIN_KEY=my-secret-admin-key-12345
PORT=3000
NODE_ENV=development
```

**Important**: Replace `postgres:password` with your actual PostgreSQL credentials.

### 3. Create Database

Open PostgreSQL and create the database:

```sql
CREATE DATABASE invoice_verification;
```

Or using command line:

```bash
createdb invoice_verification
```

### 4. Initialize Database Tables

```bash
npm run init-db
```

You should see:
```
✓ Created invoices table
✓ Created verification_logs table
✓ Created indexes
✓ Database initialization completed successfully!
```

### 5. Start the Application

**Development mode** (with auto-reload):
```bash
npm run dev
```

**Production mode**:
```bash
npm start
```

### 6. Access the Application

Open your browser and go to:

- **Homepage**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin?key=my-secret-admin-key-12345

(Replace the key with your actual `ADMIN_KEY` from `.env`)

## First Steps

### Add Your First Invoice

1. Go to http://localhost:3000/admin?key=YOUR_ADMIN_KEY
2. Click "Add New Invoice"
3. Fill in the form:
   - Invoice Number: `INV-2025-001`
   - Bank Name: `Test Bank`
   - Bank Account Number: `1234567890`
   - Beneficiary Name: `Test Company` (optional)
4. Click "Register Invoice"

### Test Verification

1. Go to http://localhost:3000
2. Enter invoice number: `INV-2025-001`
3. Click "Verify Invoice"
4. You should see the bank details displayed!

## Common Issues

### "Database connection error"

- Make sure PostgreSQL is running
- Check your `DATABASE_URL` in `.env`
- Verify database exists: `psql -l`

### "Port 3000 already in use"

Change the port in `.env`:
```env
PORT=3001
```

### "Cannot find module"

Run:
```bash
npm install
```

### Admin page shows "Forbidden"

- Check that you're including `?key=YOUR_ADMIN_KEY` in the URL
- Verify `ADMIN_KEY` in `.env` matches what you're using

## Next Steps

- Read [README.md](README.md) for full documentation
- Check [DEPLOYMENT.md](DEPLOYMENT.md) for production deployment
- Review [prd.txt](prd.txt) for product requirements

## Development Tips

### Auto-reload on changes

Use development mode:
```bash
npm run dev
```

This uses `nodemon` to automatically restart when you change files.

### View logs

All verification requests are logged in the `verification_logs` table:

```sql
SELECT * FROM verification_logs ORDER BY verified_at DESC LIMIT 10;
```

### Reset database

To start fresh:

```sql
DROP TABLE IF EXISTS verification_logs;
DROP TABLE IF EXISTS invoices;
```

Then run:
```bash
npm run init-db
```

## Testing Checklist

- [ ] Homepage loads correctly
- [ ] Search form accepts input
- [ ] Verification works for existing invoice
- [ ] "Not found" message shows for non-existent invoice
- [ ] Admin panel accessible with correct key
- [ ] Can add new invoice
- [ ] Can edit existing invoice
- [ ] Can delete invoice
- [ ] All pages are responsive on mobile

## Need Help?

- Check the [README.md](README.md) for detailed information
- Review error messages in the terminal
- Check browser console for client-side errors
- Ensure all environment variables are set correctly

---

**Happy coding! 🚀**
