// lib/auth.js
// YE FILE: Password hash karne aur JWT token banane ke liye

import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// 🔐 Hash password (register time)
export async function hashPassword(password) {
  const saltRounds = 10;
  const hashedPassword = await bcrypt.hash(password, saltRounds);
  return hashedPassword;
}

// 🔐 Compare password (login time)
export async function verifyPassword(plainPassword, hashedPassword) {
  const isValid = await bcrypt.compare(plainPassword, hashedPassword);
  return isValid;
}

// 🎫 Generate JWT token (login success par)
export function generateToken(userId, email, role) {
  const token = jwt.sign(
    {
      userId: userId,
      email: email,
      role: role || 'user'
    },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }  // 7 days mein expire
  );
  return token;
}

// 🔍 Verify JWT token (har protected request par)
export function verifyToken(token) {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return decoded;  // { userId, email, role, iat, exp }
  } catch (error) {
    return null;  // Token invalid ya expired
  }
}