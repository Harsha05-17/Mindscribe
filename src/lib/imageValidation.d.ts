export const MAX_IMAGE_BYTES: number;

export type ImageValidationResult =
  | { valid: true; error: "" }
  | { valid: false; error: string };

export function validateImageFile(
  file: { type: string; size: number } | null | undefined,
): ImageValidationResult;
