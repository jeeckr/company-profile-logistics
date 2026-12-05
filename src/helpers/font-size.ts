export const fontSizeMap = (n: number) => {
  if (n < 1 || n > 200) return undefined;
  const base = 0.05;
  const mobile = `${(base * n).toFixed(3)}rem`;
  const desktop = `${n <= 48 ? (1.3 + (n - 26) * 0.05).toFixed(2) : (base * n).toFixed(2)}rem`;

  return `clamp(${mobile}, ${mobile}, ${desktop})`;
};
