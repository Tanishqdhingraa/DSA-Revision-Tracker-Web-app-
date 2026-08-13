import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { getError } from "../services/api";

export default function RandomQuestion() {
  const [questions, setQuestions] = useState([]);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/questions")
      .then(({ data }) => {
        setQuestions(data);

        if (data.length) {
          setSelected(data[Math.floor(Math.random() * data.length)]);
        }
      })
      .catch((err) => setError(getError(err)))
      .finally(() => setLoading(false));
  }, []);

  const another = () => {
    setSelected(questions[Math.floor(Math.random() * questions.length)]);
  };

  if (loading) {
    return (
      <main className="page text-slate-600 dark:text-slate-300">
        Finding a question...
      </main>
    );
  }

  if (error) {
    return (
      <main className="page">
        <p className="rounded-lg bg-rose-50 p-3 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300">
          {error}
        </p>
      </main>
    );
  }

  if (!questions.length) {
    return (
      <main className="page">
        <div className="card mx-auto max-w-xl text-center">
          <p className="text-3xl">🎲</p>

          <h1 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">
            Your revision bucket is empty.
          </h1>

          <p className="mt-2 text-slate-600 dark:text-slate-300">
            Add some solved questions first.
          </p>

          <Link className="btn-primary mt-5" to="/questions/new">
            + Add Your First Question
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="mx-auto max-w-2xl">
        <p className="text-center text-sm font-bold tracking-widest text-indigo-600 dark:text-indigo-400">
          🎲 YOUR RANDOM REVISION QUESTION
        </p>

        <article className="card mt-4 border-indigo-100 p-7 dark:border-indigo-900">
          <h1 className="text-3xl font-bold leading-tight text-slate-900 dark:text-white">
            {selected.title}
          </h1>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Pattern
              </p>

              <p className="font-semibold text-slate-900 dark:text-slate-100">
                {selected.pattern}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Difficulty
              </p>

              <p className="font-semibold text-slate-900 dark:text-slate-100">
                {selected.difficulty}
              </p>
            </div>
          </div>

          <section className="mt-6 border-t border-slate-100 pt-5 dark:border-slate-700">
            <h2 className="font-bold text-slate-900 dark:text-white">
              Your Notes
            </h2>

            <p className="mt-2 whitespace-pre-wrap leading-7 text-slate-600 dark:text-slate-300">
              {selected.notes || "No notes added for this question."}
            </p>
          </section>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              className="btn-primary"
              href={selected.url}
              target="_blank"
              rel="noreferrer"
            >
              Open Question ↗
            </a>

            <button className="btn-secondary" onClick={another}>
              🎲 Give Me Another
            </button>

            <Link className="btn-secondary" to={`/question/${selected._id}`}>
              View Details
            </Link>
          </div>
        </article>
      </div>
    </main>
  );
}
