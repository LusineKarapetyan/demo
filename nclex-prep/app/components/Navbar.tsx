"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signIn, signOut } from 'next-auth/react';

export default function Navbar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  const linkClasses = (path: string) =>
    `px-3 py-2 rounded-md text-sm font-medium ${
      pathname === path ? 'bg-blue-600 text-white' : 'text-blue-900 hover:bg-blue-100'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold text-blue-700">NCLEX Prep</Link>
        <nav className="flex items-center gap-2">
          <Link href="/dashboard" className={linkClasses('/dashboard')}>Dashboard</Link>
          <Link href="/quiz" className={linkClasses('/quiz')}>Quiz</Link>
          <Link href="/resources" className={linkClasses('/resources')}>Resources</Link>
          {session ? (
            <button onClick={() => signOut()} className="ml-2 px-3 py-2 text-sm rounded-md bg-rose-600 text-white">Logout</button>
          ) : (
            <button onClick={() => signIn()} className="ml-2 px-3 py-2 text-sm rounded-md bg-blue-600 text-white">Login</button>
          )}
        </nav>
      </div>
    </header>
  );
}
