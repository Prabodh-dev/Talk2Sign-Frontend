import React from "react";
import {
  Sparkles,
  ShieldCheck,
  Scissors,
  Cpu,
  Cloud,
  Hand,
} from "lucide-react";

const items = [
  {
    icon: Hand,
    title: "ISL-first",
    desc: "Natural sign order with common patterns handled for you.",
  },
  {
    icon: Scissors,
    title: "Smooth videos",
    desc: "Cleanly stitched output that plays nicely everywhere.",
  },
  { icon: Cpu, title: "Fast results", desc: "From text to video in seconds." },
  {
    icon: ShieldCheck,
    title: "Private by design",
    desc: "Your content stays with you.",
  },
  {
    icon: Sparkles,
    title: "Simple to use",
    desc: "Clean, distraction-free interface.",
  },
  {
    icon: Cloud,
    title: "Share when ready",
    desc: "Optional upload to get a link you can share.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-3xl font-bold text-base-900 text-center">
          Why you’ll love it
        </h2>
        <p className="text-base-600 text-center mt-2">
          Everything you need to translate and show ISL easily.
        </p>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(({ icon: Icon, title, desc }, i) => (
            <div key={i} className="card">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-600 text-white grid place-items-center shrink-0">
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="text-sm text-base-600 mt-1">{desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
