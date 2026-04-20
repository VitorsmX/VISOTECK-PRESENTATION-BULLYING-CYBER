import Link from "next/link";
import { ArrowRight, MessageCircleMore, Sparkles } from "lucide-react";
import { SimulatedFeed } from "@/components/presentation/simulated-feed";
import { SlideShell } from "@/components/presentation/slide-shell";
import { TypewriterText } from "@/components/presentation/typewriter-text";
import { GlowCard } from "@/components/ui/glow-card";
import { introMessages } from "@/lib/presentation";

export default function Home() {
  return (
    <SlideShell>
      <div className="grid w-full gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
        <div className="space-y-8">
          <div className="space-y-5">
            <p className="eyebrow">Bullying e Cyberbullying</p>
            <h1 className="display-title max-w-5xl text-[clamp(4.4rem,11vw,8.9rem)] leading-[0.88] text-white">
              <TypewriterText text="O que você escreve pode marcar alguém para sempre." />
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-white/72 sm:text-xl">
              Esta não é uma página comum. É uma apresentação interativa para
              fazer a plateia sentir o peso de uma mensagem antes de chamar de
              brincadeira.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/historia" className="primary-button">
              Começar a apresentação
              <ArrowRight className="size-4" />
            </Link>
            <Link href="/ia" className="secondary-button">
              <MessageCircleMore className="size-4" />
              Conversar com Lucas
            </Link>
          </div>

          <div className="glass-panel inline-flex rounded-full px-4 py-2 text-sm text-white/70">
            <span className="mr-2 inline-flex items-center gap-2">
              <Sparkles className="size-4 text-accent-cool" />
              Modo palestra:
            </span>
            o scroll começa desativado, mas pode ser ligado no topo.
          </div>
        </div>

        <GlowCard className="relative overflow-hidden rounded-[2rem] p-6 sm:p-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,93,115,0.14),transparent_55%)]" />
          <div className="relative z-10 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/45">
                  Mensagens simuladas
                </p>
                <p className="mt-2 text-2xl font-semibold text-white">
                  O impacto pode começar em segundos.
                </p>
              </div>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/55">
                grupo da turma
              </span>
            </div>
            <SimulatedFeed messages={introMessages} />
          </div>
        </GlowCard>
      </div>
    </SlideShell>
  );
}
