import "@testing-library/jest-dom";

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  }),
});

class QuietObserver { observe() {} unobserve() {} disconnect() {} }
Object.assign(globalThis, { IntersectionObserver: QuietObserver, ResizeObserver: QuietObserver });
