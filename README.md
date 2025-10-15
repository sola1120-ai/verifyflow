# Invoice Bank Verification Web App - MVP

A secure web application for verifying bank account details associated with invoice numbers, designed to prevent wire transfer fraud in international trade.

## 🎯 Overview

This application enables users to verify bank account information by searching for invoice numbers. It helps prevent financial fraud by providing a trusted source of truth for bank details associated with invoices.

### Key Features

- ✅ Invoice verification by invoice number
- ✅ Secure admin panel for managing invoice records
- ✅ Verification logging for audit trails
- ✅ Input validation and SQL injection prevention
- ✅ Rate limiting to prevent abuse
- ✅ Responsive, modern UI
- ✅ PostgreSQL database for reliable data storage

## 🏗️ Technology Stack

- **Backend**: Node.js with Express.js
- **Database**: PostgreSQL
- **Template Engine**: EJS
- **Security**: Helmet, Rate Limiting, Parameterized Queries
- **Styling**: Custom CSS with modern design
- **Client-side**: Vanilla JavaScript

## 📋 Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn package manager

## 🚀 Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd verifyflow
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
DATABASE_URL=postgresql://username:password@localhost:5432/invoice_verification
ADMIN_KEY=your-secure-admin-key-here
PORT=3000
NODE_ENV=development
```

**Important**: Change `ADMIN_KEY` to a secure random string!

### 4. Initialize the database

```bash
npm run init-db
```

This will create the necessary tables:
- `invoices` - Stores invoice and bank account information
- `verification_logs` - Logs all verification requests

### 5. Start the application

**Development mode** (with auto-reload):
```bash
npm run dev
```

**Production mode**:
```bash
npm start
```

The application will be available at `http://localhost:3000`

## 📖 Usage

### For Users (Verification)

1. Navigate to the homepage
2. Enter an invoice number in the search field
3. Click "Verify Invoice"
4. View the verified bank account details

### For Admins (Management)

1. Access the admin panel: `http://localhost:3000/admin?key=YOUR_ADMIN_KEY`
2. View all registered invoices
3. Add new invoices via "Add New Invoice"
4. Edit or delete existing invoices

**Note**: The admin key must be provided as a query parameter for security.

## 🗂️ Project Structure

```
verifyflow/
├── config/
│   └── database.js          # Database configuration
├── public/
│   ├── css/
│   │   └── styles.css       # Application styles
│   └── js/
│       └── main.js          # Client-side JavaScript
├── scripts/
│   └── init-db.js           # Database initialization script
├── views/
│   ├── admin/
│   │   ├── index.ejs        # Admin dashboard
│   │   ├── new.ejs          # New invoice form
│   │   └── edit.ejs         # Edit invoice form
│   ├── index.ejs            # Homepage
│   ├── result.ejs           # Verification result page
│   ├── 404.ejs              # 404 error page
│   └── 500.ejs              # 500 error page
├── .env.example             # Environment variables template
├── .gitignore
├── package.json
├── server.js                # Main application server
└── README.md
```

## 🔒 Security Features

- **SQL Injection Prevention**: All queries use parameterized statements
- **Input Validation**: Client and server-side validation
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **Admin Authentication**: Environment variable-based access control
- **Security Headers**: Helmet.js for HTTP security headers
- **IP Logging**: All verification requests are logged with IP addresses

## 🚢 Deployment

### Railway (Backend + Database)

1. Create a new project on [Railway](https://railway.app)
2. Add a PostgreSQL database service
3. Deploy the Node.js application
4. Set environment variables in Railway dashboard:
   - `DATABASE_URL` (automatically set by Railway)
   - `ADMIN_KEY`
   - `NODE_ENV=production`
5. Run database initialization:
   ```bash
   railway run npm run init-db
   ```

### Vercel (Alternative for Frontend)

For static hosting with serverless functions:

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Configure environment variables in Vercel dashboard

### Environment Variables for Production

```env
DATABASE_URL=<railway-postgres-url>
ADMIN_KEY=<secure-random-string>
PORT=3000
NODE_ENV=production
```

## 📊 Database Schema

### invoices table

| Column | Type | Description |
|--------|------|-------------|
| id | SERIAL | Primary key |
| invoice_number | VARCHAR(255) | Unique invoice identifier |
| bank_name | VARCHAR(255) | Name of the bank |
| bank_account_number | VARCHAR(255) | Bank account number |
| beneficiary_name | VARCHAR(255) | Optional beneficiary name |
| created_at | TIMESTAMP | Creation timestamp |
| updated_at | TIMESTAMP | Last update timestamp |

### verification_logs table

| Column | Type | Description |
|--------|------|-------------|
| id | SERIAL | Primary key |
| invoice_number | VARCHAR(255) | Searched invoice number |
| ip_address | VARCHAR(45) | Client IP address |
| verified_at | TIMESTAMP | Verification timestamp |

## 🧪 Testing

To test the application:

1. Start the server: `npm start`
2. Access homepage: `http://localhost:3000`
3. Add test data via admin panel: `http://localhost:3000/admin?key=YOUR_ADMIN_KEY`
4. Test verification with the added invoice numbers

## 🔮 Future Enhancements

- [ ] User authentication system
- [ ] SWIFT/IBAN validation integration
- [ ] Role-based access control
- [ ] REST API for external integrations
- [ ] Analytics dashboard
- [ ] Multi-language support
- [ ] Email notifications
- [ ] Two-factor authentication for admin

## 📝 API Endpoints

### Public Routes

- `GET /` - Homepage with search form
- `GET /verify?invoice=XXX` - Verify invoice and display results

### Admin Routes (require `?key=ADMIN_KEY`)

- `GET /admin` - Admin dashboard (list all invoices)
- `GET /admin/new` - New invoice form
- `POST /admin/create` - Create new invoice
- `GET /admin/edit/:id` - Edit invoice form
- `POST /admin/update/:id` - Update invoice
- `POST /admin/delete/:id` - Delete invoice

## 🐛 Troubleshooting

### Database Connection Error

- Verify PostgreSQL is running
- Check `DATABASE_URL` in `.env`
- Ensure database exists and credentials are correct

### Admin Access Denied

- Verify `ADMIN_KEY` in `.env` matches the query parameter
- Check for typos in the URL

### Port Already in Use

- Change `PORT` in `.env` to an available port
- Or stop the process using port 3000

## 📄 License

MIT License - feel free to use this project for your own purposes.

## 👥 Support

For issues or questions, please open an issue in the repository.

---

**Built with ❤️ to prevent wire transfer fraud in international trade**
