import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import api, { getError } from "../services/api";

export default function AuthForm({ register, setUser }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { data } = await api.post(
        register ? "/auth/register" : "/auth/login",
        form,
      );

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      setUser(data.user);
      navigate("/dashboard");
    } catch (err) {
      setError(getError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto flex min-h-[calc(100vh-65px)] max-w-md items-center px-4 py-10">
      <form onSubmit={submit} className="card w-full space-y-5">
        <div>
          <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
            YOUR REVISION BUCKET
          </p>

          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
            {register ? "Create your account" : "Welcome back"}
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Save solved questions now. Randomly revise them later.
          </p>
        </div>

        {error && (
          <p className="rounded-lg bg-rose-50 p-3 text-sm text-rose-700 dark:bg-rose-950/50 dark:text-rose-300">
            {error}
          </p>
        )}

        {register && (
          <div>
            <label className="label">Name</label>

            <input
              required
              name="name"
              value={form.name}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value,
                })
              }
            />
          </div>
        )}

        <div>
          <label className="label">Email</label>

          <input
            required
            type="email"
            name="email"
            value={form.email}
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
          />
        </div>

        <div>
          <label className="label">Password</label>

          <input
            required
            minLength="6"
            type="password"
            name="password"
            value={form.password}
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value,
              })
            }
          />
        </div>

        <button disabled={loading} className="btn-primary w-full" type="submit">
          {loading ? "Please wait..." : register ? "Create Account" : "Login"}
        </button>

        <p className="text-center text-sm text-slate-600 dark:text-slate-300">
          {register ? "Already have an account?" : "New to DSA Revision?"}{" "}
          <Link
            className="font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            to={register ? "/login" : "/register"}
          >
            {register ? "Login" : "Register"}
          </Link>
        </p>
      </form>
    </main>
  );
}
