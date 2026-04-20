"use client";

import { useEffect, useRef, useState } from "react";
import { LoaderCircle, Send, Sparkles, UserRound } from "lucide-react";
import { GlowCard } from "@/components/ui/glow-card";
import { chatStarters } from "@/lib/presentation";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  status?: "error";
};

const initialMessages: ChatMessage[] = [
  {
    id: "welcome-message",
    role: "assistant",
    content:
      "Oi. Eu sou o Lucas. Às vezes parece que tudo o que escreveram sobre mim continua aqui dentro.",
  },
];

function createMessageId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function LucasChat() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isPending, setIsPending] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isPending]);

  async function submitMessage(value: string) {
    const trimmed = value.trim();

    if (!trimmed || isPending) {
      return;
    }

    const nextUserMessage: ChatMessage = {
      id: createMessageId(),
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, nextUserMessage];
    setMessages(nextMessages);
    setInput("");
    setIsPending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: nextMessages.map(({ role, content }) => ({
            role,
            content,
          })),
        }),
      });

      const payload = (await response.json()) as { message?: string; error?: string };

      if (!response.ok || !payload.message) {
        throw new Error(payload.error ?? "Não foi possível responder.");
      }

      const assistantMessage = payload.message;

      setMessages((current) => [
        ...current,
        {
          id: createMessageId(),
          role: "assistant",
          content: assistantMessage,
        },
      ]);
    } catch (error) {
      const fallbackMessage =
        error instanceof Error
          ? error.message
          : "Não consegui responder agora.";

      setMessages((current) => [
        ...current,
        {
          id: createMessageId(),
          role: "assistant",
          content: fallbackMessage,
          status: "error",
        },
      ]);
    } finally {
      setIsPending(false);
    }
  }

  return (
    <GlowCard className="flex min-h-[70vh] flex-col rounded-[2.2rem] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/8 pb-5">
        <div className="flex items-center gap-3">
          <div className="rounded-3xl bg-gradient-to-br from-accent/90 to-accent-strong/80 p-3 text-[#08131a]">
            <UserRound className="size-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/42">
              Chat ao vivo
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-white">Lucas</h2>
          </div>
        </div>

        <div className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/55">
          respostas curtas, máx. 3 linhas
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {chatStarters.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => void submitMessage(prompt)}
            disabled={isPending}
            className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-left text-sm text-white/64 hover:border-white/18 hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {prompt}
          </button>
        ))}
      </div>

      <div
        data-scroll-nav="true"
        className="mt-5 flex-1 space-y-4 overflow-y-auto pr-1"
      >
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[88%] rounded-[1.6rem] px-4 py-3 ${
                message.role === "user"
                  ? "bg-gradient-to-br from-accent to-accent-strong text-[#08131a]"
                  : message.status === "error"
                    ? "border border-accent/20 bg-accent/10 text-white"
                    : "border border-white/8 bg-white/[0.04] text-white/86"
              }`}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.22em] opacity-70">
                {message.role === "user" ? "Você" : "Lucas"}
              </p>
              <p className="mt-2 whitespace-pre-wrap text-base leading-7">
                {message.content}
              </p>
            </div>
          </div>
        ))}

        {isPending ? (
          <div className="flex justify-start">
            <div className="inline-flex items-center gap-3 rounded-[1.6rem] border border-white/8 bg-white/[0.04] px-4 py-3 text-white/70">
              <LoaderCircle className="size-4 animate-spin text-accent-cool" />
              Lucas está pensando...
            </div>
          </div>
        ) : null}

        <div ref={chatEndRef} />
      </div>

      <form
        data-scroll-nav="true"
        className="mt-5 space-y-3"
        onSubmit={(event) => {
          event.preventDefault();
          void submitMessage(input);
        }}
      >
        <label htmlFor="lucas-chat-input" className="sr-only">
          Escreve uma pergunta para o Lucas
        </label>
        <textarea
          id="lucas-chat-input"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          rows={3}
          maxLength={220}
          placeholder="Escreve uma pergunta curta para o Lucas..."
          className="min-h-28 w-full rounded-[1.8rem] border border-white/10 bg-[#070d1a]/88 px-5 py-4 text-base text-white outline-none placeholder:text-white/30 focus:border-accent/50"
        />

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="inline-flex items-center gap-2 text-sm text-white/48">
            <Sparkles className="size-4 text-accent-cool" />
            Esta experiência depende de OPENAI_API_KEY em `.env` ou `.env.local`
          </div>
          <button
            type="submit"
            disabled={isPending || input.trim().length === 0}
            className="primary-button disabled:cursor-not-allowed disabled:opacity-55"
          >
            Enviar pergunta
            <Send className="size-4" />
          </button>
        </div>
      </form>
    </GlowCard>
  );
}
