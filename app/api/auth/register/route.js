// app/api/auth/register/route.js
// YE FILE: Naya user banane ke liye (database mein save karna)

import { NextResponse } from 'next/server';
import { getConnection, executeQuery } from '@/lib/db';
import { hashPassword } from '@/lib/auth';
import { TYPES } from 'tedious';

export async function POST(request) {
  try {
    // 1. Get form data
    const { email, password, fullName, phone } = await request.json();
    
    // 2. Validate data
    if (!email || !password || !fullName) {
      return NextResponse.json(
        { error: 'Email, password and full name are required' },
        { status: 400 }
      );
    }
    
    // 3. Check if user already exists
    const existingUsers = await executeQuery(
      'SELECT Id FROM Users WHERE Email = @email',
      [{ name: 'email', type: TYPES.NVarChar, value: email }]
    );
    
    if (existingUsers.length > 0) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 409 }
      );
    }
    
    // 4. Hash password
    const hashedPassword = await hashPassword(password);
    
    // 5. Insert user into database
    await executeQuery(
      `INSERT INTO Users (Email, PasswordHash, FullName, Phone, Role, CreatedAt)
       VALUES (@email, @passwordHash, @fullName, @phone, 'user', GETDATE())`,
      [
        { name: 'email', type: TYPES.NVarChar, value: email },
        { name: 'passwordHash', type: TYPES.NVarChar, value: hashedPassword },
        { name: 'fullName', type: TYPES.NVarChar, value: fullName },
        { name: 'phone', type: TYPES.NVarChar, value: phone || '' }
      ]
    );
    
    // 6. Return success response
    return NextResponse.json({
      success: true,
      message: 'User registered successfully! Please login.'
    }, { status: 201 });
    
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}