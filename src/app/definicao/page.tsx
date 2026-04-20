import {
  CircleAlert,
  MonitorSmartphone,
  Repeat,
  UsersRound,
} from "lucide-react";
import { SlideShell } from "@/components/presentation/slide-shell";
import { VideoEmbedCard } from "@/components/presentation/video-embed-card";
import { GlowCard } from "@/components/ui/glow-card";
import { definitionCards } from "@/lib/presentation";

const icons = {
  bullying: UsersRound,
  cyberbullying: MonitorSmartphone,
  sinais: CircleAlert,
  repeticao: Repeat,
};

export default function DefinicaoPage() {
  return (
    <SlideShell>
      <div className="w-full space-y-8">
        <div className="max-w-4xl space-y-5">
          <p className="eyebrow">Definição</p>
          <h1 className="display-title text-[clamp(3.8rem,8vw,6.8rem)] leading-[0.9] text-white">
            Nem toda provocação é bullying. Mas toda agressão repetida merece
            ser levada a sério.
          </h1>
          <p className="max-w-3xl text-lg leading-8 text-white/72 sm:text-xl">
            Para reconhecer o problema, a gente precisa olhar para o padrão:
            repetição, humilhação, desequilíbrio de poder e impacto emocional.
          </p>
        </div>

        <div className="grid gap-4 rounded-[2rem] border border-white/10 bg-white/[0.03] p-4 text-sm text-white/62 md:grid-cols-3">
          <div className="rounded-2xl border border-white/8 bg-white/5 px-4 py-4">
            1. Há intenção de ferir, excluir ou humilhar.
          </div>
          <div className="rounded-2xl border border-white/8 bg-white/5 px-4 py-4">
            2. A ação se repete ou continua circulando.
          </div>
          <div className="rounded-2xl border border-white/8 bg-white/5 px-4 py-4">
            3. A vítima sente medo, vergonha ou impotência.
          </div>
        </div>

        <div className="grid gap-4 xl:grid-cols-2">
          {definitionCards.map((card) => {
            const Icon = icons[card.id as keyof typeof icons];

            return (
              <GlowCard key={card.id} className="rounded-[2rem] p-6 sm:p-7">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl border border-white/12 bg-white/6 p-3 text-accent-cool">
                    <Icon className="size-5" />
                  </div>
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/42">
                        {card.kicker}
                      </p>
                      <h2 className="mt-2 text-2xl font-semibold text-white">
                        {card.title}
                      </h2>
                    </div>
                    <p className="text-base leading-7 text-white/72">
                      {card.description}
                    </p>
                    <div className="grid gap-2 text-sm text-white/64">
                      {card.points.map((point) => (
                        <div
                          key={point}
                          className="rounded-2xl border border-white/8 bg-white/[0.04] px-4 py-3"
                        >
                          {point}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </GlowCard>
            );
          })}
        </div>

        <VideoEmbedCard
          title="ESCOLHA SER GENTIL | (REFLEXÃO) EXTRAORDINÁRIO"
          description="No roteiro da palestra, este é o momento de exibir um trecho que mostra como o bullying muitas vezes começa com exclusão, olhares e pequenos gestos antes de virar agressão aberta."
          embedUrl="https://www.youtube.com/embed/kfva4U0xKBs?si=c6gcvbZfWfoZZO0s"
          videoUrl="https://www.youtube.com/watch?v=kfva4U0xKBs"
        />
      </div>
    </SlideShell>
  );
}
