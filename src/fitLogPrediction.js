import { linearCalculator } from './linearCalculator.js';

export function fitLogPrediction(x: number, m: number, b: number): number {
  const logValue = linearCalculator(x, m, b);
  const rawValue = Math.exp(logValue);
  const roundedValue = Math.round(rawValue);
  return roundedValue;
}