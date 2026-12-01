/** Contrast for opaque computed sRGB colors. Unknown/translucent colors cannot certify compliance. */
export function contrastRatio(foreground: string, background: string): number {
  const luminance = (color: string): number | undefined => {
    const match = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/.exec(color);
    if (!match || (match[4] !== undefined && Number(match[4]) !== 1)) return undefined;
    const channels = match.slice(1, 4).map(Number);
    if (channels.some(channel => !Number.isFinite(channel) || channel < 0 || channel > 255)) return undefined;
    const linear = channels.map(channel => {
      const value = channel / 255;
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
  };
  const front = luminance(foreground);
  const back = luminance(background);
  if (front === undefined || back === undefined) return 0;
  return (Math.max(front, back) + 0.05) / (Math.min(front, back) + 0.05);
}
