export default function UsersLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen">
            {/* Sidebar */}
            <aside className="w-64 bg-gray-100 p-6 border-r">
                <h2 className="font-bold mb-4">User Management</h2>
                <nav className="flex flex-col gap-2">
                    <a href="/users" className="text-blue-600 hover:underline">All Users</a>
                    <p className="text-sm text-gray-500 mt-4">Settings</p>
                    <p className="text-sm text-gray-500">Activity Logs</p>
                </nav>
            </aside>

            {/* Main Content */}
            <section className="flex-1">
                {children}
            </section>
        </div>
    );
}