import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api, { getError } from "../services/api";
import QuestionCard from "../components/QuestionCard";

const patterns = [
  "All",
  "Array",
  "String",
  "Sliding Window",
  "Two Pointer",
  "Binary Search",
  "Stack",
  "Queue",
  "Linked List",
  "Tree",
  "Graph",
  "Dynamic Programming",
  "Greedy",
  "Backtracking",
  "Heap",
  "HashMap",
  "Other",
];

export default function Questions() {
  const [questions, setQuestions] = useState([]);
  const [search, setSearch] = useState("");
  const [pattern, setPattern] = useState("All");
  const [difficulty, setDifficulty] = useState("All");
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(null);

  const load = () =>
    api
      .get("/questions")
      .then(({ data }) => setQuestions(data))
      .catch((err) => setError(getError(err)));

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(
    () =>
      questions.filter(
        (q) =>
          q.title.toLowerCase().includes(search.toLowerCase()) &&
          (pattern === "All" || q.pattern === pattern) &&
          (difficulty === "All" || q.difficulty === difficulty),
      ),
    [questions, search, pattern, difficulty],
  );

  const remove = async (question) => {
    if (!window.confirm(`Are you sure you want to delete "${question.title}"?`))
      return;

    setDeleting(question._id);

    try {
      await api.delete(`/questions/${question._id}`);
      setQuestions(questions.filter((q) => q._id !== question._id));
    } catch (err) {
      setError(getError(err));
    } finally {
      setDeleting(null);
    }
  };

  return (
    <main className="page">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            My Questions
          </h1>

          <p className="mt-2 text-slate-600 dark:text-slate-300">
            Your personal collection of solved questions.
          </p>
        </div>

        <Link className="btn-primary" to="/questions/new">
          + Add Question
        </Link>
      </div>

      {error && (
        <p className="mb-4 rounded-lg bg-rose-50 p-3 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300">
          {error}
        </p>
      )}

      <section className="card mb-6 grid gap-3 md:grid-cols-3">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by title..."
        />

        <select value={pattern} onChange={(e) => setPattern(e.target.value)}>
          {patterns.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>

        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
        >
          <option>All</option>
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>
      </section>

      {questions.length === 0 ? (
        <div className="card text-center">
          <p className="text-lg font-semibold text-slate-900 dark:text-white">
            Your revision bucket is empty.
          </p>

          <p className="mt-2 text-slate-500 dark:text-slate-400">
            Add solved questions to bring them back for revision later.
          </p>

          <Link className="btn-primary mt-5" to="/questions/new">
            + Add Your First Question
          </Link>
        </div>
      ) : filtered.length === 0 ? (
        <div className="card text-center text-slate-600 dark:text-slate-300">
          No questions match these filters.
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {filtered.map((question) => (
            <QuestionCard
              key={question._id}
              question={question}
              onDelete={remove}
              deleting={deleting}
            />
          ))}
        </div>
      )}
    </main>
  );
}
