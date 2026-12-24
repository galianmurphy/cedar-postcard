// Entry for make.fun "Kitchen Perfumery: The Inspired-by Santal 33
// Formula". A concise DIY fragrance formula in grams across top,
// heart and base notes, with dilution, maceration and a patch-test
// safety note, written to /output/entry.txt.
// Locally: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const recipe = [
  'Cedar Postcard — a Santal-33-inspired kitchen formula (20 g concentrate)',
  'Top: cardamom oil 0.8 g, violet leaf absolute (10% dilution) 0.6 g.',
  'Heart: iris butter (15% irones) 2.4 g, papyrus oil 1.2 g, ambroxan 3.0 g.',
  'Base: Australian sandalwood oil 6.0 g, Atlas cedarwood 3.6 g,',
  'leather accord (birch tar 1% dilution) 0.4 g, musk ambrette substitute 2.0 g.',
  'Mix bases first, then heart, then top, in a dark glass bottle;',
  'rest 48 hours, then dilute 20 g concentrate into 80 g perfumer\'s',
  'alcohol (20% parfum). Macerate 3-4 weeks in a cool dark cupboard,',
  'shaking gently every few days; the sandalwood softens last.',
  'Safety: patch-test a drop on the inner elbow and wait 24 hours;',
  'do not use on broken skin, keep from eyes and children, and',
  'stop if irritation appears. Inspired by, not affiliated with, Le Labo.',
].join('\n');

const chars = [...recipe].length;
if (chars > 1000) throw new Error(`recipe too long: ${chars}`);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), recipe + '\n', 'utf8');
console.log(`wrote ${chars} chars`);
