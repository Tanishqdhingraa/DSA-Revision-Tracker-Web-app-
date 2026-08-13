import { Link, NavLink, useNavigate } from "react-router-dom";

export default function Navbar({ user, setUser, theme, setTheme }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  };

  const navClass = ({ isActive }) =>
    `rounded-md px-3 py-2 text-sm font-medium ${
      isActive
        ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-400"
        : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
    }`;

  return (
    <header className="border-b border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          to={user ? "/dashboard" : "/"}
          className="font-bold tracking-tight text-slate-900 dark:text-white"
        >
          DSA{" "}
          <span className="text-indigo-600 dark:text-indigo-400">Revision</span>
        </Link>

        {user ? (
          <>
            <div className="flex items-center gap-1">
              <NavLink className={navClass} to="/dashboard">
                Dashboard
              </NavLink>

              <NavLink className={navClass} to="/questions">
                My Questions
              </NavLink>

              <NavLink className={navClass} to="/random">
                🎲 Random
              </NavLink>
            </div>

            <div className="flex items-center gap-3">
              {/* Theme Toggle */}
              <button
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                className="rounded-md px-2 py-1 text-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Toggle dark mode"
              >
                {theme === "light" ? "🌙" : "☀️"}
              </button>

              <span className="hidden text-sm text-slate-500 dark:text-slate-300 sm:block">
                {user.name}
              </span>

              <button
                onClick={logout}
                className="text-sm font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
              >
                Logout
              </button>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <button
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              className="rounded-md px-2 py-1 text-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Toggle dark mode"
            >
              {theme === "light" ? "🌙" : "☀️"}
            </button>

            <Link className="btn-secondary py-2" to="/login">
              Login
            </Link>

            <Link className="btn-primary py-2" to="/register">
              Register
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
