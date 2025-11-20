export const palette = {
  buttercup: "#FFD75E",
  gelatin: "#FF8A3C",
  babypink: "#FFB7D5",
  midnight: "#0A0B1A",
};

export function ringPositions(count: number, radius: number): [number, number, number][] {
  return Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    const y = Math.sin(angle * 2) * 0.3 + 0.2;
    return [x, y, z];
  });
}
