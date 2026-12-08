import assert from "node:assert/strict"
import { test } from "node:test"
import { truncate } from "../src/truncate.js"

test("truncate returns short text unchanged", () => {
  assert.equal(truncate("short", 10), "short")
})

test("truncate never exceeds maxLength", () => {
  const result = truncate("A long sentence", 8)
  assert.equal(result, "A long …")
  assert.equal(result.length, 8)
})
