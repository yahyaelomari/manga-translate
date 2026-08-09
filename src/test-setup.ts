// Minimal chrome.* stub so components that call SettingsStorage don't blow up under Vitest/jsdom,
// which has no real extension runtime. get() just echoes back whatever defaults it was given.
const chromeStub = {
  storage: {
    sync: {
      get: (keys?: unknown) =>
        Promise.resolve(keys && typeof keys === 'object' && !Array.isArray(keys) ? keys : {}),
      set: () => Promise.resolve(),
    },
  },
} as unknown as typeof chrome;

globalThis.chrome = chromeStub;
