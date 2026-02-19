import { Pool } from 'pg';

if (!process.env.DATABASE_URL) {
  console.warn('⚠️ DATABASE_URL is not defined in environment variables!');
}

if (process.env.DATABASE_URL?.includes('.i.aivencloud.com')) {
  console.error('❌ ERROR: You are using an INTERNAL Aiven hostname which will not work from Vercel. Please use the EXTERNAL Service URI.');
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL?.includes('aivencloud.com') ? { rejectUnauthorized: false } : false,
  connectionTimeoutMillis: 10000, // 10 seconds timeout for Vercel
});

export async function query(text: string, params?: any[]) {
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    console.log('Executed query', { text, duration, rows: res.rowCount });
    return res;
  } catch (error) {
    console.error('Database query error:', error);
    throw error;
  }
}

export async function getUsers() {
  const result = await query('SELECT * FROM users');
  return result.rows;
}

export async function createUser(userData: {
  user_id: string;
  name: string;
  email: string;
  phone_number?: string;
  password_hash: string;
}) {
  const { user_id, name, email, phone_number, password_hash } = userData;
  const result = await query(
    'INSERT INTO users (user_id, name, email, phone_number, password_hash) VALUES ($1, $2, $3, $4, $5) RETURNING *',
    [user_id, name, email, phone_number, password_hash]
  );
  return result.rows[0];
}

export async function getUserByEmail(email: string) {
  const result = await query('SELECT * FROM users WHERE email = $1', [email]);
  return result.rows[0];
}

export async function getUserByUserId(user_id: string) {
  const result = await query('SELECT * FROM users WHERE user_id = $1', [user_id]);
  return result.rows[0];
}
