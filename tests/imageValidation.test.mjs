import test from "node:test";
import assert from "node:assert/strict";
import { MAX_IMAGE_BYTES, validateImageFile } from "../src/lib/imageValidation.js";

test("accepts a supported image MIME type within the size limit", () => {
  assert.deepEqual(validateImageFile({ type: "image/png", size: 1024 }), {
    valid: true,
    error: "",
  });
});

test("accepts an image exactly at the 5 MB limit", () => {
  assert.deepEqual(validateImageFile({ type: "image/jpeg", size: MAX_IMAGE_BYTES }), {
    valid: true,
    error: "",
  });
});

test("rejects non-image MIME types", () => {
  const result = validateImageFile({ type: "application/pdf", size: 1024 });
  assert.equal(result.valid, false);
  assert.equal(result.error, "Choose a supported image file.");
});

test("rejects missing or malformed file metadata", () => {
  assert.equal(validateImageFile(null).valid, false);
  assert.equal(validateImageFile(undefined).valid, false);
  assert.equal(validateImageFile({ type: 4, size: 100 }).valid, false);
});

test("rejects images larger than 5 MB", () => {
  const result = validateImageFile({ type: "image/png", size: MAX_IMAGE_BYTES + 1 });
  assert.equal(result.valid, false);
  assert.equal(result.error, "Image must be 5 MB or smaller.");
});

test("rejects negative and non-finite file sizes", () => {
  assert.equal(validateImageFile({ type: "image/png", size: -1 }).valid, false);
  assert.equal(validateImageFile({ type: "image/png", size: Number.NaN }).valid, false);
  assert.equal(validateImageFile({ type: "image/png", size: Number.POSITIVE_INFINITY }).valid, false);
});
