import React, { useState } from "react";
import { translate, mapOnly } from "../services/api";
import Spinner from "./Spinner";
import Chip from "./Chip";
import AdvancedToggle from "./AdvancedToggle";
import { Wand2, Video, Lock } from "lucide-react";
import PlaylistPlayer from "./PlaylistPlayer";

export default function TranslatorForm({ onResult, isAuthed, onRequireAuth }) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState("full"); // "full" or "map"
  const [error, setError] = useState("");
  const [showAdvanced, setShowAdvanced] = useState(false); // NEW

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!text.trim()) return setError("Type something to translate");
    if (!isAuthed) {
      onRequireAuth?.();
      return;
    }

    setLoading(true);
    try {
      const data =
        mode === "full" ? await translate(text) : await mapOnly(text);
      // carry the toggle to the result panel
      onResult({ ...data, _showAdvanced: showAdvanced, _mode: mode });
    } catch (err) {
      if (err.status === 401) {
        setError("Please login to translate.");
        onRequireAuth?.();
      } else {
        setError(err.message || "Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  }

  const disabled = loading || !text.trim();

  return (
    <div className="card">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label className="text-sm font-medium text-base-700">
          Enter English sentence
        </label>
        <textarea
          className="input min-h-[110px] resize-y"
          placeholder='e.g., "What is your name?"'
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        {!isAuthed && (
          <div className="rounded-xl border border-amber-200 bg-amber-50 text-amber-900 p-3 text-sm flex items-center gap-2">
            <Lock className="w-4 h-4" />
            <span>Login or register to run translations.</span>
            <button
              type="button"
              className="btn btn-primary ml-auto"
              onClick={() => onRequireAuth?.()}
            >
              Login / Register
            </button>
          </div>
        )}

        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMode("full")}
              className={`btn ${mode === "full" ? "btn-primary" : "btn-ghost"}`}
              title="Generate stitched video"
            >
              <Video className="w-4 h-4 mr-2" /> Full Translate
            </button>
            <button
              type="button"
              onClick={() => setMode("map")}
              className={`btn ${mode === "map" ? "btn-primary" : "btn-ghost"}`}
              title="Only map to signs (no stitching)"
            >
              <Wand2 className="w-4 h-4 mr-2" /> Map Only
            </button>
          </div>

          {/* NEW: Advanced toggle */}
          <AdvancedToggle checked={showAdvanced} onChange={setShowAdvanced} />

          <button
            type="submit"
            className="btn btn-primary min-w-[140px]"
            disabled={disabled}
          >
            {loading ? (
              <>
                <Spinner size={18} />
                <span className="ml-2">Translating…</span>
              </>
            ) : (
              "Translate"
            )}
          </button>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 text-red-800 p-3 text-sm">
            {error}
          </div>
        )}
      </form>
    </div>
  );
}

/* ---------------- Result Panel (non-technical by default) ---------------- */

export function ResultPanel({ data }) {
  if (!data) return null;

  const showAdvanced = !!data._showAdvanced;
  const hasStitched = !!data.videoUrl;
  const clips = data.clips || [];
  const gloss = data.gloss || (data.debug?.gloss ?? []);
  const nmm = data.nmm || {};
  const timeline = data.timeline || [];

  return (
    <div className="card space-y-5">
      <h3 className="text-base font-semibold">Result</h3>

      {/* stitched video if available */}
      {hasStitched && <VideoCard videoUrl={data.videoUrl} />}

      {/* otherwise, play the clips sequentially */}
      {!hasStitched && clips.length > 0 && <PlaylistPlayer clips={clips} />}

      {/* advanced details (hidden by default) */}
      {showAdvanced && (
        <>
          <div className="flex flex-wrap gap-2">
            {nmm.wh && <Chip variant="wh">WH-Question</Chip>}
            {nmm.neg && <Chip variant="neg">Negation</Chip>}
          </div>

          {gloss.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {gloss.map((g, i) => (
                <Chip key={i}>{g}</Chip>
              ))}
            </div>
          )}

          {data.warnings?.length > 0 && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 text-amber-900 p-3 text-sm">
              <ul className="list-disc ml-5">
                {data.warnings.map((w, i) => (
                  <li key={i}>{w}</li>
                ))}
              </ul>
            </div>
          )}

          {timeline.length > 0 && (
            <div className="p-4 border rounded-xl text-sm text-base-600">
              <p className="font-medium mb-2">Timeline (debug)</p>
              {timeline.map((t, i) => (
                <div key={i}>
                  {(t.startMs / 1000).toFixed(2)}s →{" "}
                  {(t.endMs / 1000).toFixed(2)}s —{" "}
                  {t.src?.replace?.("local://media/", "")}
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

function VideoCard({ videoUrl }) {
  const base = import.meta.env.VITE_API_BASE || "";
  const src = videoUrl?.startsWith("local://media/")
    ? `${base}${videoUrl.replace("local://", "/")}`
    : videoUrl?.startsWith("/media/") || videoUrl?.startsWith("/renders/")
    ? `${base}${videoUrl}`
    : videoUrl;

  return (
    <div className="card p-0 overflow-hidden">
      <video
        controls
        crossOrigin="anonymous"
        preload="auto"
        className="w-full h-auto bg-black/80 rounded-t-2xl"
        src={src}
      />
    </div>
  );
}
