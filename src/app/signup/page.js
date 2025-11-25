"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import PasswordInput from "../../../components/PasswordInput";

export default function SignUpPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function saveUser(user) {
    const raw = localStorage.getItem("taskhub_users") || "[]";
    const users = JSON.parse(raw);
    users.push(user);
    localStorage.setItem("taskhub_users", JSON.stringify(users));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!name || !email || !password) {
      setError("Please fill all fields.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      const raw = localStorage.getItem("taskhub_users") || "[]";
      const users = JSON.parse(raw);
      if (users.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
        setError("An account with that email already exists.");
        setLoading(false);
        return;
      }
      saveUser({ name, email, password });
      // proceed to login
      router.push("/login");
    } catch (err) {
      console.error(err);
      setError("Unable to create account.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 p-6">
      <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-md">
        <h2 className="mb-1 text-2xl font-semibold text-zinc-900">Create your account</h2>
        <p className="mb-6 text-sm text-zinc-600">Fast, secure sign up for TaskHub.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700">Full name</label>
            <input
              className="w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-700 placeholder-zinc-400 outline-none focus:border-black"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Doe"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700">Email</label>
              <input
                type="email"
                className="w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-700 placeholder-zinc-400 outline-none focus:border-black"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
              />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <PasswordInput
              label="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
            <PasswordInput
              label="Confirm"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          {error && <div className="text-sm text-red-600">{error}</div>}

          <div className="flex items-center justify-between gap-4">
            <button
              type="submit"
              className="flex-1 rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:opacity-95 disabled:opacity-60"
              disabled={loading}
            >
              {loading ? "Creating…" : "Create account"}
            </button>
          </div>
        </form>

        <div className="mt-6 text-center text-sm text-zinc-600">
          Already have an account?{' '}
          <a className="font-medium text-zinc-900" href="/login">Sign in</a>
        </div>
      </div>
    </div>
  );
}
