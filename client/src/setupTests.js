import '@testing-library/jest-dom';

// jsdom does not implement IntersectionObserver or ResizeObserver.
// Framer-motion's viewport feature and the Navbar's scroll observer both need them.
// We provide minimal no-op stubs so renders don't throw.

class IntersectionObserverStub {
  constructor() {}
  observe() {}
  unobserve() {}
  disconnect() {}
}

class ResizeObserverStub {
  constructor() {}
  observe() {}
  unobserve() {}
  disconnect() {}
}

if (typeof globalThis.IntersectionObserver === 'undefined') {
  globalThis.IntersectionObserver = IntersectionObserverStub;
}
if (typeof globalThis.ResizeObserver === 'undefined') {
  globalThis.ResizeObserver = ResizeObserverStub;
}
