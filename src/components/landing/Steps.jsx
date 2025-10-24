import React from "react";

const steps = [
  { n: 1, t: "Type a sentence", d: "Write your message in English." },
  { n: 2, t: "Translate", d: "We convert it into natural ISL signs." },
  { n: 3, t: "Watch the video", d: "Get a smooth ISL video you can play." },
];

export default function Steps() {
  return (
    <section className="py-12" id="how">
      <div className="mx-auto max-w-5xl px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-base-900 text-center">
          How it works
        </h2>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {steps.map((s) => (
            <div key={s.n} className="card text-center">
              <div className="mx-auto w-10 h-10 rounded-full bg-brand-600 text-white grid place-items-center font-semibold">
                {s.n}
              </div>
              <h3 className="mt-3 font-semibold">{s.t}</h3>
              <p className="text-sm text-base-600 mt-1">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
