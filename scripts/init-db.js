const pool = require('../config/database');

const createTables = async () => {
  const client = await pool.connect();
  
  try {
    console.log('Creating database tables...');
    
    // Create invoices table
    await client.query(`
      CREATE TABLE IF NOT EXISTS invoices (
        id SERIAL PRIMARY KEY,
        invoice_number VARCHAR(255) UNIQUE NOT NULL,
        bank_name VARCHAR(255) NOT NULL,
        bank_account_number VARCHAR(255) NOT NULL,
        beneficiary_name VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('✓ Created invoices table');
    
    // Create verification_logs table
    await client.query(`
      CREATE TABLE IF NOT EXISTS verification_logs (
        id SERIAL PRIMARY KEY,
        invoice_number VARCHAR(255) NOT NULL,
        ip_address VARCHAR(45),
        verified_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('✓ Created verification_logs table');
    
    // Create index for faster searches
    await client.query(`
      CREATE INDEX IF NOT EXISTS idx_invoice_number ON invoices(invoice_number);
    `);
    console.log('✓ Created indexes');
    
    console.log('\n✓ Database initialization completed successfully!');
    
  } catch (error) {
    console.error('Error creating tables:', error);
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
};

createTables().catch(err => {
  console.error('Failed to initialize database:', err);
  process.exit(1);
});
