/**
 * Validate a user-selected image before creating a local preview.
 * This is client-side usability validation, not a security boundary.
 */
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

export function validateImageFile(file) {
  if (!file || typeof file.type !== "string" || !file.type.startsWith("image/")) {
    return { valid: false, error: "Choose a supported image file." };
  }

  if (!Number.isFinite(file.size) || file.size < 0 || file.size > MAX_IMAGE_BYTES) {
    return { valid: false, error: "Image must be 5 MB or smaller." };
  }

  return { valid: true, error: "" };
}
