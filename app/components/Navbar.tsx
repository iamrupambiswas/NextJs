import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full border-b bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <h1 className="text-xl font-semibold tracking-tight">
          MyApp
        </h1>

        {/* Nav Links */}
        <div className="flex items-center gap-6 text-sm font-medium text-gray-600">

          <Link
            href="/"
            className="transition hover:text-black"
          >
            Home
          </Link>

          <Link
            href="/users"
            className="transition hover:text-black"
          >
            Users
          </Link>

          <Link
            href="/counter"
            className="transition hover:text-black"
          >
            Counter
          </Link>

        </div>
      </div>
    </nav>
  );
}