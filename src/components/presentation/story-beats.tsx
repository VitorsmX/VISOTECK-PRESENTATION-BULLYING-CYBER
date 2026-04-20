"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { GlowCard } from "@/components/ui/glow-card";

type StoryBeat = {
  marker: string;
  title: string;
  body: string;
};

type StoryBeatsProps = {
  beats: StoryBeat[];
};

export function StoryBeats({ beats }: StoryBeatsProps) {
  const [visibleCount, setVisibleCount] = useState(1);

  useEffect(() => {
    if (visibleCount >= beats.length) {
      return;
    }

    const timeoutId = setTimeout(() => {
      setVisibleCount((current) => current + 1);
    }, 850);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [beats.length, visibleCount]);

  return (
    <GlowCard className="rounded-[2rem] p-6 sm:p-8">
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/42">
              Storytelling Progressivo
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-white">
              A violência vai se acumulando.
            </h2>
          </div>
          <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/56">
            {visibleCount}/{beats.length}
          </div>
        </div>

        <div className="relative pl-6">
          <div className="absolute bottom-2 left-1 top-2 w-px bg-gradient-to-b from-accent via-accent-cool/60 to-white/10" />

          <div className="space-y-5">
            {beats.slice(0, visibleCount).map((beat, index) => (
              <motion.div
                key={beat.marker}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <span
                  className={`absolute -left-[1.65rem] top-2 size-3 rounded-full border ${
                    index === visibleCount - 1
                      ? "border-accent bg-accent shadow-[0_0_20px_rgba(255,93,115,0.35)]"
                      : "border-white/18 bg-[#07101e]"
                  }`}
                />
                <div className="rounded-[1.5rem] border border-white/8 bg-white/[0.035] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/40">
                    {beat.marker}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-white">
                    {beat.title}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-white/66">
                    {beat.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </GlowCard>
  );
}
