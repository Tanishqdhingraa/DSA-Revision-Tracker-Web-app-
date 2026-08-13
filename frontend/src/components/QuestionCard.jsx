import { Link } from "react-router-dom";

const difficultyStyle = {
  Easy: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400",
  Medium: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400",
  Hard: "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-400",
};

export default function QuestionCard({ question, onDelete }) {
  return (
    <article className="card flex flex-col gap-4">
      <div>
        <div className="mb-3 flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold leading-snug text-slate-900 dark:text-white">
            {question.title}
          </h3>

          <span
            className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
              difficultyStyle[question.difficulty]
            }`}
          >
            {question.difficulty}
          </span>
        </div>

        <p className="text-sm text-slate-600 dark:text-slate-300">
          <span className="font-medium">Pattern:</span> {question.pattern}
        </p>

        {question.notes && (
          <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
            <span className="font-medium text-slate-700 dark:text-slate-200">
              Notes:{" "}
            </span>
            {question.notes}
          </p>
        )}
      </div>

      <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-4 dark:border-slate-700">
        <a
          className="btn-secondary py-2 text-sm"
          href={question.url}
          target="_blank"
          rel="noreferrer"
        >
          Open Question
        </a>

        <Link
          className="btn-secondary py-2 text-sm"
          to={`/question/${question._id}`}
        >
          View
        </Link>

        <Link
          className="btn-secondary py-2 text-sm"
          to={`/question/${question._id}/edit`}
        >
          Edit
        </Link>

        <button
          className="btn py-2 text-sm text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950"
          onClick={() => onDelete(question)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}
