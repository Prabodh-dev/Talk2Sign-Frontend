import React from "react";

export default function Hero({ onGetStarted }) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-50/70 to-white pointer-events-none" />
      <div className="mx-auto max-w-6xl px-4 pt-16 pb-10 md:pt-24 md:pb-16 relative">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-block rounded-full bg-white border border-base-200 px-3 py-1 text-xs text-base-600 mb-4">
              English → ISL (Video)
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-base-900 leading-tight">
              Translate English into
              <br />
              <span className="text-brand-700">Indian Sign Language</span>{" "}
              videos
            </h1>
            <p className="mt-4 text-base md:text-lg text-base-600">
              Type a sentence. We’ll convert it to ISL gloss, map to sign clips,
              and stitch a smooth video — all in your browser.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                onClick={onGetStarted}
                className="btn btn-primary text-base px-6 py-3"
              >
                Get Started
              </button>
              <a href="#features" className="btn btn-ghost">
                See features
              </a>
            </div>

            <div className="mt-6 text-xs text-base-500">
              No credit card • Fast stitching • Works with your local ISL clips
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
