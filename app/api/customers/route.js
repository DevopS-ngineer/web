// app/api/customers/route.js
// YE FILE: Database se saare customers laana (table ke liye)

import { NextResponse } from 'next/server';
import { executeQuery } from '@/lib/db';
import { verifyToken } from '@/lib/auth';
import { TYPES } from 'tedious';

export async function GET(request) {
  try {
    // 1. Get token from header
    const authHeader = request.headers.get('authorization');
    const token = authHeader?.split(' ')[1];
    
    if (!token) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }
    
    // 2. Verify token
    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json(
        { error: 'Invalid or expired token' },
        { status: 401 }
      );
    }
    
    // 3. Get all customers (jo bhi user logged in hai uska data)
    // Agar admin hai to sab dekh sakta hai, warna apne customers
    let customers;
    
    if (decoded.role === 'admin') {
      // Admin: sab customers dekhega
      customers = await executeQuery(`
        SELECT c.Id, c.CustomerName, c.CustomerPhone, c.CustomerEmail, 
               c.ServiceType, c.AppointmentDate, c.Status, c.CreatedAt,
               u.FullName as AddedBy
        FROM Customers c
        LEFT JOIN Users u ON c.UserId = u.Id
        ORDER BY c.CreatedAt DESC
      `);
    } else {
      // Regular user: sirf apne customers dekhega
      customers = await executeQuery(`
        SELECT Id, CustomerName, CustomerPhone, CustomerEmail, 
               ServiceType, AppointmentDate, Status, CreatedAt
        FROM Customers
        WHERE UserId = @userId
        ORDER BY CreatedAt DESC
      `,
      [{ name: 'userId', type: TYPES.Int, value: decoded.userId }]
      );
    }
    
    return NextResponse.json({
      success: true,
      customers: customers,
      count: customers.length
    });
    
  } catch (error) {
    console.error('Get customers error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch customers' },
      { status: 500 }
    );
  }
}