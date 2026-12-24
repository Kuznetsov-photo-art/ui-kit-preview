// This file is overwritten at container startup by infra/docker/spa/entrypoint.sh.
// Committed copy is a no-op so `npm run dev` works without the entrypoint —
// client code falls back to process.env.NEXT_PUBLIC_* (Next inlines them in dev).
window.__RUNTIME_CONFIG__ = {};
