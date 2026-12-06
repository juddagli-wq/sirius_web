#!/usr/bin/env python3
"""v4 sayfalarındaki metinlerden asistanın bilgi dosyasını (src/bilgi.js) üretir.
Çalıştır: python3 asistan/bilgi_uret.py  (site metni değişince tekrar çalıştır)"""
import re, json, html, pathlib
KOK = pathlib.Path(__file__).resolve().parent
V4 = KOK.parent / "v4"
HARIC = {"agb", "datenschutz", "impressum", "legal-notice", "_shell"}
TABAN = "https://www.siriusglobal.de/"

def metin(h):
    m = re.search(r"<main[^>]*>(.*)</main>", h, re.S)
    h = m.group(1) if m else h
    h = re.sub(r"<(script|style|noscript|svg)[^>]*>.*?</\1>", " ", h, flags=re.S)
    h = re.sub(r"<(h[1-4])[^>]*>", "\n\n## ", h)
    h = re.sub(r"<(br|/p|/li|/h[1-4]|/div|/tr)[^>]*>", "\n", h)
    h = re.sub(r"<li[^>]*>", "- ", h)
    h = re.sub(r"<[^>]+>", " ", h)
    h = html.unescape(h)
    h = re.sub(r"[ \t ]+", " ", h)
    h = re.sub(r"\n\s*\n\s*\n+", "\n\n", h)
    return "\n".join(s.strip() for s in h.splitlines()).strip()

parcalar = []
for f in sorted(V4.glob("*.html")):
    ad = f.stem
    if ad in HARIC or ad.startswith("_"):
        continue
    h = f.read_text(encoding="utf-8")
    t = re.search(r"<title>(.*?)</title>", h, re.S)
    baslik = html.unescape(t.group(1)).strip() if t else ad
    parcalar.append(f'<sayfa url="{TABAN}{ad}.html" baslik="{baslik}">\n{metin(h)}\n</sayfa>')

sabit = (KOK / "sabit_bilgiler.md").read_text(encoding="utf-8")
bilgi = sabit + "\n\n# SİTE SAYFALARI\n\n" + "\n\n".join(parcalar)
(KOK / "src" / "bilgi.js").write_text("export const BILGI = " + json.dumps(bilgi, ensure_ascii=False) + ";\n", encoding="utf-8")
print(f"{len(parcalar)} sayfa, {len(bilgi):,} karakter (~{len(bilgi)//3:,} token)")
