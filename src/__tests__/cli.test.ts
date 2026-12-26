import { expect, test } from "bun:test";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const CLI = join(import.meta.dir, "..", "cli.ts");

function run(args: string[], cwd: string) {
  const r = Bun.spawnSync(["bun", CLI, ...args], { cwd, stdout: "pipe", stderr: "pipe" });
  return { code: r.exitCode, out: r.stdout.toString(), err: r.stderr.toString() };
}

test("cli: a flag in the repoDir place is not read as the repo dir (`check --run-suite` means .)", () => {
  const dir = mkdtempSync(join(tmpdir(), "descriptor-cli-"));
  const r = run(["check", "--run-suite"], dir);
  expect(r.err).toContain("no trellis.json in .");
  expect(r.err).not.toContain("in --run-suite");
});

test("cli: `aggregate --check` without --into exits 2 with a usage message", () => {
  const dir = mkdtempSync(join(tmpdir(), "descriptor-cli-"));
  const r = run(["aggregate", dir, "--check"], dir);
  expect(r.code).toBe(2);
  expect(r.err).toContain("--check needs --into");
});
