import { useEffectiveReducedMotion } from "@/features/accessibility";
import { useSafeAreaInsets } from "@/shared/hooks/useSafeAreaInsets";

import styles from "./SafeAreaEdgeBlur.module.css";

/** Blurred safe-area bands so the wallpaper shows through notch / gesture zones. */
export const SafeAreaEdgeBlur = (): JSX.Element | null => {
  const { top, right, left, hasInsets } = useSafeAreaInsets();
  const prefersReducedMotion = useEffectiveReducedMotion();

  if (!hasInsets) {
    return null;
  }

  const blurClass = prefersReducedMotion ? undefined : styles.edge;

  const edgeClasses = (variant: string): string =>
    [styles.edge, variant, blurClass].filter(Boolean).join(" ");

  return (
    <div aria-hidden>
      {top > 0 ? (
        <div
          className={edgeClasses(styles.edgeTop)}
          style={{ height: top }}
        />
      ) : null}
      {left > 0 ? (
        <div
          className={edgeClasses(styles.edgeLeft)}
          style={{ width: left }}
        />
      ) : null}
      {right > 0 ? (
        <div
          className={edgeClasses(styles.edgeRight)}
          style={{ width: right }}
        />
      ) : null}
    </div>
  );
};