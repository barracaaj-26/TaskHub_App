"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import PasswordInput from "../../../components/PasswordInput";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const raw = localStorage.getItem("taskhub_users") || "[]";
      const users = JSON.parse(raw);
      const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
      if (!user || user.password !== password) {
        setError("Invalid email or password.");
        setLoading(false);
        return;
      }
      // set session
      localStorage.setItem("taskhub_user", JSON.stringify({ name: user.name, email: user.email }));
      router.push("/dashboard");
    } catch (err) {
      console.error(err);
      setError("Unable to sign in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 p-6">
      <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-md">
        <h2 className="mb-1 text-2xl font-semibold text-zinc-900">Welcome back</h2>
        <p className="mb-6 text-sm text-zinc-600">Sign in to access your dashboard.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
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

          <PasswordInput
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
          />

          {error && <div className="text-sm text-red-600">{error}</div>}

          <div>
            <button
              type="submit"
              className="w-full rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:opacity-95 disabled:opacity-60"
              disabled={loading}
            >
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </div>
        </form>

        <div className="mt-6 text-center text-sm text-zinc-600">
          New here?{' '}
          <a className="font-medium text-zinc-900" href="/signup">Create an account</a>
        </div>
      </div>
    </div>
  );
}
