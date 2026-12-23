import { useEffect, useState } from "react";
import {
  UserRound,
  Mail,
  CalendarDays,
  Users,
  UserPlus,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL;

export default function App() {
  const [form, setForm] = useState({
    name: "",
    age: "",
    mailId: "",
  });

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/api/users`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load users");
        return res.json();
      })
      .then((data) => setUsers(data))
      .catch(() => setError("Unable to load user details"));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/api/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          age: Number(form.age),
          mailId: form.mailId.trim(),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Submit failed");
      }

      setUsers((prev) => [...prev, data]);

      setForm({
        name: "",
        age: "",
        mailId: "",
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f5f7fc] px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <header className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-xs font-semibold uppercase tracking-[2px] text-slate-500">
                User Management
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              User Directory
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Add and manage user information in one place.
            </p>
          </div>

          <div className="flex w-fit items-center gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3 shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Users size={21} />
            </div>

            <div>
              <p className="text-xs text-slate-500">Total Users</p>
              <p className="text-xl font-bold text-slate-900">
                {users.length}
              </p>
            </div>
          </div>
        </header>


        {/* Form Section */}
        <section className="mx-auto mb-8 max-w-2xl rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

          <div className="mb-5">
            <h2 className="text-lg font-semibold text-slate-800">
              Add New User
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Enter user details below.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter full name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Age
                </label>
                <input
                  type="number"
                  placeholder="Enter age"
                  min="1"
                  value={form.age}
                  onChange={(e) => setForm({ ...form, age: e.target.value })}
                  required
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="example@gmail.com"
                  value={form.mailId}
                  onChange={(e) => setForm({ ...form, mailId: e.target.value })}
                  required
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                {error}
              </p>
            )}

            <div className="flex justify-end pt-1">
              <button
                type="submit"
                disabled={loading}
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Saving..." : "Add User"}
              </button>
            </div>

          </form>
        </section>

        {/* User Cards Section */}
        <section>
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Registered Users
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                All submitted user details.
              </p>
            </div>

            <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
              {users.length} Records
            </span>
          </div>

          {users.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-14 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <Users size={26} />
              </div>

              <h3 className="font-semibold text-slate-800">
                No users added yet
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Submit the form above to see your first user card.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {users.map((user, index) => (
                <article
                  key={user._id || index}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-100/60"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-lg font-bold text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                      {user.name?.charAt(0).toUpperCase()}
                    </div>

                    <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-500">
                      #{String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mb-4 truncate text-lg font-bold text-slate-900">
                    {user.name}
                  </h3>

                  <div className="space-y-3 border-t border-slate-100 pt-4">

                    <div className="flex items-center gap-3">
                      <CalendarDays
                        size={17}
                        className="shrink-0 text-blue-500"
                      />
                      <span className="text-sm text-slate-600">
                        Age: <strong className="text-slate-800">{user.age}</strong>
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <Mail
                        size={17}
                        className="shrink-0 text-blue-500"
                      />
                      <span className="truncate text-sm text-slate-600">
                        {user.mailId}
                      </span>
                    </div>

                  </div>

                  <div className="mt-5 flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2">
                    <CheckCircle2 size={15} className="text-emerald-600" />
                    <span className="text-xs font-semibold text-emerald-700">
                      Successfully Registered
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <footer className="mt-12 border-t border-slate-200 py-5 text-center">
          <p className="text-xs text-slate-400">
            User Directory · MERN Stack Application
          </p>
        </footer>

      </div>
    </main>
  );
}
