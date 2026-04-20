"use client";

import { motion } from "framer-motion";

type FeedMessage = {
  author: string;
  text: string;
  side: "left" | "right";
};

type SimulatedFeedProps = {
  messages: FeedMessage[];
};

export function SimulatedFeed({ messages }: SimulatedFeedProps) {
  return (
    <div className="relative space-y-3" aria-label="Mensagens ofensivas simuladas">
      {messages.map((message, index) => (
        <motion.div
          key={`${message.author}-${message.text}`}
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 0.45,
            delay: index * 0.32,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={`flex ${message.side === "right" ? "justify-end" : "justify-start"}`}
        >
          <div
            className={`max-w-[88%] rounded-[1.6rem] border px-4 py-3 shadow-[0_14px_40px_rgba(0,0,0,0.2)] ${
              message.side === "right"
                ? "border-accent/28 bg-accent/12 text-white"
                : "border-white/10 bg-white/[0.04] text-white/84"
            }`}
          >
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.25em] text-white/40">
              {message.author}
            </p>
            <p className="mt-2 text-base leading-7">{message.text}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
