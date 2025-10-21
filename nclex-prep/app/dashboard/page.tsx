import { prisma } from '@/app/lib/prisma';
import { getServerSession, type DefaultSession } from 'next-auth';
import { authConfig } from '@/app/lib/auth';
import Link from 'next/link';

type SessionWithId = (DefaultSession & { user?: DefaultSession['user'] & { id?: string } }) | null;

export default async function DashboardPage() {
  const session = (await getServerSession(authConfig)) as SessionWithId;
  const userId = session?.user?.id;

  let progress = null as null | Awaited<ReturnType<typeof prisma.progress.findUnique>>;
  if (userId) {
    progress = await prisma.progress.findUnique({ where: { userId } });
  }

  return (
    <section className="grid gap-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-semibold">Welcome{session?.user?.name ? `, ${session.user.name}` : ''}</h1>
        {!userId && (
          <p className="mt-2 text-slate-600">Please <Link className="text-blue-700 underline" href="/auth/signin">sign in</Link> to track your progress.</p>
        )}
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg p-6 border">
          <p className="text-sm text-slate-500">Questions Completed</p>
          <p className="text-3xl font-semibold">{progress?.answeredQuestions ?? 0} / {progress?.totalQuestions ?? 0}</p>
        </div>
        <div className="bg-white rounded-lg p-6 border">
          <p className="text-sm text-slate-500">Accuracy</p>
          <p className="text-3xl font-semibold">{progress && progress.totalQuestions > 0 ? Math.round(((progress.correctAnswers ?? 0) / Math.max(progress.answeredQuestions ?? 1, 1)) * 100) : 0}%</p>
        </div>
        <div className="bg-white rounded-lg p-6 border">
          <p className="text-sm text-slate-500">Weak Topics</p>
          <p className="text-slate-800">{progress?.weakCategories ? JSON.stringify(progress.weakCategories) : '—'}</p>
        </div>
      </div>

      <div className="flex gap-3">
        <Link href="/quiz" className="px-4 py-2 rounded-md bg-blue-600 text-white">Take a quiz</Link>
        <Link href="/resources" className="px-4 py-2 rounded-md bg-blue-100 text-blue-800">Study resources</Link>
      </div>
    </section>
  );
}
