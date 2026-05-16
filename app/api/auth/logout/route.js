// app/api/auth/logout/route.js
// YE FILE: Logout karne ke liye (frontend token delete karega)

import { NextResponse } from 'next/server';

export async function POST(request) {
  // For JWT, backend doesn't need to do anything
  // Client just removes the token
  
  // But we can log the logout if needed
  console.log('User logged out');
  
  return NextResponse.json({
    success: true,
    message: 'Logged out successfully'
  });
}