import { prisma } from '@/app/lib/prisma';

export default async function ResourcesPage() {
  const resources = await prisma.resource.findMany({ orderBy: { title: 'asc' } });

  const groups = resources.reduce<Record<string, typeof resources>>((acc, r) => {
    const key = r.category;
    (acc[key] ||= [] as typeof resources).push(r);
    return acc;
  }, {} as Record<string, typeof resources>);

  return (
    <section className="grid gap-6">
      <h1 className="text-2xl font-semibold">Learning Resources</h1>
      {Object.entries(groups).map(([category, items]) => (
        <div key={category} className="bg-white rounded-lg border">
          <div className="px-6 py-3 border-b flex items-center justify-between">
            <h2 className="font-medium">{category.replaceAll('_', ' ')}</h2>
          </div>
          <ul className="divide-y">
            {items.map((r) => (
              <li key={r.id} className="px-6 py-4">
                <p className="font-medium text-slate-900">{r.title}</p>
                {r.content && <p className="text-slate-600 text-sm mt-1">{r.content}</p>}
                {r.url && (
                  <a href={r.url} target="_blank" rel="noreferrer" className="text-blue-700 text-sm hover:underline mt-2 inline-block">
                    Open resource ↗
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
