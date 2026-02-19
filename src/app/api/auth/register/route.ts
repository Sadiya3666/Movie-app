import { NextRequest, NextResponse } from 'next/server';
import { createUser, getUserByEmail, getUserByUserId } from '@/lib/db';
import { hashPassword } from '@/lib/auth';
import { RegisterData } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const body: RegisterData = await req.json();
    const { user_id, name, email, password, phone_number } = body;

    // Validation
    if (!user_id || !name || !email || !password) {
      return NextResponse.json(
        { error: 'All required fields must be provided' },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: 'Password must be at least 8 characters long' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUserByEmail = await getUserByEmail(email);
    if (existingUserByEmail) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 409 }
      );
    }

    const existingUserByUserId = await getUserByUserId(user_id);
    if (existingUserByUserId) {
      return NextResponse.json(
        { error: 'User ID already taken' },
        { status: 409 }
      );
    }

    // Hash password and create user
    const password_hash = await hashPassword(password);
    const newUser = await createUser({
      user_id,
      name,
      email,
      phone_number: phone_number || undefined,
      password_hash,
    });

    // Remove password hash from response
    const { password_hash: _, ...userResponse } = newUser;

    return NextResponse.json(
      {
        message: 'User registered successfully',
        user: userResponse
      },
      { status: 201 }
    );

  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}
