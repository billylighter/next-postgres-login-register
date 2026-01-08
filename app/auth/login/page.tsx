'use client';

import { useState } from 'react';
import {useRouter} from "next/navigation";

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const router = useRouter()

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError('');

        const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        console.log(data)

        if (!res.ok) {
            setError(data.error || 'Login failed');
            return;
        }

        router.push('/dashboard');

    }

    return (
        <div className="max-w-md mx-auto p-5">
            <h1 className="text-2xl font-semibold mb-4">Login</h1>

            {error && (
                <p className="mb-3 text-sm text-red-600">
                    {error}
                </p>
            )}

            <form onSubmit={handleSubmit} className="space-y-3">
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    className="block w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    className="block w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />

                <button
                    type="submit"
                    className="block w-full rounded bg-blue-600 py-2 text-sm font-medium text-white hover:bg-blue-700 transition"
                >
                    Login
                </button>
            </form>
        </div>

    );
}
