import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { getUserByEmail } from '@/app/lib/users';

const JWT_SECRET = process.env.JWT_SECRET!;

export async function POST(req: Request) {
    const { email, password } = await req.json();

    if (!email || !password) {
        return NextResponse.json(
            { error: 'Email and password are required' },
            { status: 400 }
        );
    }

    const user = await getUserByEmail(email);

    if (!user) {
        return NextResponse.json(
            { error: 'Invalid credentials' },
            { status: 401 }
        );
    }

    const valid = await bcrypt.compare(password, user.passwordHash);

    if (!valid) {
        return NextResponse.json(
            { error: 'Invalid credentials' },
            { status: 401 }
        );
    }

    const token = jwt.sign(
        {
            userId: user.id,
            userEmail: user.email,
        },
        JWT_SECRET,
        { expiresIn: '1m' }
    );

    const cookieStore = await cookies();
    cookieStore.set('access_token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
    });

    return NextResponse.json({ success: true });
}
