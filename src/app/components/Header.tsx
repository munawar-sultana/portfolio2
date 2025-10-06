"use client";
import Link from "next/link";

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-indigo-600 to-purple-600 shadow-md text-white">
      <nav className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <Link href="/" className="text-2xl font-bold">
          Munawar<span className="text-yellow-300">.Dev</span>
        </Link>
        <div className="space-x-6 text-lg">
          <Link href="/" className="hover:text-yellow-300 transition">Home</Link>
          <Link href="/about" className="hover:text-yellow-300 transition">About</Link>
          <Link href="/contact" className="hover:text-yellow-300 transition">Contact</Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;
