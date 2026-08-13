import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import api, { getError } from "../services/api";
import QuestionForm from "../components/QuestionForm";

export default function QuestionDetails() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const isNew = !id;
  const isEdit = location.pathname.endsWith("/edit");

  const [question, setQuestion] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(!isNew);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isNew) {
      api
        .get(`/questions/${id}`)
        .then(({ data }) => setQuestion(data))
        .catch((err) => setError(getError(err)))
        .finally(() => setLoading(false));
    }
  }, [id, isNew]);

  const save = async (data) => {
    setSubmitting(true);
    setError("");

    try {
      const result = isNew
        ? await api.post("/questions", data)
        : await api.put(`/questions/${id}`, data);

      navigate(`/question/${result.data._id}`);
    } catch (err) {
      setError(getError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const remove = async () => {
    if (!window.confirm("Are you sure you want to delete this question?"))
      return;

    try {
      await api.delete(`/questions/${id}`);
      navigate("/questions");
    } catch (err) {
      setError(getError(err));
    }
  };

  if (loading) {
    return (
      <main className="page text-slate-600 dark:text-slate-300">
        Loading question...
      </main>
    );
  }

  if (error && !question) {
    return (
      <main className="page">
        <p className="rounded-lg bg-rose-50 p-3 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300">
          {error}
        </p>
      </main>
    );
  }

  // Add / Edit Question
  if (isNew || isEdit) {
    return (
      <main className="page max-w-3xl">
        <Link
          className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
          to={isNew ? "/questions" : `/question/${id}`}
        >
          ← Back
        </Link>

        <h1 className="mb-6 mt-3 text-3xl font-bold text-slate-900 dark:text-white">
          {isNew ? "Add Solved Question" : "Edit Question"}
        </h1>

        {error && (
          <p className="mb-4 rounded-lg bg-rose-50 p-3 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300">
            {error}
          </p>
        )}

        <QuestionForm
          initialQuestion={question}
          onSubmit={save}
          submitting={submitting}
        />
      </main>
    );
  }

  // View Question
  return (
    <main className="page max-w-3xl">
      <Link
        className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
        to="/questions"
      >
        ← My Questions
      </Link>

      <article className="card mt-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h1 className="text-3xl font-bold leading-tight text-slate-900 dark:text-white">
            {question.title}
          </h1>

          <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            {question.difficulty}
          </span>
        </div>

        <div className="mt-6 grid gap-4 border-y border-slate-100 py-5 dark:border-slate-700 sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Pattern
            </p>

            <p className="mt-1 font-medium text-slate-900 dark:text-slate-100">
              {question.pattern}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Date Added
            </p>

            <p className="mt-1 font-medium text-slate-900 dark:text-slate-100">
              {new Date(question.createdAt).toLocaleDateString()}
            </p>
          </div>

          {question.tags?.length > 0 && (
            <div className="sm:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Tags
              </p>

              <div className="mt-2 flex flex-wrap gap-2">
                {question.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-indigo-50 px-2 py-1 text-sm text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <section className="mt-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            My Notes
          </h2>

          <p className="mt-2 whitespace-pre-wrap leading-7 text-slate-600 dark:text-slate-300">
            {question.notes || "No notes added yet."}
          </p>
        </section>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            className="btn-primary"
            href={question.url}
            target="_blank"
            rel="noreferrer"
          >
            Open Question ↗
          </a>

          <Link className="btn-secondary" to={`/question/${id}/edit`}>
            Edit
          </Link>

          <button
            className="btn text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950"
            onClick={remove}
          >
            Delete
          </button>

          <Link className="btn-secondary" to="/random">
            🎲 Random Question
          </Link>
        </div>
      </article>
    </main>
  );
}
