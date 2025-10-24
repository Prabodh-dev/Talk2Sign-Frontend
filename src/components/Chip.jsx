import React from "react";
import { BadgeHelp } from "lucide-react";
import clsx from "clsx";

export default function Chip({ children, variant = "default" }) {
  return (
    <span
      className={clsx(
        "badge",
        variant === "wh" && "bg-brand-50 border-brand-100 text-brand-700",
        variant === "neg" && "bg-red-50 border-red-100 text-red-700"
      )}
    >
      {variant === "wh" && <BadgeHelp className="w-4 h-4" />}
      {children}
    </span>
  );
}
