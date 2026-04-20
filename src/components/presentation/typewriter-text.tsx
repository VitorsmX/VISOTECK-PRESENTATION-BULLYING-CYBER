"use client";

import { useEffect, useState } from "react";

type TypewriterTextProps = {
  text: string;
  speedMs?: number;
  delayMs?: number;
  className?: string;
  showCaret?: boolean;
};

export function TypewriterText({
  text,
  speedMs = 28,
  delayMs = 120,
  className,
  showCaret = true,
}: TypewriterTextProps) {
  const [visibleLength, setVisibleLength] = useState(0);

  useEffect(() => {
    let intervalId: ReturnType<typeof setInterval> | undefined;
    const timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        setVisibleLength((current) => {
          if (current >= text.length) {
            if (intervalId) {
              clearInterval(intervalId);
            }

            return current;
          }

          return current + 1;
        });
      }, speedMs);
    }, delayMs);

    return () => {
      clearTimeout(timeoutId);

      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [delayMs, speedMs, text]);

  const isComplete = visibleLength >= text.length;

  return (
    <span className={className}>
      {text.slice(0, visibleLength)}
      {showCaret ? (
        <span
          aria-hidden="true"
          className={`ml-1 blink-caret text-accent ${isComplete ? "opacity-35" : ""}`}
        >
          |
        </span>
      ) : null}
    </span>
  );
}
