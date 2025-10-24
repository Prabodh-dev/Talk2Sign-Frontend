import React, { useState } from "react";
import {
  loginUser,
  registerUser,
  getCurrentUser,
  logoutUser,
} from "../services/api";
import Spinner from "./Spinner";
import { X } from "lucide-react";

export default function AuthModal({ open, onClose, onAuth }) {
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  if (!open) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      if (mode === "login") {
        await loginUser({ email, password });
      } else {
        await registerUser({ name, email, password });
      }
      onAuth?.(getCurrentUser());
      onClose();
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm grid place-items-center p-4">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-soft p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-base-500 hover:text-base-700"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-xl font-semibold mb-1">
          {mode === "login" ? "Log in" : "Create account"}
        </h3>
        <p className="text-sm text-base-600 mb-4">
          {mode === "login"
            ? "Welcome back! Enter your credentials."
            : "Join to save and access translations."}
        </p>

        <form onSubmit={handleSubmit} className="space-y-3">
          {mode === "register" && (
            <div>
              <label className="text-sm">Name</label>
              <input
                className="input mt-1"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
              />
            </div>
          )}
          <div>
            <label className="text-sm">Email</label>
            <input
              className="input mt-1"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="text-sm">Password</label>
            <input
              type="password"
              className="input mt-1"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="******"
            />
          </div>

          {err && (
            <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl p-2">
              {err}
            </div>
          )}

          <button className="btn btn-primary w-full" type="submit">
            {loading ? (
              <span className="inline-flex items-center gap-2">
                <Spinner size={18} /> Please wait…
              </span>
            ) : mode === "login" ? (
              "Log in"
            ) : (
              "Create account"
            )}
          </button>
        </form>

        <div className="mt-4 text-sm text-center">
          {mode === "login" ? (
            <button
              className="text-brand-700 hover:underline"
              onClick={() => setMode("register")}
            >
              No account? Register
            </button>
          ) : (
            <button
              className="text-brand-700 hover:underline"
              onClick={() => setMode("login")}
            >
              Have an account? Log in
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function AuthBadge({ user, onLogout, onOpen }) {
  if (user) {
    return (
      <div className="flex items-center gap-2">
        <div className="rounded-full bg-brand-600 text-white w-8 h-8 grid place-items-center">
          {user.name?.[0]?.toUpperCase() || "U"}
        </div>
        <div className="text-sm">
          <div className="font-medium">{user.name}</div>
          <div className="text-base-500">{user.email}</div>
        </div>
        <button
          className="btn btn-ghost ml-2"
          onClick={() => {
            logoutUser();
            onLogout?.();
          }}
        >
          Logout
        </button>
      </div>
    );
  }
  return (
    <button className="btn btn-ghost" onClick={onOpen}>
      Login / Register
    </button>
  );
}
