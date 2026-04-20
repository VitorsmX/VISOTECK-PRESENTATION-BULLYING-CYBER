import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { SlideShell } from "@/components/presentation/slide-shell";
import { TypewriterText } from "@/components/presentation/typewriter-text";

export default function FinalPage() {
  return (
    <SlideShell>
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-center gap-8 py-12 text-center">
        <p className="eyebrow justify-center">Mensagem Final</p>
        <h1 className="display-title text-[clamp(4.2rem,11vw,9rem)] leading-[0.86] text-white">
          <TypewriterText text="Toda mensagem deixa uma marca. Escolha ser proteção." />
        </h1>
        <p className="max-w-3xl text-xl leading-9 text-white/70">
          Lembre de alguém que você machucou. Você ainda pode mudar isso.
          Escutar, intervir, guardar provas e pedir ajuda é como o fim do
          bullying começa: quando alguém decide não rir, não compartilhar e não
          ficar calado.
        </p>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/acao" className="secondary-button">
            <ArrowLeft className="size-4" />
            Voltar para o plano de ação
          </Link>
          <Link href="/" className="primary-button">
            <RotateCcw className="size-4" />
            Reiniciar apresentação
          </Link>
        </div>
      </div>
    </SlideShell>
  );
}
