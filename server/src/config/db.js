const mysql = require('mysql2/promise');

const host = process.env.DB_HOST || 'localhost';
const localHosts = new Set(['localhost', '127.0.0.1', '::1']);
const sslCa = process.env.DB_SSL_CA?.replace(/\\n/g, '\n');
const ssl = sslCa
  ? { ca: sslCa, rejectUnauthorized: true }
  : process.env.DB_SSL === 'true'
    ? { rejectUnauthorized: true }
    : undefined;

const pool = mysql.createPool({
  host,
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  allowPublicKeyRetrieval: localHosts.has(host),
  ssl,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

module.exports = pool;
