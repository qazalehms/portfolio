/** Keep plus signs visually left of numbers, isolated from surrounding RTL copy. */
export function isolateNumericSuffixes(text: string): string {
  return text.replace(/(?:[0-9۰-۹]+\+|\+[0-9۰-۹]+)/g, (value) => {
    const digits = value.replace("+", "");
    return `\u2066+${digits}\u2069`;
  });
}
