import assert from "node:assert/strict";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { isFileLoadingAllowed, resolveConfig } from "vite";

test("the frontend serves client assets and keeps API state outside its file roots", async () => {
  const project = fileURLToPath(new URL("../", import.meta.url));
  const config = await resolveConfig({ configFile: join(project, "vite.config.js") }, "serve");
  assert.equal(config.root, join(project, "client"));
  assert.ok(isFileLoadingAllowed(config, join(config.root, "index.html")));
  assert.equal(isFileLoadingAllowed(config, join(project, ".data", "fixture.txt")), false);
  assert.equal(isFileLoadingAllowed(config, join(project, "api.js")), false);
});
