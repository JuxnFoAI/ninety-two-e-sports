import type { CSSProperties, ReactNode } from "react";

import {
  A11Y_COLOR_FILTER_LAYER_CLASS,
  SkipToMainLink,
  useEffectiveReducedMotion,
} from "@/features/accessibility";

import { BackgroundVideo } from "./BackgroundVideo";
import { Navbar } from "./navbar";
import { SafeAreaEdgeBlur } from "./SafeAreaEdgeBlur";

type SiteShellProps = {
  children: ReactNode;
  /** Fixed layers between the background media and page chrome (e.g. scroll veils). */
  behindContent?: ReactNode;
  /** Home-only: skip shell fade-in and defer navbar until the title sequence ends. */
  sequencedHomeEntrance?: boolean;
  navbarEntranceDelayMs?: number;
  navbarInteractive?: boolean;
  footerEntranceDelayMs?: number;
  /** Merge main + footer into one night surface (e.g. `/fotos`). */
  connectFooterToContent?: boolean;
  /** Opaque black night + footer so background media does not show through. */
  opaqueNight?: boolean;
};

export const SiteShell = ({
  children,
  behindContent,
  sequencedHomeEntrance = false,
  navbarEntranceDelayMs = 120,
  navbarInteractive = true,
  footerEntranceDelayMs,
  connectFooterToContent = false,
  opaqueNight = false,
}: SiteShellProps): JSX.Element => {
  const prefersReducedMotion = useEffectiveReducedMotion();

  const shellEntranceClass =
    prefersReducedMotion || sequencedHomeEntrance
      ? ""
      : "motion-safe:animate-[fadeIn_1s_ease_both] motion-safe:[animation-delay:60ms]";

  const sequenceFooterEntrance =
    sequencedHomeEntrance &&
    !prefersReducedMotion &&
    footerEntranceDelayMs != null;
  const footerEntranceClass = sequenceFooterEntrance
    ? "motion-safe:animate-[fadeIn_0.7s_ease_both] opacity-0"
    : "";
  const footerEntranceStyle: CSSProperties | undefined = sequenceFooterEntrance
    ? { animationDelay: `${footerEntranceDelayMs}ms` }
    : undefined;

  return (
    <div className="relative min-h-dvh text-white">
      <SkipToMainLink />
      <BackgroundVideo />
      <SafeAreaEdgeBlur />
      {behindContent}

      {/*
        Navbar stays outside overflow-x-clip so backdrop-filter can sample
        page content scrolling underneath the floating pill. Color-blind
        filters live on the island itself — wrapping this fixed header in a
        zero-height filter layer traps its z-index and steals clicks.
      */}
      <Navbar
        entranceDelayMs={
          prefersReducedMotion && sequencedHomeEntrance
            ? 0
            : navbarEntranceDelayMs
        }
        interactive={navbarInteractive}
        blendWithScrollNight={behindContent != null}
      />

      {/*
        Keep `filter` and `overflow-x-clip` on different nodes. Combined on
        the same box, SVG color filters break hit-testing on transformed
        descendants (galleries, CTAs, cards).
      */}
      <div className={`${A11Y_COLOR_FILTER_LAYER_CLASS} relative z-10`}>
        <div
          className={`flex min-h-dvh flex-col overflow-x-clip ${shellEntranceClass}`.trim()}
        >
          <main
            id="contenido-principal"
            className={`flex-1 ${connectFooterToContent ? "flex flex-col" : ""}`.trim()}
            tabIndex={-1}
          >
            {children}
          </main>

          <footer
            role="contentinfo"
            className={`${
              opaqueNight ? "bg-black" : "bg-black/90 max-lg:bg-transparent"
            } px-[clamp(1rem,4vw,4rem)] py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:py-7 ${
              connectFooterToContent ? "relative z-[1]" : ""
            } ${footerEntranceClass}`.trim()}
            style={footerEntranceStyle}
          >
            <p className="m-0 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-white/40 max-lg:text-white/55 max-lg:[text-shadow:0_1px_14px_rgb(0_0_0/0.9)]">
              © {new Date().getFullYear()} Ninety Two E-Sports
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
};
