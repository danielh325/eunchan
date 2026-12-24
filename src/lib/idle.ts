/** Run after the page has settled. Safari has no requestIdleCallback. */
export function whenIdle(run: () => void, timeout = 2000) {
  if (typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback(run, { timeout });
    return () => window.cancelIdleCallback(id);
  }
  const id = window.setTimeout(run, Math.min(timeout, 600));
  return () => window.clearTimeout(id);
}
