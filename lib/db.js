// lib/db.js
// YE FILE: Database se connect karne ke liye

import { ConnectionPool, Request } from 'tedious';

// Database configuration
const config = {
  server: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '1433'),
  authentication: {
    type: 'default',
    options: {
      userName: process.env.DB_USER || 'sa',
      password: process.env.DB_PASSWORD || ''
    }
  },
  options: {
    database: process.env.DB_DATABASE || 'SalonDB',
    encrypt: true,  // For Azure
    trustServerCertificate: true,  // For local development
    enableArithAbort: true
  }
};

// Create connection pool
let pool = null;

export async function getConnection() {
  if (pool) {
    return pool;
  }
  
  return new Promise((resolve, reject) => {
    const connection = new ConnectionPool(config);
    
    connection.on('connect', (err) => {
      if (err) {
        console.error('Database connection failed:', err);
        reject(err);
      } else {
        console.log('✅ Connected to SQL Server database');
        pool = connection;
        resolve(connection);
      }
    });
    
    connection.connect();
  });
}

// Helper function to execute queries
export async function executeQuery(query, params = []) {
  const connection = await getConnection();
  
  return new Promise((resolve, reject) => {
    const request = new Request(query, (err, rowCount) => {
      if (err) {
        console.error('Query error:', err);
        reject(err);
      }
    });
    
    const rows = [];
    
    request.on('row', (columns) => {
      const row = {};
      columns.forEach(column => {
        row[column.metadata.colName] = column.value;
      });
      rows.push(row);
    });
    
    request.on('requestCompleted', () => {
      resolve(rows);
    });
    
    // Add parameters
    params.forEach(param => {
      request.addParameter(param.name, param.type, param.value);
    });
    
    connection.execSql(request);
  });
}

// Connection test
export async function testConnection() {
  try {
    const result = await executeQuery('SELECT @@VERSION as version');
    console.log('Database version:', result[0]?.version);
    return true;
  } catch (error) {
    console.error('Database test failed:', error);
    return false;
  }
}