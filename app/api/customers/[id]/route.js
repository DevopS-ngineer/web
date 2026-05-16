// app/api/customers/[id]/route.js
// YE FILE: Customer delete karne ke liye (database se)

import { NextResponse } from 'next/server';
import { executeQuery } from '@/lib/db';
import { verifyToken } from '@/lib/auth';
import { TYPES } from 'tedious';

export async function DELETE(request, { params }) {
  try {
    const customerId = params.id;
    
    // 1. Get token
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
    
    // 3. Check if customer exists and user has permission
    const customers = await executeQuery(
      `SELECT UserId FROM Customers WHERE Id = @customerId`,
      [{ name: 'customerId', type: TYPES.Int, value: parseInt(customerId) }]
    );
    
    if (customers.length === 0) {
      return NextResponse.json(
        { error: 'Customer not found' },
        { status: 404 }
      );
    }
    
    const customer = customers[0];
    
    // Check permission: only admin or owner can delete
    if (decoded.role !== 'admin' && customer.UserId !== decoded.userId) {
      return NextResponse.json(
        { error: 'You do not have permission to delete this customer' },
        { status: 403 }
      );
    }
    
    // 4. Delete customer
    await executeQuery(
      `DELETE FROM Customers WHERE Id = @customerId`,
      [{ name: 'customerId', type: TYPES.Int, value: parseInt(customerId) }]
    );
    
    return NextResponse.json({
      success: true,
      message: 'Customer deleted successfully'
    });
    
  } catch (error) {
    console.error('Delete customer error:', error);
    return NextResponse.json(
      { error: 'Failed to delete customer' },
      { status: 500 }
    );
  }
}