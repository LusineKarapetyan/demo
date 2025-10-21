"use client";
import { signIn } from 'next-auth/react';
import { FormEvent, useState } from 'react';

export default function SignInPage() {
  const [email, setEmail] = useState('demo@nclexprep.test');
  const [password, setPassword] = useState('password');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await signIn('credentials', { email, password, redirect: true, callbackUrl: '/dashboard' });
    if (res?.error) setError(res.error);
    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow p-6 rounded-md">
      <h1 className="text-2xl font-semibold mb-4">Sign in</h1>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input className="mt-1 w-full border rounded px-3 py-2" value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
        </div>
        <div>
          <label className="block text-sm font-medium">Password</label>
          <input className="mt-1 w-full border rounded px-3 py-2" value={password} onChange={(e) => setPassword(e.target.value)} type="password" required />
        </div>
        {error && <p className="text-sm text-rose-600">{error}</p>}
        <button disabled={loading} className="w-full py-2 rounded bg-blue-600 text-white">{loading ? 'Signing in...' : 'Sign in'}</button>
      </form>
      <p className="text-xs text-slate-500 mt-3">Use demo credentials: demo@nclexprep.test / password</p>
    </div>
  );
}
