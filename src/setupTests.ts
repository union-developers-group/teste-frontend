import '@testing-library/jest-dom';

if (typeof globalThis.TextEncoder === 'undefined') {
  const { TextEncoder, TextDecoder } = require('util');
  globalThis.TextEncoder = TextEncoder;
  globalThis.TextDecoder = TextDecoder;
}

if (typeof globalThis.fetch === 'undefined') {
  globalThis.fetch = async () => ({
    json: async () => [],
    ok: true,
  } as Response);
}
