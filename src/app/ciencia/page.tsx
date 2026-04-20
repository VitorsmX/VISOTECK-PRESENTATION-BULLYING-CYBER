import { Brain, HeartPulse, MoonStar, School2 } from "lucide-react";
import { BrainImpactVisual } from "@/components/presentation/brain-impact-visual";
import { SlideShell } from "@/components/presentation/slide-shell";
import { GlowCard } from "@/components/ui/glow-card";

const highlights = [
  {
    icon: Brain,
    title: "Alerta constante",
    description:
      "A mente entra em vigilância. O corpo espera o próximo ataque, mesmo quando não há notificação nova.",
  },
  {
    icon: MoonStar,
    title: "Sono e cansaço",
    description:
      "O medo de olhar o celular ou de ser exposto novamente afeta descanso, energia e humor.",
  },
  {
    icon: School2,
    title: "Aprendizagem cai",
    description:
      "Concentração, memória e participação na escola pioram quando a pessoa vive sob estresse social.",
  },
];

export default function CienciaPage() {
  return (
    <SlideShell>
      <div className="w-full space-y-10">
        <div className="grid gap-10 xl:grid-cols-[0.82fr_1.18fr] xl:items-center">
          <div className="space-y-6">
            <p className="eyebrow">Ciência</p>
            <h1 className="display-title text-[clamp(3.8rem,8vw,6.8rem)] leading-[0.9] text-white">
              O cérebro sente a rejeição como dor real.
            </h1>
            <p className="max-w-xl text-lg leading-8 text-white/72 sm:text-xl">
              O cyberbullying não é só tristeza passageira. Pode ativar estresse,
              vigilância constante e queda no rendimento, especialmente na
              adolescência, quando a identidade ainda está em formação.
            </p>

            <div className="glass-panel inline-flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-white/68">
              <HeartPulse className="size-4 text-accent" />
              Quanto mais público, repetido e imprevisível, maior a sensação de
              ameaça.
            </div>
          </div>

          <BrainImpactVisual />
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {highlights.map((item) => {
            const Icon = item.icon;

            return (
              <GlowCard key={item.title} className="rounded-[1.8rem] p-6">
                <div className="space-y-4">
                  <div className="inline-flex rounded-2xl border border-white/10 bg-white/6 p-3 text-accent-cool">
                    <Icon className="size-5" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-semibold text-white">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-base leading-7 text-white/68">
                      {item.description}
                    </p>
                  </div>
                </div>
              </GlowCard>
            );
          })}
        </div>
      </div>
    </SlideShell>
  );
}
