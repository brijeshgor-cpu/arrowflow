#!/usr/bin/env python3
"""Build worker/dist/worker.js: src.js with the level generator from ../index.html pasted in."""
import pathlib, re
here = pathlib.Path(__file__).parent
page = (here.parent / 'index.html').read_text()
gen = re.search(r'/\* GEN:START.*?\*/(.*?)/\* GEN:END \*/', page, re.S).group(1)
nick = (here / 'nickname.js').read_text().replace("if (typeof module !== 'undefined') module.exports = { nameOk };", '')
out = (here / 'src.js').read_text().replace('/*GEN*/', gen).replace('/*NICK*/', nick)
(here / 'dist').mkdir(exist_ok=True)
(here / 'dist' / 'worker.js').write_text(out)
print('worker/dist/worker.js', len(out), 'bytes')
