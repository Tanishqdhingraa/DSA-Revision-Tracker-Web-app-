import { useState } from "react";

const patterns = [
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

export default function QuestionForm({
  initialQuestion,
  onSubmit,
  submitting,
}) {
  const [form, setForm] = useState({
    title: "",
    url: "",
    pattern: "",
    difficulty: "Medium",
    notes: "",
    ...initialQuestion,
    tags: Array.isArray(initialQuestion?.tags)
      ? initialQuestion.tags.join(", ")
      : "",
  });

  const change = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const submit = (event) => {
    event.preventDefault();

    onSubmit({
      ...form,
      tags: form.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    });
  };

  return (
    <form onSubmit={submit} className="card space-y-5">
      <div>
        <label className="label">Question Title</label>

        <input
          required
          name="title"
          value={form.title}
          onChange={change}
          placeholder="e.g. Longest Substring Without Repeating Characters"
        />
      </div>

      <div>
        <label className="label">Question URL</label>

        <input
          required
          type="url"
          name="url"
          value={form.url}
          onChange={change}
          placeholder="https://leetcode.com/problems/..."
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="label">Pattern</label>

          <select
            required
            name="pattern"
            value={form.pattern}
            onChange={change}
          >
            <option value="">Select a pattern</option>

            {patterns.map((pattern) => (
              <option key={pattern}>{pattern}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="label">Difficulty</label>

          <select name="difficulty" value={form.difficulty} onChange={change}>
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>
        </div>
      </div>

      <div>
        <label className="label">Notes</label>

        <textarea
          name="notes"
          rows="6"
          value={form.notes}
          onChange={change}
          placeholder="Your short revision notes, approach, edge cases..."
        />
      </div>

      <div>
        <label className="label">
          Tags{" "}
          <span className="font-normal text-slate-400 dark:text-slate-500">
            (comma separated)
          </span>
        </label>

        <input
          name="tags"
          value={form.tags}
          onChange={change}
          placeholder="String, HashMap, Interview"
        />
      </div>

      <button disabled={submitting} className="btn-primary" type="submit">
        {submitting ? "Saving..." : "Save Question"}
      </button>
    </form>
  );
}
