#!/usr/bin/env python3
"""Run once your live address is known:  python3 tools/set-domain.py https://your-real-domain
Adds canonical and social-image tags to every page and writes sitemap.xml and robots.txt."""
import pathlib, re, sys
from urllib.parse import urlparse

if len(sys.argv) != 2:
    sys.exit(__doc__)
url = sys.argv[1].rstrip('/')
parts = urlparse(url)
if parts.scheme != 'https' or not re.fullmatch(r'[A-Za-z0-9.-]+\.[A-Za-z]{2,}', parts.netloc) or parts.path:
    sys.exit('Give the address like https://www.example-name.in (no folder or trailing text).')
root = pathlib.Path(__file__).resolve().parent.parent
pages = sorted(root.glob('*.html'))
locs = []
for page in pages:
    loc = url + '/' + ('' if page.name == 'index.html' else page.name)
    locs.append(loc)
    tags = (f'<!-- domain-tags -->\n<link rel="canonical" href="{loc}">\n'
            f'<meta property="og:url" content="{loc}">\n'
            f'<meta property="og:image" content="{url}/assets/images/social.jpg">\n'
            f'<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n'
            f'<meta name="twitter:image" content="{url}/assets/images/social.jpg">\n<!-- /domain-tags -->')
    html = page.read_text(encoding='utf-8')
    html, n = re.subn(r'<!-- domain-tags -->(?:.*?<!-- /domain-tags -->)?', lambda m: tags, html, flags=re.S)
    if n != 1:
        sys.exit(f'Marker missing in {page.name}')
    page.write_text(html, encoding='utf-8')
(root / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + ''.join(f'  <url><loc>{x}</loc></url>\n' for x in locs) + '</urlset>\n', encoding='utf-8')
(root / 'robots.txt').write_text(f'User-agent: *\nAllow: /\n\nSitemap: {url}/sitemap.xml\n', encoding='utf-8')
print(f'Done: {len(pages)} pages set to {url}')
