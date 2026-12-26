export type ClassValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | Record<string, boolean | null | undefined>
  | readonly ClassValue[];

function flattenClassValue(value: ClassValue, tokens: string[]): void {
  if (!value) return;

  if (typeof value === "string" || typeof value === "number") {
    tokens.push(String(value));
    return;
  }

  if (Array.isArray(value)) {
    for (const item of value) {
      flattenClassValue(item, tokens);
    }
    return;
  }

  if (typeof value === "object") {
    for (const [key, enabled] of Object.entries(value)) {
      if (enabled) {
        tokens.push(key);
      }
    }
  }
}

/**
 * Joins conditional class names into a normalized space-delimited string.
 */
export function cn(...inputs: ClassValue[]): string {
  const tokens: string[] = [];
  for (const input of inputs) {
    flattenClassValue(input, tokens);
  }
  return tokens.join(" ");
}
