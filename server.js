const express = require('express');
const path = require('path');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const pool = require('./config/database');

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet({
  contentSecurityPolicy: false, // Allow inline scripts for EJS
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});
app.use(limiter);

// Body parser middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware to get client IP
app.use((req, res, next) => {
  req.clientIp = req.headers['x-forwarded-for'] || req.connection.remoteAddress || req.ip;
  next();
});

// Routes
app.get('/', (req, res) => {
  res.render('index', { title: 'Invoice Bank Verification' });
});

app.get('/verify', async (req, res) => {
  const invoiceNumber = req.query.invoice;
  
  if (!invoiceNumber) {
    return res.render('result', {
      title: 'Verification Result',
      found: false,
      message: 'Please provide an invoice number.',
      invoice: null
    });
  }
  
  // Sanitize input
  const sanitizedInvoice = invoiceNumber.trim().replace(/[^\w\-]/g, '');
  
  try {
    // Query database
    const result = await pool.query(
      'SELECT invoice_number, bank_name, bank_account_number, beneficiary_name FROM invoices WHERE invoice_number = $1',
      [sanitizedInvoice]
    );
    
    // Log verification attempt
    await pool.query(
      'INSERT INTO verification_logs (invoice_number, ip_address) VALUES ($1, $2)',
      [sanitizedInvoice, req.clientIp]
    );
    
    if (result.rows.length > 0) {
      res.render('result', {
        title: 'Verification Result',
        found: true,
        message: 'Invoice verified successfully!',
        invoice: result.rows[0]
      });
    } else {
      res.render('result', {
        title: 'Verification Result',
        found: false,
        message: 'Invoice not found or not yet registered.',
        invoice: null
      });
    }
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).render('500', { title: 'Server Error' });
  }
});

// Admin middleware
const adminAuth = (req, res, next) => {
  const adminKey = req.query.key || req.body.key;
  
  if (adminKey !== process.env.ADMIN_KEY) {
    return res.status(403).send('Forbidden: Invalid admin key');
  }
  
  next();
};

// Admin routes
app.get('/admin', adminAuth, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM invoices ORDER BY created_at DESC'
    );
    
    res.render('admin/index', {
      title: 'Admin Dashboard',
      invoices: result.rows,
      adminKey: req.query.key
    });
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).render('500', { title: 'Server Error' });
  }
});

app.get('/admin/new', adminAuth, (req, res) => {
  res.render('admin/new', {
    title: 'Register New Invoice',
    adminKey: req.query.key
  });
});

app.post('/admin/create', adminAuth, async (req, res) => {
  const { invoice_number, bank_name, bank_account_number, beneficiary_name } = req.body;
  
  // Validation
  if (!invoice_number || !bank_name || !bank_account_number) {
    return res.status(400).send('All required fields must be filled');
  }
  
  try {
    await pool.query(
      'INSERT INTO invoices (invoice_number, bank_name, bank_account_number, beneficiary_name) VALUES ($1, $2, $3, $4)',
      [invoice_number.trim(), bank_name.trim(), bank_account_number.trim(), beneficiary_name?.trim() || null]
    );
    
    res.redirect(`/admin?key=${req.body.key}`);
  } catch (error) {
    if (error.code === '23505') { // Unique violation
      res.status(400).send('Invoice number already exists');
    } else {
      console.error('Database error:', error);
      res.status(500).render('500', { title: 'Server Error' });
    }
  }
});

app.post('/admin/delete/:id', adminAuth, async (req, res) => {
  const { id } = req.params;
  
  try {
    await pool.query('DELETE FROM invoices WHERE id = $1', [id]);
    res.redirect(`/admin?key=${req.body.key}`);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).render('500', { title: 'Server Error' });
  }
});

app.get('/admin/edit/:id', adminAuth, async (req, res) => {
  const { id } = req.params;
  
  try {
    const result = await pool.query('SELECT * FROM invoices WHERE id = $1', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).send('Invoice not found');
    }
    
    res.render('admin/edit', {
      title: 'Edit Invoice',
      invoice: result.rows[0],
      adminKey: req.query.key
    });
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).render('500', { title: 'Server Error' });
  }
});

app.post('/admin/update/:id', adminAuth, async (req, res) => {
  const { id } = req.params;
  const { invoice_number, bank_name, bank_account_number, beneficiary_name } = req.body;
  
  if (!invoice_number || !bank_name || !bank_account_number) {
    return res.status(400).send('All required fields must be filled');
  }
  
  try {
    await pool.query(
      'UPDATE invoices SET invoice_number = $1, bank_name = $2, bank_account_number = $3, beneficiary_name = $4, updated_at = CURRENT_TIMESTAMP WHERE id = $5',
      [invoice_number.trim(), bank_name.trim(), bank_account_number.trim(), beneficiary_name?.trim() || null, id]
    );
    
    res.redirect(`/admin?key=${req.body.key}`);
  } catch (error) {
    if (error.code === '23505') {
      res.status(400).send('Invoice number already exists');
    } else {
      console.error('Database error:', error);
      res.status(500).render('500', { title: 'Server Error' });
    }
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).render('404', { title: 'Page Not Found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).render('500', { title: 'Server Error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n✓ Server running on http://localhost:${PORT}`);
  console.log(`✓ Environment: ${process.env.NODE_ENV || 'development'}`);
});
