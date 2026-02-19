import { NextRequest, NextResponse } from 'next/server';
import { getUserByEmail, getUserByUserId } from '@/lib/db';
import { comparePassword, generateToken } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { emailOrUserId, password } = body;

    if (!emailOrUserId || !password) {
      return NextResponse.json(
        { error: 'Email/User ID and password are required' },
        { status: 400 }
      );
    }

    // Try to find user by email first, then by user_id
    let user = await getUserByEmail(emailOrUserId);
    if (!user) {
      user = await getUserByUserId(emailOrUserId);
    }

    if (!user) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Verify password
    const isPasswordValid = await comparePassword(password, user.password_hash);
    if (!isPasswordValid) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Generate JWT token
    const token = generateToken({
      userId: user.id,
      email: user.email,
      user_id: user.user_id,
    });

    // Remove password hash from response
    const { password_hash: _, ...userResponse } = user;

    return NextResponse.json({
      message: 'Login successful',
      user: userResponse,
      token,
    });

  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}
