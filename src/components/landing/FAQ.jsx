import React from "react";

const qs = [
  ["Do I need to log in?", "Yes, translating requires a free account."],
  ["Is my data private?", "Yes. Your inputs and videos are kept private."],
  ["Can I use this on mobile?", "Yes, it works in modern mobile browsers."],
  ["Can I share a video?", "Yes. You can download or get a shareable link."],
];

export default function FAQ() {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-4xl px-4">
        <h2 className="text-3xl font-bold text-base-900 text-center">FAQ</h2>
        <div className="mt-8 space-y-3">
          {qs.map(([q, a], i) => (
            <details
              key={i}
              className="rounded-xl border border-base-200 bg-white p-4"
            >
              <summary className="font-medium cursor-pointer">{q}</summary>
              <p className="text-sm text-base-600 mt-2">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
