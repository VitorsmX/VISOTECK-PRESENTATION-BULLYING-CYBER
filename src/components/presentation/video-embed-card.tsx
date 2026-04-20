import Link from "next/link";
import { ExternalLink, PlayCircle } from "lucide-react";
import { GlowCard } from "@/components/ui/glow-card";

type VideoEmbedCardProps = {
  title: string;
  description: string;
  embedUrl: string;
  videoUrl: string;
};

export function VideoEmbedCard({
  title,
  description,
  embedUrl,
  videoUrl,
}: VideoEmbedCardProps) {
  return (
    <GlowCard className="rounded-[2rem] p-5 sm:p-6">
      <div className="space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl space-y-3">
            <p className="eyebrow">Vídeo</p>
            <h2 className="text-3xl font-semibold text-white">{title}</h2>
            <p className="text-base leading-7 text-white/68">{description}</p>
          </div>

          <Link
            href={videoUrl}
            target="_blank"
            rel="noreferrer"
            className="secondary-button"
          >
            <ExternalLink className="size-4" />
            Abrir no YouTube
          </Link>
        </div>

        <div
          data-scroll-nav="true"
          className="overflow-hidden rounded-[1.6rem] border border-white/8 bg-black/40"
        >
          <div className="flex items-center gap-2 border-b border-white/8 px-4 py-3 text-sm text-white/58">
            <PlayCircle className="size-4 text-accent-cool" />
            “Escolha Ser Gentil” | Extraordinário
          </div>
          <div className="aspect-video">
            <iframe
              className="h-full w-full"
              src={embedUrl}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </GlowCard>
  );
}
