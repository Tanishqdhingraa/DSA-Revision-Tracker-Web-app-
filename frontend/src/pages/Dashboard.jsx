import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { getError } from "../services/api";

export default function Dashboard({ user }) {
  const [questions, setQuestions] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/questions")
      .then(({ data }) => setQuestions(data))
      .catch((err) => setError(getError(err)));
  }, []);

  const stats = {
    total: questions.length,
    patterns: new Set(questions.map((q) => q.pattern)).size,
    easy: questions.filter((q) => q.difficulty === "Easy").length,
    medium: questions.filter((q) => q.difficulty === "Medium").length,
    hard: questions.filter((q) => q.difficulty === "Hard").length,
  };

  return (
    <main className="page">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
            PERSONAL DSA NOTEBOOK
          </p>

          <h1 className="mt-1 text-3xl font-bold text-slate-900 dark:text-white">
            Welcome, {user?.name || "there"} 👋
          </h1>

          <p className="mt-2 text-slate-600 dark:text-slate-300">
            Solve → Save → Forget → Randomly Revise → Solve Again.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link className="btn-secondary" to="/questions/new">
            + Add Question
          </Link>

          <Link className="btn-primary" to="/random">
            🎲 Random Question
          </Link>
        </div>
      </div>

      {error && (
        <p className="mb-5 rounded-lg bg-rose-50 p-3 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300">
          {error}
        </p>
      )}

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {[
          ["Solved Questions", stats.total],
          ["Patterns Covered", stats.patterns],
          ["Easy", stats.easy],
          ["Medium", stats.medium],
          ["Hard", stats.hard],
        ].map(([label, value]) => (
          <div className="card" key={label}>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {label}
            </p>

            <p className="mt-1 text-3xl font-bold text-slate-900 dark:text-white">
              {value}
            </p>
          </div>
        ))}
      </section>

      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Recent Questions
          </h2>

          {questions.length > 0 && (
            <Link
              className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
              to="/questions"
            >
              View all
            </Link>
          )}
        </div>

        {questions.length === 0 ? (
          <div className="card text-center">
            <p className="text-lg font-semibold text-slate-900 dark:text-white">
              You haven't added any questions yet.
            </p>

            <p className="mt-2 text-slate-500 dark:text-slate-400">
              Start building your DSA revision bucket.
            </p>

            <Link className="btn-primary mt-5" to="/questions/new">
              + Add Your First Question
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-3">
            {questions.slice(0, 3).map((q) => (
              <Link
                className="card hover:border-indigo-200 dark:hover:border-indigo-800"
                to={`/question/${q._id}`}
                key={q._id}
              >
                <p className="font-semibold text-slate-900 dark:text-white">
                  {q.title}
                </p>

                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                  Pattern: {q.pattern}
                </p>

                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Difficulty: {q.difficulty}
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
