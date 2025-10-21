"use client";
import { useEffect, useMemo, useState } from 'react';
import { Question } from '@prisma/client';

type QuestionWithChoices = Question & { choices: { id: string; text: string; isCorrect: boolean }[] };

export default function QuizPage() {
  const [questions, setQuestions] = useState<QuestionWithChoices[]>([]);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    fetch('/api/quiz')
      .then((r) => r.json())
      .then((d) => setQuestions(d.questions));
  }, []);

  useEffect(() => {
    if (startTime === null) setStartTime(Date.now());
    const t = setInterval(() => setElapsed((Date.now() - (startTime ?? Date.now())) / 1000), 250);
    return () => clearInterval(t);
  }, [startTime]);

  const current = questions[idx];
  const numCorrect = useMemo(
    () => questions.slice(0, idx).filter((q) => q.choices.some((c) => c.isCorrect && c.id === selected)).length,
    [questions, idx, selected]
  );

  const onSubmit = () => {
    setShowAnswer(true);
  };

  const onNext = () => {
    setShowAnswer(false);
    setSelected(null);
    setIdx((i) => Math.min(i + 1, Math.max(questions.length - 1, 0)));
  };

  const scorePct = Math.round((numCorrect / Math.max(idx, 1)) * 100);

  return (
    <section className="grid gap-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Quick Quiz</h1>
        <div className="text-sm text-slate-600">Time: {Math.floor(elapsed)}s</div>
      </div>
      {current ? (
        <div className="bg-white rounded-lg shadow p-6">
          <p className="font-medium mb-4">{idx + 1}. {current.stem}</p>
          <div className="space-y-2">
            {current.choices.map((c) => (
              <label key={c.id} className={`block border rounded p-3 cursor-pointer ${selected === c.id ? 'border-blue-600 bg-blue-50' : 'hover:bg-slate-50'}`}>
                <input type="radio" name="choice" className="mr-2" checked={selected === c.id} onChange={() => setSelected(c.id)} />
                {c.text}
              </label>
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            {!showAnswer ? (
              <button disabled={!selected} onClick={onSubmit} className="px-4 py-2 rounded bg-blue-600 text-white disabled:opacity-50">Check answer</button>
            ) : (
              <button onClick={onNext} className="px-4 py-2 rounded bg-blue-600 text-white">Next</button>
            )}
          </div>
          {showAnswer && (
            <div className="mt-4">
              {current.choices.map((c) => (
                <div key={c.id} className={`text-sm ${c.isCorrect ? 'text-green-700' : selected === c.id ? 'text-rose-700' : 'text-slate-600'}`}>
                  {c.isCorrect ? 'Correct answer: ' : selected === c.id ? 'Your choice: ' : ''}{c.text}
                </div>
              ))}
              {current.explanation && <p className="text-sm text-slate-700 mt-2">Explanation: {current.explanation}</p>}
            </div>
          )}
        </div>
      ) : (
        <div className="text-slate-600">Loading questions…</div>
      )}

      <div className="bg-white rounded-lg p-4 border flex items-center justify-between">
        <div className="text-sm">Question {Math.min(idx + 1, questions.length)} / {questions.length || '—'}</div>
        <div className="text-sm">Score so far: {isFinite(scorePct) ? scorePct : 0}%</div>
      </div>
    </section>
  );
}
