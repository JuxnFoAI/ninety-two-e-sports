import { useEffect, useState } from "react";

export type SafeAreaInsets = {
  top: number;
  right: number;
  bottom: number;
  left: number;
  /** True when any inset is non-zero (notch, island, gesture bar, etc.). */
  hasInsets: boolean;
};

const EMPTY_INSETS: SafeAreaInsets = {
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
  hasInsets: false,
};

const readSafeAreaInsets = (): SafeAreaInsets => {
  if (typeof document === "undefined") {
    return EMPTY_INSETS;
  }

  const probe = document.createElement("div");
  probe.style.cssText =
    "position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)";
  document.documentElement.appendChild(probe);

  const style = getComputedStyle(probe);
  const top = Number.parseFloat(style.paddingTop) || 0;
  const right = Number.parseFloat(style.paddingRight) || 0;
  const bottom = Number.parseFloat(style.paddingBottom) || 0;
  const left = Number.parseFloat(style.paddingLeft) || 0;

  document.documentElement.removeChild(probe);

  const hasInsets = top > 0 || right > 0 || bottom > 0 || left > 0;

  return { top, right, bottom, left, hasInsets };
};

/** Live safe-area insets from the browser; zero on desktops and classic phones. */
export const useSafeAreaInsets = (): SafeAreaInsets => {
  const [insets, setInsets] = useState<SafeAreaInsets>(() =>
    readSafeAreaInsets(),
  );

  useEffect(() => {
    const sync = (): void => {
      setInsets(readSafeAreaInsets());
    };

    sync();

    const viewport = window.visualViewport;
    window.addEventListener("resize", sync);
    window.addEventListener("orientationchange", sync);
    viewport?.addEventListener("resize", sync);

    return () => {
      window.removeEventListener("resize", sync);
      window.removeEventListener("orientationchange", sync);
      viewport?.removeEventListener("resize", sync);
    };
  }, []);

  return insets;
};
