import { sql } from '@vercel/postgres';

export type UserPublic = {
    id: string;
    email: string;
};

export async function getUserById(userId: string): Promise<UserPublic | null> {
    const { rows } = await sql`
        SELECT id, email
        FROM users
        WHERE id = ${userId}
            LIMIT 1
    `;

    if (rows.length === 0) {
        return null;
    }

    return {
        id: rows[0].id as string,
        email: rows[0].email as string,
    };
}

export type UserWithPassword = {
    id: string;
    email: string;
    passwordHash: string;
};

export async function getUserByEmail(email: string): Promise<UserWithPassword | null> {
    const { rows } = await sql`
        SELECT id, email, password_hash
        FROM users
        WHERE email = ${email}
        LIMIT 1
    `;

    if (rows.length === 0) {
        return null;
    }

    return {
        id: rows[0].id as string,
        email: rows[0].email as string,
        passwordHash: rows[0].password_hash as string,
    };
}
