import { GraduationCap, House, School } from "lucide-react";
import { SlideShell } from "@/components/presentation/slide-shell";
import { GlowCard } from "@/components/ui/glow-card";
import { actionGroups } from "@/lib/presentation";

const icons = {
  aluno: GraduationCap,
  familia: House,
  escola: School,
};

export default function AcaoPage() {
  return (
    <SlideShell>
      <div className="w-full space-y-8">
        <div className="max-w-4xl space-y-5">
          <p className="eyebrow">Ação</p>
          <h1 className="display-title text-[clamp(3.8rem,8vw,6.8rem)] leading-[0.9] text-white">
            O que fazer quando o bullying aparece.
          </h1>
          <p className="max-w-3xl text-lg leading-8 text-white/72 sm:text-xl">
            A resposta precisa ser rápida, clara e coletiva. A vítima não pode
            carregar isso sozinha, e a turma não pode assistir como se fosse
            entretenimento.
          </p>
        </div>

        <div className="grid gap-4 rounded-[2rem] border border-white/10 bg-white/[0.03] p-4 text-sm text-white/64 md:grid-cols-3">
          <div className="rounded-2xl border border-white/8 bg-white/5 px-4 py-4">
            Guardar provas: prints, links, datas e perfis.
          </div>
          <div className="rounded-2xl border border-white/8 bg-white/5 px-4 py-4">
            Não responder no impulso nem espalhar mais o conteúdo.
          </div>
          <div className="rounded-2xl border border-white/8 bg-white/5 px-4 py-4">
            Acionar um adulto, a escola e os canais de denúncia.
          </div>
        </div>

        <div className="grid gap-4 xl:grid-cols-3">
          {actionGroups.map((group) => {
            const Icon = icons[group.id as keyof typeof icons];

            return (
              <GlowCard key={group.id} className="rounded-[2rem] p-6 sm:p-7">
                <div className="space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="rounded-2xl border border-white/12 bg-white/6 p-3 text-accent-cool">
                      <Icon className="size-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/42">
                        {group.kicker}
                      </p>
                      <h2 className="mt-2 text-2xl font-semibold text-white">
                        {group.title}
                      </h2>
                    </div>
                  </div>

                  <div className="grid gap-3">
                    {group.steps.map((step) => (
                      <div
                        key={step}
                        className="rounded-2xl border border-white/8 bg-white/[0.04] px-4 py-4 text-sm leading-7 text-white/66"
                      >
                        {step}
                      </div>
                    ))}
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
