'use client';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-900 px-6 py-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-black uppercase tracking-wider text-white">
          MH <span className="text-red-600">25</span>
        </Link>
        
        <div className="flex gap-6 text-sm font-bold tracking-wide uppercase">
          <Link href="/" className="text-zinc-400 hover:text-red-500 transition">Home</Link>
          <Link href="/menu" className="text-zinc-400 hover:text-red-500 transition">Menu</Link>
          <Link href="/about" className="text-zinc-400 hover:text-red-500 transition">About</Link>
          <Link href="/contact" className="text-zinc-400 hover:text-red-500 transition">Contact</Link>
        </div>
      </div>
    </nav>
  );
}