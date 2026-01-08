import {cookies} from 'next/headers';
import { redirect } from 'next/navigation';


export default async function Dashboard() {
    const cookieStore = await cookies();

    const res = await fetch('http://localhost:3000/api/me', {
        headers: {
            Cookie: cookieStore.toString(),
        },
        cache: 'no-store',
    });

    if (!res.ok) {
        redirect('/auth/login');
    }

    const data = await res.json();

    return (
        <div className="max-w-md mx-auto p-5">
            <h1 className="text-2xl font-semibold mb-2">
                Dashboard
            </h1>

            <p className="text-sm text-gray-700">
                Hello, <b className={"bg-amber-600 text-gray-100 p-1 rounded"}>{data.email}</b>
            </p>
        </div>
    );
}
