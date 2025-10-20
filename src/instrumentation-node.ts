import { createRequire } from "node:module";

declare global {
  var __DD_TRACER_INITED__: boolean | undefined;
}

export async function registerNode() {
  if (globalThis.__DD_TRACER_INITED__) return;

  const require = createRequire(import.meta.url);
  const tracer = require("dd-trace") as typeof import("dd-trace");

  tracer.init({
    logInjection: true,
    service: "dd-trace-test-nextjs",
    env: process.env.APP_ENV,
    version: "1.0.0",
  });

  tracer.use("next");

  globalThis.__DD_TRACER_INITED__ = true;
}
