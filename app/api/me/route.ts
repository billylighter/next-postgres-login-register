import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';
import { NextResponse } from 'next/server';
import { getUserById } from '@/app/lib/users';
import type { AuthJWTPayload } from '@/app/lib/auth';

export async function GET() {
    const JWT_SECRET = process.env.JWT_SECRET!;
    const token = (await cookies()).get('access_token')?.value;

    if (!token) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    let payload: AuthJWTPayload;

    try {
        payload = jwt.verify(token, JWT_SECRET) as AuthJWTPayload;
    } catch {
        return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const user = await getUserById(payload.userId);

    return NextResponse.json(user);

    if (!user) {
        return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json(user);
}
