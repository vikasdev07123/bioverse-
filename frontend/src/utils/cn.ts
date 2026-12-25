/**
 * Joins truthy class names into a single string.
 * Keeps component JSX tidy without adding an extra dependency.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
