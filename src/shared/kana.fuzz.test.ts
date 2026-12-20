import { expect, it } from 'vitest';
import { toHalfWidthKana } from './kana';

it('converts mixed kana without changing surrounding text', () => {
  const pairs = [
    ['ア', 'ｱ'], ['ガ', 'ｶﾞ'], ['パ', 'ﾊﾟ'], ['ヴ', 'ｳﾞ'], ['ー', 'ｰ'],
    ...Array.from('銀行🏦 あｶﾞＡ1\0', ch => [ch, ch]),
  ];
  let seed = 2026;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  }

  for (let i = 0; i < 256; i++) {
    const sample = Array.from({ length: Math.floor(random() * 64) },
      () => pairs[Math.floor(random() * pairs.length)]!);
    const input = sample.map(pair => pair[0]).join('');
    const expected = sample.map(pair => pair[1]).join('');
    const output = toHalfWidthKana(input);
    expect(output, JSON.stringify(input)).toBe(expected);
    expect(toHalfWidthKana(output)).toBe(output);
  }
});
