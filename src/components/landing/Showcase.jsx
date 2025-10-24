import React from "react";

export default function Showcase() {
  return (
    <section className="py-10">
      <div className="mx-auto max-w-6xl px-4">
        <div className="rounded-2xl border border-base-200 bg-white p-6 glass">
          <p className="text-center text-sm text-base-600">
            Used in projects & demos at
          </p>
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 opacity-70">
            <div className="h-12 bg-base-100 rounded-xl grid place-items-center">
              College
            </div>
            <div className="h-12 bg-base-100 rounded-xl grid place-items-center">
              Hackathon
            </div>
            <div className="h-12 bg-base-100 rounded-xl grid place-items-center">
              NGO
            </div>
            <div className="h-12 bg-base-100 rounded-xl grid place-items-center">
              Research
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
