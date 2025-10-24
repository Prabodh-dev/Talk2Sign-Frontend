import React from "react";

export default function Footer() {
  return (
    <footer className="border-t border-base-200 py-8">
      <div className="mx-auto max-w-6xl px-4 flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="text-sm text-base-600">
          © {new Date().getFullYear()} ISL Translator
        </p>
        <nav className="text-sm flex gap-4">
          <a href="#features" className="text-base-600 hover:text-base-800">
            Features
          </a>
          <a href="#how" className="text-base-600 hover:text-base-800">
            How it works
          </a>
          <a href="#app" className="text-base-600 hover:text-base-800">
            Try it
          </a>
        </nav>
      </div>
    </footer>
  );
}
