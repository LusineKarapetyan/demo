export default function Home() {
  return (
    <section className="grid gap-6">
      <div className="bg-white rounded-lg shadow p-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-blue-700">Prepare for the NCLEX with confidence</h1>
        <p className="mt-3 text-slate-700 max-w-2xl">Practice high‑yield questions, review detailed explanations, and track your progress across key nursing domains like pharmacology, med‑surg, and pediatrics.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="/quiz" className="px-5 py-2.5 rounded-md bg-blue-600 text-white">Start a quick quiz</a>
          <a href="/resources" className="px-5 py-2.5 rounded-md bg-blue-100 text-blue-800">Browse resources</a>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg p-6 border">
          <h3 className="font-semibold text-slate-900">Targeted Practice</h3>
          <p className="text-slate-600 text-sm mt-1">Multiple‑choice items with instant feedback and rationales.</p>
        </div>
        <div className="bg-white rounded-lg p-6 border">
          <h3 className="font-semibold text-slate-900">Progress Tracking</h3>
          <p className="text-slate-600 text-sm mt-1">See your completion %, accuracy, and weak topics.</p>
        </div>
        <div className="bg-white rounded-lg p-6 border">
          <h3 className="font-semibold text-slate-900">Curated Resources</h3>
          <p className="text-slate-600 text-sm mt-1">Organized study materials by category and system.</p>
        </div>
      </div>
    </section>
  );
}
