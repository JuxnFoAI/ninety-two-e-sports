import { useLayoutEffect, useState } from "react";

import { useEffectiveReducedMotion } from "@/features/accessibility";
import { shouldSkipRevealEntrance } from "@/shared/lib/revealVisibility";

import { useRevealSection } from "./reveal/useRevealSection";
import styles from "./SectionDisplayTitle.module.css";

type SectionDisplayReveal = "clipUp" | "slideLeft";
type SectionDisplaySweep = "left" | "dual";
type SectionDisplaySize = "md" | "lg";

interface SectionDisplayTitleProps {
  id: string;
  label: string;
  /** Defaults to `label` when omitted. */
  ariaLabel?: string;
  /** Entrance motion. Defaults to clip-up. */
  reveal?: SectionDisplayReveal;
  /** Color sweep direction. Defaults to left-to-right. */
  sweep?: SectionDisplaySweep;
  /** Display size. Defaults to medium section title. */
  size?: SectionDisplaySize;
}

/** Orbitron section heading with brand-blue color sweep. */
export const SectionDisplayTitle = ({
  id,
  label,
  ariaLabel = label,
  reveal = "clipUp",
  sweep = "left",
  size = "md",
}: SectionDisplayTitleProps): JSX.Element => {
  const isVisible = useRevealSection();
  const prefersReducedMotion = useEffectiveReducedMotion();
  const [skipEntrance, setSkipEntrance] = useState(false);
  const isDualSweep = sweep === "dual";

  useLayoutEffect(() => {
    if (!isVisible || prefersReducedMotion) {
      setSkipEntrance(false);
      return;
    }

    const heading = document.getElementById(id);
    if (!heading) {
      setSkipEntrance(false);
      return;
    }

    setSkipEntrance(
      shouldSkipRevealEntrance(
        heading.getBoundingClientRect(),
        window.innerHeight,
      ),
    );
  }, [id, isVisible, prefersReducedMotion]);

  const labelMotionClass =
    reveal === "slideLeft" ? styles.labelSlide : styles.labelClipUp;

  const labelAnimatedClass =
    reveal === "slideLeft"
      ? isDualSweep
        ? styles.labelSlideDualAnimated
        : styles.labelSlideAnimated
      : isDualSweep
        ? styles.labelClipUpDualAnimated
        : styles.labelClipUpAnimated;

  return (
    <h2
      id={id}
      className={`${styles.root} ${size === "lg" ? styles.sizeLg : ""}`.trim()}
      aria-label={ariaLabel}
    >
      <span className={styles.mask}>
        <span
          className={`${styles.label} ${
            isDualSweep ? styles.labelDualSweep : ""
          } ${labelMotionClass} ${
            isVisible
              ? prefersReducedMotion || skipEntrance
                ? `${styles.labelVisible} ${
                    isDualSweep ? styles.labelVisibleDual : ""
                  }`
                : labelAnimatedClass
              : ""
          }`.trim()}
          aria-hidden
        >
          {label}
        </span>
      </span>
    </h2>
  );
};
