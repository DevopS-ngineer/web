// app/api/auth/login/route.js
// YE FILE: User login karne ke liye (database se verify karna)

import { NextResponse } from 'next/server';
import { executeQuery } from '@/lib/db';
import { verifyPassword, generateToken } from '@/lib/auth';
import { TYPES } from 'tedious';

export async function POST(request) {
  try {
    // 1. Get login data
    const { email, password } = await request.json();
    
    // 2. Validate
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }
    
    // 3. Find user in database
    const users = await executeQuery(
      `SELECT Id, Email, PasswordHash, FullName, Phone, Role
       FROM Users 
       WHERE Email = @email`,
      [{ name: 'email', type: TYPES.NVarChar, value: email }]
    );
    
    // 4. Check if user exists
    if (users.length === 0) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }
    
    const user = users[0];
    
    // 5. Verify password
    const isPasswordValid = await verifyPassword(password, user.PasswordHash);
    
    if (!isPasswordValid) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }
    
    // 6. Update last login time
    await executeQuery(
      'UPDATE Users SET LastLogin = GETDATE() WHERE Id = @userId',
      [{ name: 'userId', type: TYPES.Int, value: user.Id }]
    );
    
    // 7. Generate JWT token
    const token = generateToken(user.Id, user.Email, user.Role);
    
    // 8. Return response (don't send password hash)
    const userData = {
      id: user.Id,
      email: user.Email,
      fullName: user.FullName,
      phone: user.Phone,
      role: user.Role
    };
    
    return NextResponse.json({
      success: true,
      token: token,
      user: userData,
      message: 'Login successful!'
    });
    
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}