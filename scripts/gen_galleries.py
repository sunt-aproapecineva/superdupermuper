#!/usr/bin/env python3
"""Generate src/data/galleries.json from whatever images exist in public/works/<slug>/.
Natural sort so 1,2,...,10 and s01,s02,... and Figma batch exports all order correctly.
Re-run this anytime images are added (harvest or manual export)."""
import os, json, re

HERE = os.path.dirname(os.path.abspath(__file__))
BASE = os.path.join(HERE, '..', 'public', 'works')
DEST = os.path.join(HERE, '..', 'src', 'data', 'galleries.json')
EXTS = ('.png', '.jpg', '.jpeg', '.webp', '.avif')


def natkey(s):
    return [int(t) if t.isdigit() else t.lower() for t in re.split(r'(\d+)', s)]


def main():
    out = {}
    if os.path.isdir(BASE):
        for d in sorted(os.listdir(BASE)):
            p = os.path.join(BASE, d)
            if not os.path.isdir(p):
                continue
            imgs = sorted(
                [f for f in os.listdir(p) if f.lower().endswith(EXTS)],
                key=natkey,
            )
            if imgs:
                out[d] = ['/works/%s/%s' % (d, f) for f in imgs]
    with open(DEST, 'w') as fh:
        fh.write(json.dumps(out, indent=2, ensure_ascii=False))
    total = sum(len(v) for v in out.values())
    print('wrote %d images across %d slugs' % (total, len(out)))
    for k, v in out.items():
        print('  %-24s %d' % (k, len(v)))


if __name__ == '__main__':
    main()
