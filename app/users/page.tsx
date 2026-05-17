import Link from "next/link";

export default async function UsersPage() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();

    return (
        <main className="p-8">
            <h1 className="text-2xl font-bold mb-4">Users List</h1>
            <ul className="space-y-2">
                {users.map((user: any) => (
                    <li key={user.id} className="p-4 border rounded shadow-sm">
                        <Link href={`/users/${user.id}`} className="text-blue-600 font-medium block">
                            {user.name} →
                        </Link>
                    </li>
                ))}
            </ul>
        </main>
    );
}