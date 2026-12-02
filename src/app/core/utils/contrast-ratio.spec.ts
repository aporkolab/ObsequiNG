import { contrastRatio } from './contrast-ratio';

describe('contrastRatio', () => {
  it('calculates maximum black and white contrast in either direction', () => {
    expect(contrastRatio('rgb(0, 0, 0)', 'rgb(255, 255, 255)')).toBe(21);
    expect(contrastRatio('rgb(255, 255, 255)', 'rgb(0, 0, 0)')).toBe(21);
  });
  it('does not certify identical colors or gray below the AA threshold', () => {
    expect(contrastRatio('rgb(100, 100, 100)', 'rgb(100, 100, 100)')).toBe(1);
    expect(contrastRatio('rgb(119, 119, 119)', 'rgb(255, 255, 255)')).toBeCloseTo(4.478, 3);
  });
  it('accepts opaque rgba and rejects unresolved, translucent or invalid colors', () => {
    expect(contrastRatio('rgba(0, 0, 0, 1)', 'rgb(255, 255, 255)')).toBe(21);
    for (const color of ['transparent', 'rgba(0, 0, 0, 0.5)', 'rgb(256, 0, 0)', 'invalid']) {
      expect(contrastRatio(color, 'rgb(255, 255, 255)')).toBe(0);
    }
  });
});
