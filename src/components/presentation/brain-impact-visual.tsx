"use client";

import { motion } from "framer-motion";
import { BellRing, Brain, HeartPulse, MoonStar, School } from "lucide-react";
import { GlowCard } from "@/components/ui/glow-card";
import { scienceNodes } from "@/lib/presentation";

const icons = {
  alerta: BellRing,
  autoestima: HeartPulse,
  sono: MoonStar,
  escola: School,
};

const positions = [
  "left-[6%] top-[14%]",
  "right-[5%] top-[10%]",
  "left-[10%] bottom-[10%]",
  "right-[8%] bottom-[14%]",
];

export function BrainImpactVisual() {
  return (
    <GlowCard className="relative min-h-[480px] overflow-hidden rounded-[2.2rem] p-6 sm:min-h-[540px] sm:p-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(116,231,255,0.12),transparent_48%)]" />
      <div className="absolute inset-10 rounded-full border border-white/6" />
      <div className="absolute inset-20 rounded-full border border-white/6" />

      <motion.div
        initial={{ opacity: 0.7, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="absolute left-1/2 top-1/2 flex aspect-square w-[min(38vw,18rem)] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/12 bg-[radial-gradient(circle,rgba(255,93,115,0.22),rgba(7,14,30,0.96))] p-6 text-center pulse-soft"
      >
        <div className="space-y-3">
          <div className="mx-auto inline-flex rounded-3xl bg-white/8 p-4 text-accent-cool">
            <Brain className="size-7" />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/42">
            Cérebro Adolescente
          </p>
          <h2 className="text-2xl font-semibold text-white">Em estado de alerta</h2>
          <p className="text-sm leading-7 text-white/66">
            O ataque social repetido mexe com sono, foco, autoestima e
            sensação de segurança.
          </p>
        </div>
      </motion.div>

      {scienceNodes.map((node, index) => {
        const Icon = icons[node.id as keyof typeof icons];

        return (
          <motion.div
            key={node.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: [0, -8, 0] }}
            transition={{
              opacity: { duration: 0.45, delay: index * 0.12 },
              y: {
                duration: 4 + index,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: index * 0.2,
              },
            }}
            className={`absolute w-[min(16rem,42vw)] ${positions[index]}`}
          >
            <div className="rounded-[1.6rem] border border-white/10 bg-[#0b1326]/86 p-4 shadow-[0_16px_40px_rgba(0,0,0,0.24)] backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/6 p-3 text-accent">
                  <Icon className="size-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {node.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-white/62">
                    {node.description}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </GlowCard>
  );
}
