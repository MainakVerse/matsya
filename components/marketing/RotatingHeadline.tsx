"use client";

import { useEffect, useState } from "react";

const PHRASES = ["Business Analyst", "Data Engineer", "Model Trainer"];
const LONGEST_PHRASE = PHRASES.reduce((a, b) => (b.length > a.length ? b : a));
const HOLD_MS = 5000;
const FADE_MS = 400;

export function RotatingHeadline() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const fadeOut = setTimeout(() => setVisible(false), HOLD_MS - FADE_MS);
    const next = setTimeout(() => {
      setIndex((i) => (i + 1) % PHRASES.length);
      setVisible(true);
    }, HOLD_MS);
    return () => {
      clearTimeout(fadeOut);
      clearTimeout(next);
    };
  }, [index]);

  return (
    <span className="relative inline-block align-top">
      {/* Invisible sizer reserves space for the longest phrase so the
          layout below never jumps as shorter/longer phrases rotate in. */}
      <span className="invisible" aria-hidden="true">
        {LONGEST_PHRASE}.
      </span>
      <span
        className="absolute inset-0 italic text-[#38bdf8] transition-opacity duration-[400ms] ease-in-out dark:text-[#7dd3fc]"
        style={{ opacity: visible ? 1 : 0 }}
      >
        {PHRASES[index]}.
      </span>
    </span>
  );
}
