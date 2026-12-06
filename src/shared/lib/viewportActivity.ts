const subscribers = new Set<() => void>();

let listening = false;
let frame = 0;

const notify = (): void => {
  if (frame !== 0) {
    return;
  }

  frame = window.requestAnimationFrame(() => {
    frame = 0;
    for (const subscriber of subscribers) {
      subscriber();
    }
  });
};

const start = (): void => {
  if (listening) {
    return;
  }

  listening = true;
  window.addEventListener("scroll", notify, { passive: true });
  window.addEventListener("resize", notify);
  window.visualViewport?.addEventListener("resize", notify);
  window.visualViewport?.addEventListener("scroll", notify);
};

const stop = (): void => {
  if (!listening || subscribers.size > 0) {
    return;
  }

  listening = false;
  if (frame !== 0) {
    window.cancelAnimationFrame(frame);
    frame = 0;
  }
  window.removeEventListener("scroll", notify);
  window.removeEventListener("resize", notify);
  window.visualViewport?.removeEventListener("resize", notify);
  window.visualViewport?.removeEventListener("scroll", notify);
};

/** One debounced scroll/resize listener for every reveal observer still waiting. */
export const subscribeViewportActivity = (
  subscriber: () => void,
): (() => void) => {
  subscribers.add(subscriber);
  start();

  return () => {
    subscribers.delete(subscriber);
    stop();
  };
};
