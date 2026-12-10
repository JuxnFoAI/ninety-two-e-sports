import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";

import { useEffectiveReducedMotion } from "@/features/accessibility";
import { getRevealDelayMs } from "@/shared/lib/revealAnimation";
import { shouldSkipRevealEntrance } from "@/shared/lib/revealVisibility";

import type { Sponsor } from "../../types/sponsor";
import { useRevealSection } from "../reveal/useRevealSection";
import { SponsorCard } from "./SponsorCard";
import styles from "./SponsorGrid.module.css";

interface SponsorGridProps {
  revealStartIndex: number;
  sponsors: readonly Sponsor[];
  /** Extra wait before the first card rises (e.g. after the section title). */
  baseDelayMs?: number;
}

export const SponsorGrid = ({
  revealStartIndex,
  sponsors,
  baseDelayMs = 0,
}: SponsorGridProps): JSX.Element => {
  const isVisible = useRevealSection();
  const prefersReducedMotion = useEffectiveReducedMotion();
  const gridRef = useRef<HTMLUListElement>(null);
  const [skipEntrance, setSkipEntrance] = useState(false);

  useLayoutEffect(() => {
    if (!isVisible || prefersReducedMotion) {
      setSkipEntrance(false);
      return;
    }

    const section = gridRef.current?.closest("section");
    if (!section) {
      setSkipEntrance(false);
      return;
    }

    setSkipEntrance(
      shouldSkipRevealEntrance(
        section.getBoundingClientRect(),
        window.innerHeight,
      ),
    );
  }, [isVisible, prefersReducedMotion]);

  const showStatic = prefersReducedMotion || skipEntrance;

  return (
    <ul
      ref={gridRef}
      className={styles.grid}
      role="list"
      aria-label="Marcas patrocinadoras"
    >
      {sponsors.map((sponsor, sponsorIndex) => {
        const delayMs =
          showStatic || !isVisible
            ? 0
            : baseDelayMs + getRevealDelayMs(revealStartIndex + sponsorIndex);

        return (
          <li key={sponsor.id} className={styles.item}>
            <div
              className={`${styles.rise} ${
                isVisible
                  ? showStatic
                    ? styles.riseVisible
                    : styles.riseAnimated
                  : ""
              }`}
              style={
                isVisible && !showStatic
                  ? ({ animationDelay: `${delayMs}ms` } as CSSProperties)
                  : undefined
              }
            >
              <SponsorCard sponsor={sponsor} />
            </div>
          </li>
        );
      })}
    </ul>
  );
};
