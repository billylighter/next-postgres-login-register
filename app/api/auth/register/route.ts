import { sql } from '@/app/lib/db';
import bcrypt from 'bcrypt';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    const { email, password } = await req.json();

    const passwordHash = await bcrypt.hash(password, 12);

    try {
        await sql`
      INSERT INTO users (email, password_hash)
      VALUES (${email}, ${passwordHash})
    `;
    } catch {
        return NextResponse.json({ error: 'User exists' }, { status: 409 });
    }

    return NextResponse.json({ success: true });
}