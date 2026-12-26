import { test } from "bun:test";
import { resolve } from "node:path";

import { assertSeam } from "@bounded-systems/seam-check";

// The claim: production files import zod and three Node built-ins, nothing else.
// Running a command is part of the job (git hash-object, and a claim's own test
// suite), so only reading the environment is forbidden here.
test("@bounded-systems/descriptor-kit upholds its seam claim", () => {
  assertSeam({
    root: resolve(import.meta.dir, ".."),
    prod: ["node:child_process", "node:fs", "node:path", "zod"],
    test: ["@bounded-systems/seam-check"],
    forbidAmbient: [[/\bprocess\.env\b|\bBun\.env\b/, "ambient env / auth"]],
  });
});
