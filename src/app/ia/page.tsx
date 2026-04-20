import { MessageCircleHeart, Shield, Sparkles, UserRound } from "lucide-react";
import { LucasChat } from "@/components/presentation/lucas-chat";
import { SlideShell } from "@/components/presentation/slide-shell";
import { GlowCard } from "@/components/ui/glow-card";

export default function IaPage() {
  return (
    <SlideShell>
      <div className="grid w-full gap-6 xl:grid-cols-[0.78fr_1.22fr] xl:items-start">
        <div className="space-y-6">
          <div className="space-y-5">
            <p className="eyebrow">IA Interativa</p>
            <h1 className="display-title text-[clamp(3.8rem,8vw,6.5rem)] leading-[0.9] text-white">
              Converse com Lucas, 15 anos.
            </h1>
            <p className="max-w-xl text-lg leading-8 text-white/72 sm:text-xl">
              Nesta parte da palestra, a plateia pode fazer perguntas e ouvir a
              resposta de um personagem que representa a experiência real de uma
              vítima de cyberbullying.
            </p>
          </div>

          <GlowCard className="rounded-[2rem] p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-3xl bg-gradient-to-br from-accent/85 to-accent-strong/75 p-4 text-[#08131a]">
                <UserRound className="size-7" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/42">
                  Personagem
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-white">
                  Lucas, 15 anos
                </h2>
                <p className="mt-2 text-sm leading-7 text-white/62">
                  Respostas curtas, humanas e emocionalmente contidas.
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/8 bg-white/[0.04] p-4">
                <div className="flex items-center gap-2 text-accent-cool">
                  <MessageCircleHeart className="size-4" />
                  <span className="text-xs font-semibold uppercase tracking-[0.24em] text-white/55">
                    Como usar
                  </span>
                </div>
                <p className="mt-3 text-sm leading-7 text-white/66">
                  Pergunte como ele se sente, o que mudou na rotina e do que ele
                  precisaria de um adulto.
                </p>
              </div>
              <div className="rounded-2xl border border-white/8 bg-white/[0.04] p-4">
                <div className="flex items-center gap-2 text-accent">
                  <Shield className="size-4" />
                  <span className="text-xs font-semibold uppercase tracking-[0.24em] text-white/55">
                    Segurança
                  </span>
                </div>
                <p className="mt-3 text-sm leading-7 text-white/66">
                  O sistema evita exagero, violência e linguagem ofensiva nas
                  respostas.
                </p>
              </div>
            </div>
          </GlowCard>

          <div className="glass-panel inline-flex max-w-xl items-center gap-3 rounded-2xl px-4 py-3 text-sm text-white/70">
            <Sparkles className="size-4 shrink-0 text-accent-cool" />
            Ideal para interagir ao vivo durante a palestra ou em tela cheia.
          </div>
        </div>

        <LucasChat />
      </div>
    </SlideShell>
  );
}
