import { describe, expect, it } from 'vitest';
import { paragraphInputRuns } from './renderer.js';
import type { Paragraph } from './types.js';

describe('the links of a run of text', () => {
  it.each([
    [{ hyperlinkAction: 'ppaction://hlinkshowjump?jump=nextslide' }, { kind: 'internal', ref: 'ppaction://hlinkshowjump?jump=nextslide' }],
    [{ hyperlink: '../slides/slide3.xml', hyperlinkAction: 'ppaction://hlinksldjump' }, { kind: 'internal', ref: '../slides/slide3.xml' }],
    [{ hyperlink: 'https://example.com/' }, { kind: 'external', url: 'https://example.com/' }],
    [{}, undefined],
  ])('%j', (link, want) => {
    const paragraph = { runs: [{ type: 'text', text: 'Avanti', fontSize: 18, color: null, ...link }], eaLnBrk: true } as unknown as Paragraph;
    const { input } = paragraphInputRuns(paragraph, 24, '#000000', 1, false, false, 1, undefined, { themeMajorFont: null, themeMinorFont: null, dpr: 1 });
    expect(input.map((item) => item.type === 'text' && item.style.hyperlink)).toEqual([want]);
  });

  it.each([
    [{ hyperlinkAction: 'ppaction://hlinkshowjump?jump=nextslide' }, true],
    [{ hyperlink: 'https://example.com/' }, true],
    [{ hyperlinkAction: 'ppaction://noaction' }, false],
  ])('looks as a link: %j', (link, want) => {
    const paragraph = { runs: [{ type: 'text', text: 'Avanti', fontSize: 18, color: null, ...link }], eaLnBrk: true } as unknown as Paragraph;
    const { input } = paragraphInputRuns(paragraph, 24, '#000000', 1, false, false, 1, undefined, { themeMajorFont: null, themeMinorFont: null, themeHlinkColor: '0563C1', dpr: 1 });
    const plain = paragraphInputRuns({ runs: [{ type: 'text', text: 'Avanti', fontSize: 18, color: null }], eaLnBrk: true } as unknown as Paragraph, 24, '#000000', 1, false, false, 1, undefined, { themeMajorFont: null, themeMinorFont: null, themeHlinkColor: '0563C1', dpr: 1 }).input;
    const [style, other] = [input[0], plain[0]].map((item) => item?.type === 'text' ? item.style : undefined);
    expect([!!style?.underline, style?.color !== other?.color]).toEqual([want, want]);
  });
});
