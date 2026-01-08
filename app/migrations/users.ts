import { sql } from '@vercel/postgres';

/**
 * Ensures the 'users' table exists.
 * Logs:
 * - "Table created successfully" if created
 * - "Table already exists" if it existed
 */
export default async function users() {
    // Enable UUID extension for gen_random_uuid
    await sql`CREATE EXTENSION IF NOT EXISTS "pgcrypto";`;

    // Check if 'users' table already exists
    const result = await sql`
    SELECT to_regclass('public.users') AS table_name;
  `;

    const tableExists = result.rows[0].table_name !== null;

    if (tableExists) {
        console.log("ℹ️ 'users' table already exists.");
    } else {
        // Table doesn't exist, create it
        await sql`
      CREATE TABLE users (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        created_at TIMESTAMP NOT NULL DEFAULT NOW()
      );
    `;
        console.log("✅ 'users' table created successfully.");
    }
}