import { expect, test } from "bun:test";
import { isEvidenceBacked, isFullyBacked, isValuePropBacked, renderStatus, renderValueProps, type ValueProp } from "../value-props.ts";

// A value prop whose forcing list is empty checks nothing, so it must never read as backed.
const empty: ValueProp = { claim: "E", whyNot: "", forcing: [] };

test("a value prop with NO forcing functions is never backed (nothing checked)", () => {
  expect(isValuePropBacked(empty)).toBe(false);
  expect(isFullyBacked(empty)).toBe(false);
  expect(isEvidenceBacked(empty)).toBe(false);
});

test("an empty value prop renders as a learning goal, not BACKED or fully backed", () => {
  expect(renderStatus([empty], "example")).toContain("0 of 1 value props fully backed");
  expect(renderStatus([empty], "example")).toContain("_(none backed yet)_");
  expect(renderValueProps([empty], "example")).toContain("## E  — LEARNING GOAL");
});
