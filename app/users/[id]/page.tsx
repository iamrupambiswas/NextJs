import Link from "next/link";

export default async function UserDetailsPage({
    params
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params;

    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    if (!res.ok) {
        return <div className="p-8 text-red-500">Failed to load user details.</div>;
    }
    const user = await res.json();

    return (
        <div className="p-10 border m-10 rounded-xl shadow-lg bg-white text-black">
            <h1 className="text-3xl font-bold border-b pb-2">{user.name}</h1>
            <div className="mt-4 space-y-2">
                <p><strong>Username:</strong> {user.username}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Website:</strong> {user.website}</p>
                <p><strong>City:</strong> {user.address.city}</p>
            </div>

            <Link href="/users"
                className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-md"
            >
                Back to Users
            </Link>
        </div>
    );
}