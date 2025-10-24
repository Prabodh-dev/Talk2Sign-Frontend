import React from "react";
import { Hand, Github } from "lucide-react";
import { logoutUser } from "../services/api";

export default function Header({ user, onLoginClick, onLoggedOut }) {
  return (
    <header className="sticky top-0 z-10 bg-white/70 backdrop-blur border-b border-base-200">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-brand-600 grid place-items-center text-white">
            <Hand size={20} />
          </div>
          <div>
            <h1 className="text-lg font-semibold leading-tight">
              ISL Translator
            </h1>
            <p className="text-xs text-base-500 -mt-0.5">
              English → Indian Sign Language (Video)
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <a
            className="btn btn-ghost gap-2"
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
          >
            <Github size={18} /> Star
          </a>
          {user ? (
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
                  onLoggedOut?.();
                }}
              >
                Logout
              </button>
            </div>
          ) : (
            <button className="btn btn-ghost" onClick={onLoginClick}>
              Login / Register
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
