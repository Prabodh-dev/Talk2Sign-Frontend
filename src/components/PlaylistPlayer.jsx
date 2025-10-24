import { useEffect, useRef, useState } from "react";

/**
 * Clips: [{ url: string, durationMs?: number }]
 * Advances strictly by intended duration (durationMs) or on ended/error.
 * Guards against double-advance by cancelling timers/listeners before switching.
 */
export default function PlaylistPlayer({ clips = [] }) {
  const videoRef = useRef(null);
  const [i, setI] = useState(0);

  // Normalize inputs once
  const items = (clips || []).map((c) => ({
    src: resolveSrc(c?.url || ""),
    dur: Math.max(220, Number(c?.durationMs ?? 800)), // avoid too-short letters
  }));

  // Reset when playlist changes
  useEffect(() => setI(0), [JSON.stringify(items.map((x) => x.src))]);

  // Load current clip
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !items.length) return;

    v.pause();
    v.removeAttribute("src"); // ensure old source is dropped
    v.load();

    v.src = items[i].src;
    v.muted = true;
    v.playsInline = true;
    v.preload = "auto";

    const play = async () => {
      try {
        await v.play();
      } catch {
        /* user can press play */
      }
    };

    // start when metadata is ready (safer timebase)
    const onMeta = () => {
      v.currentTime = 0;
      play();
    };
    v.addEventListener("loadedmetadata", onMeta);
    // if metadata never fires (rare), try anyway
    const t = setTimeout(play, 250);

    return () => {
      clearTimeout(t);
      v.removeEventListener("loadedmetadata", onMeta);
    };
  }, [i, items.length]);

  // Advance logic (duration-based) with strict cleanup
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !items.length) return;

    let rafId = 0;
    let finished = false; // guard against double-advance
    const target = items[i].dur / 1000;
    const GRACE = 0.08;

    const advance = () => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(rafId);
      v.removeEventListener("ended", onEnded);
      v.removeEventListener("error", onError);
      setI((prev) => (prev + 1 < items.length ? prev + 1 : prev));
    };

    const tick = () => {
      // if no time yet, keep ticking
      if (!Number.isFinite(v.currentTime)) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      if (v.currentTime >= target - GRACE) {
        advance();
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    const onEnded = advance; // natural end → next
    const onError = advance; // 404/decoding error → skip to next

    rafId = requestAnimationFrame(tick);
    v.addEventListener("ended", onEnded);
    v.addEventListener("error", onError);

    return () => {
      cancelAnimationFrame(rafId);
      v.removeEventListener("ended", onEnded);
      v.removeEventListener("error", onError);
      finished = true; // prevent stray calls after unmount/switch
    };
  }, [i, items.length]);

  if (!items.length) {
    return (
      <div className="rounded-xl border p-4 text-sm text-base-600">
        No clips to play.
      </div>
    );
  }

  return (
    <div className="card p-0 overflow-hidden">
      <video
        ref={videoRef}
        controls
        crossOrigin="anonymous"
        className="w-full bg-black rounded-t-2xl"
      />
      <div className="p-3 text-sm text-base-600">
        Playing {i + 1} / {items.length}
      </div>
    </div>
  );
}

function resolveSrc(src) {
  const base = import.meta.env.VITE_API_BASE || "";
  if (!src) return "";
  if (src.startsWith("local://media/"))
    return `${base}${src.replace("local://", "/")}`;
  if (src.startsWith("/media/") || src.startsWith("/renders/"))
    return `${base}${src}`;
  return src; // absolute http(s)
}
