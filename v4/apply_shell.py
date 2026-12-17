#!/usr/bin/env python3
"""build.py'nin üretmediği (elle/tasarımdan gelen) sayfalara _shell.html'deki ortak header/kayan yazı/footer/scriptleri uygular."""
import re, os, glob
MARQ = re.compile(r"\s*<!-- KAYAN MESLEK & HİZMET ŞERİDİ -->\s*<div class=\"marquee-strip\".*?</ul>\s*</div>\s*</div>", re.S)  # kayan yazı sadece ana sayfada
HERE = os.path.dirname(os.path.abspath(__file__))
HEAD, REST = open(os.path.join(HERE, "_shell.html"), encoding="utf-8").read().split("<!--MAIN-->", 1)
REST = REST.split("</main>", 1)[1]
built = {os.path.basename(p)[:-3] for p in glob.glob(os.path.join(HERE, "_kaynak", "*.md"))}
DESIGNED = {"index", "isverenler-icin", "denklik-on-basvurusu", "konaklama", "vize-ve-aile-birlesimi", "oryantasyon-onboarding", "istihdam-destegi"}
for p in sorted(glob.glob(os.path.join(HERE, "*.html"))):
    n = os.path.basename(p)[:-5]
    if n.startswith("_") or (n in built and n not in DESIGNED): continue
    s = open(p, encoding="utf-8").read()
    t = re.search(r"<title>(.*?)</title>", s, re.S).group(1).strip()
    d = re.search(r'<meta name="description" content="([^"]*)"', s); d = d.group(1) if d else ""
    m = re.search(r"(<main\b[^>]*>)(.*?)</main>", s, re.S)
    after = s[m.end():]
    extra = "".join(x for x in re.findall(r"<script\b.*?</script>", after, re.S)
                    if not re.search(r"main\.js|chatbot\.js|i18n-ortak\.js|fbq|gtag|cookie|sirius_lang", x))
    page = HEAD.replace("{{CANON}}", "" if n == "index" else n + ".html").replace("{{TITLE}}", t).replace("{{DESC}}", d) + m.group(0) + REST.replace("</body>", extra + "\n</body>")
    if n != "index": page = MARQ.sub("", page)
    else:  # ana sayfada kayan yazı "Biz Kimiz?" bölümünün hemen üstünde
        mq = MARQ.search(page).group(0).strip()
        page = MARQ.sub("", page)
        page = page.replace('    <section id="partner-ulkeler"', "    " + mq + '\n\n    <section id="partner-ulkeler"', 1)
    if n == "index":  # ana sayfada "Ana Sayfa" butonu gereksiz
        page = re.sub(r'\s*<a href="\./" class="hp-anasayfa">.*?</a>', "", page, count=1, flags=re.S)
    if n == "isverenler-icin":  # işveren sayfasında sağ üstteki Başvur butonu yok
        page = re.sub(r'\s*<button type="button" class="btn btn-orange hp-cta"[^>]*>.*?</button>', "", page, count=1, flags=re.S)
    open(p, "w", encoding="utf-8").write(page); print("kabuk:", n)
