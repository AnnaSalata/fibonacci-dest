export function linearCalculator(x: number, m: number, b: number): number {
  // Optional type validation (commented out)
  // if (typeof x !== 'number' || typeof m !== 'number' || typeof b !== 'number') {
  //   throw new TypeError('All arguments must be numbers');
  // }
  return m * x + b;
}