import { useSafeAreaInsets } from "@/shared/hooks/useSafeAreaInsets";

import styles from "./MobileBottomBlur.module.css";

/** Frosted band over the home indicator / gesture bar (phones with a bottom inset). */
export const MobileBottomBlur = (): JSX.Element | null => {
  const { bottom, hasInsets } = useSafeAreaInsets();

  if (!hasInsets || bottom <= 0) {
    return null;
  }

  return (
    <div
      className={styles.bar}
      style={{ height: bottom }}
      aria-hidden="true"
    />
  );
};
