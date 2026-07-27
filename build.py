#!/usr/bin/env python3
"""Build the Full Body 5x tracker. Usage: python3 build.py 3.0.0"""
import json, sys, datetime

version = sys.argv[1]
date = datetime.date.today().isoformat()
prog = json.load(open('program.json'))
tpl = open('app_template.html').read()
out = (tpl.replace('__PROGRAM_JSON__', json.dumps(prog, separators=(',', ':')))
          .replace('__VERSION__', version)
          .replace('__BUILDDATE__', date))
versioned = f'fullbody5x-tracker-v{version}.html'
open(versioned, 'w').write(out)
open('index.html', 'w').write(out)          # deploy copy for GitHub Pages
open('fullbody5x-tracker.html', 'w').write(out)  # stable name for tests
print(f'{versioned} + index.html written, {len(out)} bytes')
