#!/usr/bin/env python3
"""sitemap.xml'i 6 dil (TR kök + de/en/fr/ar/fa) ve hreflang bağlantılarıyla yeniden yazar (09.12).
Sayfa listesi mevcut sitemap'teki TR (kök) adreslerinden alınır; sıra korunur."""
import re, os, datetime
HERE = os.path.dirname(os.path.abspath(__file__)); P = os.path.join(HERE, "sitemap.xml")
LANGS = ["de", "en", "fr", "ar", "fa"]; B = "https://siriusglobal.de/"
old = open(P, encoding="utf-8").read()
pages = []
for loc in re.findall(r"<loc>https://siriusglobal\.de/([^<]*)</loc>", old):
    if loc.split("/")[0] in LANGS: continue
    if loc not in pages: pages.append(loc)
lastmod = datetime.date.today().isoformat()
def alts(p):
    return "".join([f'<xhtml:link rel="alternate" hreflang="tr" href="{B}{p}"/>'] +
                   [f'<xhtml:link rel="alternate" hreflang="{l}" href="{B}{l}/{p}"/>' for l in LANGS] +
                   [f'<xhtml:link rel="alternate" hreflang="x-default" href="{B}{p}"/>'])
out = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
for p in pages:
    for pre in [""] + [l + "/" for l in LANGS]:
        out.append(f"  <url><loc>{B}{pre}{p}</loc><lastmod>{lastmod}</lastmod>{alts(p)}</url>")
out.append("</urlset>\n")
open(P, "w", encoding="utf-8").write("\n".join(out)); print(len(pages), "sayfa x 6 dil =", len(pages) * 6, "URL")
