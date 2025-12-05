export function clampPasswordLength(value, min = 1, max = 50) {
  if (isNaN(value)) return min;
  if (value < min) return min;
  if (value > max) return max;
  return value;
}
