import { Quote, ShieldAlert } from "lucide-react";
import { SlideShell } from "@/components/presentation/slide-shell";
import { StoryBeats } from "@/components/presentation/story-beats";
import { GlowCard } from "@/components/ui/glow-card";
import { storyBeats } from "@/lib/presentation";

export default function HistoriaPage() {
  return (
    <SlideShell>
      <div className="grid w-full gap-8 xl:grid-cols-[0.86fr_1.14fr] xl:items-start">
        <div className="space-y-6">
          <p className="eyebrow">História</p>
          <h1 className="display-title text-[clamp(3.8rem,8vw,7rem)] leading-[0.9] text-white">
            Às vezes começa com um riso. Depois vira silêncio.
          </h1>
          <p className="max-w-xl text-lg leading-8 text-white/72 sm:text-xl">
            Um aluno vira meme dentro da própria escola. No começo parece leve,
            depois vira identidade. Lucas tem 15 anos, um vídeo reenviado,
            alguns comentários e um grupo inteiro decide que ele virou alvo.
            Ninguém chamou de violência. Chamaram de brincadeira.
          </p>

          <GlowCard className="rounded-[1.8rem] p-6">
            <div className="flex items-start gap-4">
              <div className="rounded-2xl bg-white/8 p-3 text-accent-cool">
                <Quote className="size-5" />
              </div>
              <div className="space-y-3">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-white/42">
                  O que mudou
                </p>
                <p className="text-lg leading-8 text-white/84">
                  Ele continua indo para a escola. Mas agora chega mais cedo para
                  não cruzar com o corredor cheio e demora mais para responder
                  qualquer notificação.
                </p>
              </div>
            </div>
          </GlowCard>

          <div className="glass-panel flex max-w-lg items-center gap-3 rounded-2xl px-4 py-3 text-sm text-white/70">
            <ShieldAlert className="size-4 shrink-0 text-accent" />
            O cyberbullying não termina quando a aula acaba. A tela vai junto.
          </div>
        </div>

        <StoryBeats beats={storyBeats} />
      </div>
    </SlideShell>
  );
}
