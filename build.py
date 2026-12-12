#!/usr/bin/env python3
"""Builds ONE single HTML file (dist/portfolio-single.html) from the separate files.
Everything (CSS, JS, images, videos) is put inside that one file, so it can be pasted
into tools that only accept a single HTML file.  Usage:  python3 build.py"""
import base64, mimetypes, os, re

root = os.path.dirname(os.path.abspath(__file__))

def read(p):
    with open(os.path.join(root, p), encoding='utf-8') as f:
        return f.read()

def exists(p):
    return os.path.isfile(os.path.join(root, p))

def datauri(p):
    mime = mimetypes.guess_type(p)[0] or 'application/octet-stream'
    with open(os.path.join(root, p), 'rb') as f:
        return 'data:%s;base64,%s' % (mime, base64.b64encode(f.read()).decode())

html = read('index.html')
html = html.replace('<link rel="stylesheet" href="css/style.css">', '<style>\n' + read('css/style.css') + '\n</style>')

def inline_js(m):
    js = read(m.group(1))
    # any 'assets/...' file named inside the script becomes embedded data
    js = re.sub(r"'(assets/[^']+)'", lambda k: "'" + datauri(k.group(1)) + "'" if exists(k.group(1)) else k.group(0), js)
    return '<script>\n' + js + '\n</script>'

html = re.sub(r'<script src="(js/[^"]+)"></script>', inline_js, html)
html = re.sub(r'(src|href)="(assets/[^"]+)"', lambda m: '%s="%s"' % (m.group(1), datauri(m.group(2))) if exists(m.group(2)) else m.group(0), html)

os.makedirs(os.path.join(root, 'dist'), exist_ok=True)
out = os.path.join(root, 'dist', 'portfolio-single.html')
with open(out, 'w', encoding='utf-8') as f:
    f.write(html)
print('Built %s (%.1f MB)' % (out, len(html.encode('utf-8')) / 1e6))
if len(html.encode('utf-8')) > 16e6:
    print('WARNING: the file is bigger than 16 MB - use smaller videos for the single-file version.')
