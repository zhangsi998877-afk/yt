import { describe, expect, test } from "vitest";

import viteConfig from "../../vite.config.js";

describe("vite config", () => {
  test("limits dependency scanning to the single-page app entrypoint", () => {
    expect(viteConfig.optimizeDeps?.entries).toEqual(["index.html"]);
    expect(viteConfig.build?.rollupOptions?.input).toBeUndefined();
  });

  test("ignores mirrored crawl artifacts during file watching", () => {
    expect(viteConfig.server?.watch?.ignored).toContain("**/site_mirror/**");
  });
});
