"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  startTransition,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from "react";
import { ArrowLeft, ArrowRight, Expand, Minimize } from "lucide-react";
import { cn } from "@/lib/utils";
import { slides } from "@/lib/presentation";

const SCROLL_NAVIGATION_STORAGE_KEY = "presentation-scroll-navigation";

type SlideShellProps = {
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
  enableWheelNavigation?: boolean;
};

function isInteractiveTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) {
    return false;
  }

  const tag = target.tagName.toLowerCase();

  return (
    target.isContentEditable ||
    ["input", "textarea", "select", "button"].includes(tag) ||
    Boolean(target.closest("[data-scroll-nav='true']"))
  );
}

export function SlideShell({
  children,
  className,
  contentClassName,
  enableWheelNavigation = true,
}: SlideShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isScrollNavigationEnabled, setIsScrollNavigationEnabled] =
    useState(false);
  const lastWheelNavigation = useRef(0);

  const currentIndex = slides.findIndex((slide) => slide.href === pathname);
  const currentSlide = slides[currentIndex] ?? slides[0];
  const previousSlide = currentIndex > 0 ? slides[currentIndex - 1] : undefined;
  const nextSlide =
    currentIndex >= 0 && currentIndex < slides.length - 1
      ? slides[currentIndex + 1]
      : undefined;

  const navigateTo = useEffectEvent((href?: string) => {
    if (!href || href === pathname) {
      return;
    }

    startTransition(() => {
      router.push(href);
    });
  });

  async function toggleFullscreen() {
    if (typeof document === "undefined") {
      return;
    }

    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      return;
    }
  }

  function toggleScrollNavigation() {
    setIsScrollNavigationEnabled((current) => {
      const nextValue = !current;
      window.localStorage.setItem(
        SCROLL_NAVIGATION_STORAGE_KEY,
        JSON.stringify(nextValue),
      );

      return nextValue;
    });
  }

  const handleKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (isInteractiveTarget(event.target)) {
      return;
    }

    if (
      event.key === "ArrowRight" ||
      event.key === "PageDown" ||
      event.key === " "
    ) {
      event.preventDefault();
      navigateTo(nextSlide?.href);
      return;
    }

    if (event.key === "ArrowLeft" || event.key === "PageUp") {
      event.preventDefault();
      navigateTo(previousSlide?.href);
      return;
    }

    if (event.key.toLowerCase() === "f") {
      event.preventDefault();
      void toggleFullscreen();
    }
  });

  const handleWheel = useEffectEvent((event: WheelEvent) => {
    if (
      !enableWheelNavigation ||
      !isScrollNavigationEnabled ||
      isInteractiveTarget(event.target)
    ) {
      return;
    }

    if (Math.abs(event.deltaY) < 50) {
      return;
    }

    const now = Date.now();

    if (now - lastWheelNavigation.current < 900) {
      return;
    }

    lastWheelNavigation.current = now;

    if (event.deltaY > 0) {
      navigateTo(nextSlide?.href);
      return;
    }

    navigateTo(previousSlide?.href);
  });

  useEffect(() => {
    const keyListener = (event: KeyboardEvent) => handleKeyDown(event);

    window.addEventListener("keydown", keyListener);

    return () => {
      window.removeEventListener("keydown", keyListener);
    };
  }, []);

  useEffect(() => {
    const wheelListener = (event: WheelEvent) => handleWheel(event);

    window.addEventListener("wheel", wheelListener, { passive: true });

    return () => {
      window.removeEventListener("wheel", wheelListener);
    };
  }, [enableWheelNavigation, isScrollNavigationEnabled]);

  useEffect(() => {
    const syncFullscreen = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    document.addEventListener("fullscreenchange", syncFullscreen);
    syncFullscreen();

    return () => {
      document.removeEventListener("fullscreenchange", syncFullscreen);
    };
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const storedPreference = window.localStorage.getItem(
        SCROLL_NAVIGATION_STORAGE_KEY,
      );

      if (storedPreference === null) {
        return;
      }

      try {
        setIsScrollNavigationEnabled(JSON.parse(storedPreference) === true);
      } catch {
        setIsScrollNavigationEnabled(false);
      }
    }, 0);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div className={cn("relative min-h-screen overflow-hidden", className)}>
      <div className="pointer-events-none absolute inset-0 presentation-grid opacity-40" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(circle_at_top,rgba(116,231,255,0.18),transparent_58%)]" />
      <div className="pointer-events-none absolute bottom-[-14rem] left-[-8rem] size-[28rem] rounded-full bg-accent/12 blur-[100px]" />
      <div className="pointer-events-none absolute right-[-10rem] top-32 size-[26rem] rounded-full bg-accent-cool/12 blur-[110px]" />
      <div className="pointer-events-none absolute inset-0 scan-lines" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1500px] flex-col px-4 pb-8 pt-4 sm:px-6 sm:pb-10 sm:pt-6 lg:px-10">
        <header className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="glass-panel rounded-full px-5 py-3">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-white/46">
              Apresentação Interativa
            </p>
            <p className="mt-1 text-sm font-medium text-white/78">
              Bullying e Cyberbullying
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <nav className="glass-panel hidden rounded-full px-3 py-2 lg:flex lg:flex-wrap lg:gap-1">
              {slides.map((slide) => {
                const active = slide.href === pathname;

                return (
                  <Link
                    key={slide.href}
                    href={slide.href}
                    className={cn(
                      "rounded-full px-3 py-2 text-xs font-semibold uppercase tracking-[0.24em]",
                      active
                        ? "bg-white text-[#0b1320]"
                        : "text-white/55 hover:bg-white/6 hover:text-white/88",
                    )}
                  >
                    {slide.shortLabel}
                    <span className="ml-2 hidden xl:inline">{slide.label}</span>
                  </Link>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={toggleScrollNavigation}
              className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-3 text-xs font-semibold uppercase tracking-[0.24em] text-white/76"
            >
              Scroll
              <span
                className={cn(
                  "rounded-full px-2 py-1 text-[0.68rem]",
                  isScrollNavigationEnabled
                    ? "bg-emerald-400/18 text-emerald-200"
                    : "bg-white/6 text-white/54",
                )}
              >
                {isScrollNavigationEnabled ? "ativado" : "desativado"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => void toggleFullscreen()}
              className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-3 text-xs font-semibold uppercase tracking-[0.24em] text-white/76"
            >
              {isFullscreen ? (
                <Minimize className="size-4" />
              ) : (
                <Expand className="size-4" />
              )}
              Tela cheia
            </button>
          </div>
        </header>

        <main
          className={cn(
            "flex flex-1 items-center py-8 sm:py-10",
            contentClassName,
          )}
        >
          {children}
        </main>

        <footer className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-white/45">
            {currentSlide.shortLabel} / {slides.length.toString().padStart(2, "0")}
            {"  "}
            {currentSlide.label}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {previousSlide ? (
              <Link href={previousSlide.href} className="secondary-button">
                <ArrowLeft className="size-4" />
                Anterior
              </Link>
            ) : (
              <span className="secondary-button cursor-default opacity-45">
                <ArrowLeft className="size-4" />
                Anterior
              </span>
            )}

            {nextSlide ? (
              <Link href={nextSlide.href} className="primary-button">
                Próximo
                <ArrowRight className="size-4" />
              </Link>
            ) : (
              <Link href="/" className="primary-button">
                Reiniciar
                <ArrowRight className="size-4" />
              </Link>
            )}
          </div>
        </footer>
      </div>

      <div className="fixed right-4 top-1/2 z-20 hidden -translate-y-1/2 gap-3 xl:flex xl:flex-col">
        {slides.map((slide) => {
          const active = slide.href === pathname;

          return (
            <Link
              key={slide.href}
              href={slide.href}
              className={cn(
                "group relative inline-flex size-3 items-center justify-center rounded-full border",
                active
                  ? "border-accent bg-accent shadow-[0_0_20px_rgba(255,93,115,0.35)]"
                  : "border-white/24 bg-white/10 hover:border-white/60",
              )}
            >
              <span className="pointer-events-none absolute right-6 hidden rounded-full bg-[#0a1021]/90 px-3 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white/72 group-hover:block">
                {slide.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
