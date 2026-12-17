#!/usr/bin/env python3
"""Sirius v2: _kaynak/*.md içeriklerinden yeni tasarımlı sayfaları üretir.
Kabuk (head, header/menü, başvuru modalı, footer, scriptler) _shell.html'den gelir.
Çalıştır: python3 build.py   (v2 klasöründe)"""
import re, os, html, glob
MARQ = re.compile(r"\s*<!-- KAYAN MESLEK & HİZMET ŞERİDİ -->\s*<div class=\"marquee-strip\".*?</ul>\s*</div>\s*</div>", re.S)  # kayan yazı sadece ana sayfada

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "_kaynak")
SHELL = open(os.path.join(HERE, "_shell.html"), encoding="utf-8").read()
HEAD, REST = SHELL.split("<!--MAIN-->", 1)
SPECIAL = {}  # index için korunan etkileşimli bölümler
if os.path.exists(os.path.join(HERE, "_index_parts.html")):
    for m in re.finditer(r"<!--PART:(\w+)-->(.*?)<!--/PART-->", open(os.path.join(HERE, "_index_parts.html"), encoding="utf-8").read(), re.S):
        SPECIAL[m.group(1)] = m.group(2)
HERO_IMG = {}
if os.path.exists(os.path.join(HERE, "_hero_img.txt")):
    for l in open(os.path.join(HERE, "_hero_img.txt"), encoding="utf-8"):
        if "\t" in l:
            k, v = l.rstrip("\n").split("\t", 1); HERO_IMG[k] = v

EMPLOYER_PAGES = {"isverenler-icin", "isveren-doktor", "isveren-saglik-personeli", "isveren-ausbildung", "isveren-tir-teknik", "sanayi"}
LEGAL = {"agb", "datenschutz", "impressum", "legal-notice"}

ICONS = [
    (r"denklik|anerkennung|approbation|bescheid|diploma|yeterlilik", "fa-file-circle-check"),
    (r"vize|visum|elçilik|81a", "fa-passport"), (r"ev |konaklama|home|kira|anahtar|ev arama|evinizi", "fa-house-chimney"),
    (r"almanca|dil |dil$|kurs|sprach|b2|a1|a2|b1", "fa-language"), (r"çeviri|tasdik", "fa-stamp"),
    (r"eyalet|harita|nerede", "fa-map-location-dot"), (r"evrak|belge|takip", "fa-list-check"),
    (r"sözleşme|vertrag", "fa-file-signature"), (r"başvuru|bewerb", "fa-paper-plane"),
    (r"cv|özgeçmiş", "fa-id-card"), (r"mülakat|simülasyon|görüşme", "fa-comments"), (r"işveren|arbeitgeber|istihdam|iş ", "fa-briefcase"),
    (r"hekim|doktor|arzt", "fa-user-doctor"), (r"hemşire|pflege|bakım", "fa-user-nurse"), (r"fizyo|physio", "fa-person-walking"),
    (r"ergo", "fa-hands-holding-child"), (r"ebe|hebamme|doğum", "fa-baby"), (r"diyetisyen|beslenme", "fa-apple-whole"),
    (r"radyoloji|mtr|mta|röntgen", "fa-x-ray"), (r"laboratuvar|mtl", "fa-flask-vial"), (r"anestezi|ata", "fa-lungs"),
    (r"ameliyat|ota", "fa-kit-medical"), (r"tır|lkw|şoför|sürücü|fahrer|ehliyet", "fa-truck"), (r"aşçı|koch|mutfak", "fa-utensils"),
    (r"erzieher|anaokulu|kreş", "fa-children"), (r"ausbildung|auszubildende|eğitim", "fa-graduation-cap"),
    (r"oturum|ausländer|resmi|anmeldung|kayıt|vergi|sigorta", "fa-building-columns"), (r"karşılama|havaalanı|varış|uçak", "fa-plane-arrival"),
    (r"sim kart|toplu taşıma|şehir", "fa-train-subway"), (r"uyum|oryantasyon|onboarding|ilk iş", "fa-handshake"),
    (r"teşvik|förderung|maaş|finans|bildungsgutschein", "fa-hand-holding-dollar"), (r"adil|etik|fair|şeffaf|transparent", "fa-scale-balanced"),
    (r"motivasyon|bağlılık|kalıcı", "fa-heart"), (r"çok uluslu|kültür|ülke", "fa-earth-europe"), (r"danışman|uzman|destek", "fa-headset"),
    (r"sınav|prüfung|fsp", "fa-clipboard-check"), (r"urkunde", "fa-scroll"), (r"deneyim|tecrübe|klinik", "fa-hospital"),
]
def icon_for(t):
    tl = t.lower() + " "
    for rx, ic in ICONS:
        if re.search(rx, tl): return ic
    return "fa-circle-check"

def esc(s): return html.escape(s, quote=False)
def inline(s):
    s = s.replace("\\_", "_").replace("\\*", "*")
    out, pos = [], 0
    for m in re.finditer(r"\[([^\]]+)\]\(([^)]+)\)", s):
        out.append(_fmt(s[pos:m.start()])); out.append(f'<a href="{html.escape(m.group(2))}">{_fmt(m.group(1))}</a>'); pos = m.end()
    out.append(_fmt(s[pos:])); return "".join(out)
def _fmt(s):
    s = esc(s)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"(?<![\w*])\*([^*]+?)\*(?![\w*])", r"<em>\1</em>", s)
    return s

TEK_RENK = {"Genel ve Mesleki Almanca Kursu", "Mesleki Almanca (Fachsprache)", "Günlük Hayat Almancası (Alltagssprache)", "Mesleki Simülasyonlar", "Anadili Almanca Olan Öğretmenlerle Konuşma Pratiği"}  # tek renk (lacivert) kalacak başlıklar
TEK_RENK |= {"1. Veri sorumlusu ve iletişim", "10. Denetim makamına şikâyet hakkı", "11. Bu metindeki değişiklikler", "2. Web sitemizi ziyaret ettiğinizde", "3. Çerezler ve yerel depolama", "4. Başvuru, kurs kaydı ve iletişim formları", "5. Verilerinizi kimlerle paylaşıyoruz?", "6. AB dışına veri aktarımı", "7. Verilerinizi ne kadar saklıyoruz?", "8. Haklarınız", "9. Türkiye’deki adaylar için (KVKK)", "Gizlilik Politikası"}  # Gizlilik Politikası başlıkları tek parça

# Üstte ana başlık, altta bir ton açık lacivert ikinci satır (07.12, kullanıcı isteği)
IKI_SATIR = {"Ausbildung (Hemşire Yardımcılığı ve Hemşirelik)": ("Ausbildung", "(Hemşire Yardımcılığı ve Hemşirelik)"),
             "Pflegefachassistenz (Hemşire Yardımcılığı)": ("Pflegefachassistenz", "(Hemşire Yardımcılığı)"),
             "Almanya'da TIR Şoförlüğü (Berufskraftfahrer)": ("Almanya'da TIR Şoförlüğü", "(Berufskraftfahrer)")}

# Üstte küçük satır, altta ana başlık (08.12, kullanıcı isteği)
UST_SATIR = {"Genel ve Mesleki Almanca Kursu": ("Genel ve Mesleki", "Almanca Kursu")}

def split_title(t):
    """Başlığın vurgulanacak kısmını <span> içine al (: sonrası veya son 2 kelime)."""
    t = t.strip()
    if t in UST_SATIR: a, b = UST_SATIR[t]; return f'<span class="nx-ust">{esc(a)}</span> {esc(b)}'
    if t in IKI_SATIR: a, b = IKI_SATIR[t]; return f'{esc(a)} <span class="nx-alt">{esc(b)}</span>'
    if t in TEK_RENK: return esc(t)
    if ":" in t and not t.endswith(":"):
        a, b = t.split(":", 1); return f"{esc(a)}: <span>{esc(b.strip())}</span>"
    w = t.split()
    if len(w) >= 4:
        k = 2 if len(w) < 8 else 3
        return esc(" ".join(w[:-k])) + " <span>" + esc(" ".join(w[-k:])) + "</span>"
    return esc(t)

def is_btn(l): return re.match(r"^\[(Buton: )?[^\]]+\](\([^)]*\))?\s*$", l) is not None
STAT_RX = re.compile(r"^[~%≈]?\s?\d[\d.,]*\s?[+%]?(\s?(ay|hafta|gün|yıl|yil))?$|^%\d+.*kadar$|^\d{4}$")
def is_short(l):
    return len(l) <= 64 and not l.endswith((".", "?", "!", ":", ";", ",")) and not l.startswith(("- ", "#", "|", "[")) and not l.startswith("**")

def render_btn(l, page, i):
    m = re.match(r"^\[(Buton: )?([^\]]+)\](\(([^)]*)\))?", l)
    label, url = m.group(2).strip(), m.group(4)
    cls = "nx-btn" if i == 0 else "nx-btn nx-ghost"
    if url:
        return f'<a class="{cls}" href="{html.escape(url)}">{esc(label)}</a>'
    kind = "employer" if page in EMPLOYER_PAGES else "candidate"
    return f'<button class="{cls}" type="button" onclick="openModal(\'{kind}\', \'{esc(label)}\')">{esc(label)}</button>'

def render_list(items):
    items = [re.sub(r"\)(\d)", r"): \1", x) for x in items]
    return '<ul class="nx-check">' + "".join(f"<li>{inline(x)}</li>" for x in items) + "</ul>"

# ---------------------------------------------------------------- parse
def parse(md):
    lines = [l.rstrip() for l in md.split("\n")]
    title = ""; body = []
    for l in lines:
        if l.startswith("# ") and not title: title = l[2:].strip(); continue
        if l.startswith("Dosya:"): continue
        body.append(l)
    # bölümlere ayır
    secs, cur = [], []
    for l in body:
        if l.strip() == "---":
            secs.append(cur); cur = []
        else: cur.append(l)
    secs.append(cur)
    out = []
    for s in secs:
        # çok satırlı link bloklarını ([KÜLTÜR GEZİSİ\n#### ...\ntext](url)) tek parça yap
        joined = "\n".join(s)
        joined = re.sub(r"\[([^\]\[]*?\n[^\]\[]*?)\]\((https?://[^)]+)\)", lambda m: "@@LINKCARD@@" + m.group(2) + "\n" + m.group(1) + "\n@@/LINKCARD@@", joined)
        ls = [x.strip() for x in joined.split("\n")]
        ls = [x for x in ls if x]
        # etiket (*TAG*) veya ##/### başlıkla yeni bölüm başlat
        chunk = []
        for k, x in enumerate(ls):
            is_tag = re.match(r"^\*[^*].*\*$", x) is not None
            is_h = x.startswith("## ") or x.startswith("### ")
            prev_tag = k > 0 and re.match(r"^\*[^*].*\*$", ls[k - 1]) is not None
            has_body = any(not (re.match(r"^\*[^*].*\*$", y) or y.startswith(("## ", "### "))) for y in chunk)
            if chunk and has_body and (is_tag or (is_h and not prev_tag)):
                out.append(chunk); chunk = []
            chunk.append(x)
        if chunk: out.append(chunk)
    return title, out

# ---------------------------------------------------------------- render a section
def render_section(ls, page, idx, alt):
    tag = None; h2 = None; blocks = []  # blocks: ("p",txt) ("list",[...]) ("btns",[...]) ("card",dict) ("table",rows) ("stats",[...]) ("h3",t)
    cards = []
    i = 0; pending_eyebrow = []; card = None; card_btn_seen = False
    def flush_card():
        nonlocal card
        if card: blocks.append(("card", card)); card = None
    while i < len(ls):
        l = ls[i]
        nxt = ls[i + 1] if i + 1 < len(ls) else ""
        if re.match(r"^\*[^*].*\*$", l) and not tag and not h2 and not blocks and not card:
            tag = l.strip("*").strip(); i += 1; continue
        if l.startswith("## ") or (l.startswith("### ") and not h2 and not blocks and not card):
            h2 = l.lstrip("#").strip(); i += 1; continue
        if l.startswith("### "):
            flush_card(); blocks.append(("h3", l[4:].strip())); i += 1; continue
        if l.startswith("@@LINKCARD@@"):
            flush_card(); url = l[len("@@LINKCARD@@"):]; inner = []
            i += 1
            while i < len(ls) and ls[i] != "@@/LINKCARD@@": inner.append(ls[i]); i += 1
            i += 1
            c = {"title": "", "eyebrow": [], "body": [], "url": url}
            for x in inner:
                if x.startswith("####"): c["title"] = x.lstrip("#").strip()
                elif not c["title"]: c["eyebrow"].append(x)
                else: c["body"].append(("p", x))
            blocks.append(("card", c)); continue
        if l.startswith("#### "):
            flush_card()
            card = {"title": l[5:].strip(), "eyebrow": pending_eyebrow, "body": [], "sub": None}
            pending_eyebrow = []; i += 1
            # alt başlık (kısa satır, hemen başlıktan sonra)
            if i < len(ls) and is_short(ls[i]) and not STAT_RX.match(ls[i]) and not (i + 1 < len(ls) and ls[i + 1].startswith("####")):
                nx2 = ls[i + 1] if i + 1 < len(ls) else ""
                if not (is_short(nx2) and not nx2.startswith("####")) or len(ls[i]) < 45:
                    card["sub"] = ls[i]; i += 1
            continue
        if l.startswith("##### "):
            (card["body"] if card else blocks).append(("h4", l[6:].strip())); i += 1; continue
        if l.startswith("|"):
            rows = []
            while i < len(ls) and ls[i].startswith("|"):
                cells = [c.strip() for c in ls[i].strip("|").split("|")]
                if not all(re.match(r"^:?-+:?$", c) for c in cells if c): rows.append(cells)
                i += 1
            (card["body"] if card else blocks).append(("table", rows)); continue
        if l.startswith("- "):
            items = []
            while i < len(ls) and ls[i].startswith("- "): items.append(ls[i][2:]); i += 1
            # istatistik listesi: - **X** – Y
            if all(re.match(r"^\*\*[^*]+\*\*\s*[–-]\s*", x) for x in items) and len(items) >= 3 and not card:
                blocks.append(("stats", [(re.match(r"^\*\*([^*]+)\*\*", x).group(1), re.sub(r"^\*\*[^*]+\*\*\s*[–-]\s*", "", x), "") for x in items])); continue
            (card["body"] if card else blocks).append(("list", items)); continue
        if is_btn(l):
            btns = []
            while i < len(ls) and is_btn(ls[i]): btns.append(ls[i]); i += 1
            more_cards = any(ls[k].startswith("#### ") for k in range(i, min(i + 3, len(ls)))) and all(is_short(ls[k]) for k in range(i, next((k for k in range(i, min(i + 3, len(ls))) if ls[k].startswith("#### ")), i)))
            if card and (more_cards or card_btn_seen): card["body"].append(("btns", btns)); card_btn_seen = True
            else: flush_card(); blocks.append(("btns", btns))
            continue
        # istatistik üçlüleri (değer / etiket / [açıklama])
        if STAT_RX.match(l) and nxt and not nxt.startswith(("#", "-", "[")):
            # kart öncesi numara/değer ise eyebrow
            j = i; vals = []
            while j < len(ls) and STAT_RX.match(ls[j]): vals.append(ls[j]); j += 1
            if j < len(ls) and ls[j].startswith("####"):
                flush_card(); pending_eyebrow = vals; i = j; continue
            stats = []
            while i < len(ls) and STAT_RX.match(ls[i]) and i + 1 < len(ls) and not ls[i + 1].startswith(("#", "-", "[")):
                v, lab = ls[i], ls[i + 1]; i += 2; desc = ""
                if i < len(ls) and not STAT_RX.match(ls[i]) and not ls[i].startswith(("#", "-", "[")) and len(ls[i]) > 40 and not (i + 1 < len(ls) and STAT_RX.match(ls[i + 1]) is None and False):
                    if i + 1 >= len(ls) or STAT_RX.match(ls[i + 1]) or ls[i + 1].startswith(("#", "[", "-")) or True:
                        # açıklama yalnızca sonraki satır yeni bir değer ise veya bölüm biterse
                        if i + 1 >= len(ls) or STAT_RX.match(ls[i + 1]):
                            desc = ls[i]; i += 1
                stats.append((v, lab, desc))
            flush_card(); blocks.append(("stats", stats)); continue
        # kısa satır: sonraki kartın etiketi mi, kart içi mini başlık mı?
        if is_short(l):
            # ileri bak: arada yalnız kısa satırlar varsa ve ardından #### geliyorsa -> eyebrow
            j = i
            while j < len(ls) and is_short(ls[j]) and not ls[j].startswith("#"): j += 1
            if j < len(ls) and ls[j].startswith("#### ") and j - i <= 2 and all(len(x) <= 30 for x in ls[i:j]):
                flush_card(); pending_eyebrow = ls[i:j]; i = j; continue
            if card and nxt and not nxt.startswith("#") and not is_short(nxt):
                card["body"].append(("mini", l)); i += 1; continue
        if card and re.match(r"^\d[\d.,]*\s?€$", l):
            per = ""
            if nxt.startswith("/ "): per = nxt; i += 1
            card["body"].append(("price", (l, per))); i += 1; continue
        # paragraf
        if card:
            # kartın listesinden sonra gelen ve ardından buton olan paragraf -> bölüm sonu
            last = card["body"][-1][0] if card["body"] else None
            if last == "btns" and l.startswith("**"):
                flush_card(); blocks.append(("p", l)); i += 1; continue
            if last == "list" and (i + 1 >= len(ls) or is_btn(nxt)):
                flush_card(); blocks.append(("p", l)); i += 1; continue
            card["body"].append(("p", l)); i += 1; continue
        blocks.append(("p", l)); i += 1
    flush_card()
    return tag, h2, blocks

def card_html(c, num, page, numbered, ico_row=False):
    eb = c.get("eyebrow") or []
    value = None; label = []
    for e in eb:
        if re.match(r"^\d{2}$", e): num = e
        elif STAT_RX.match(e): value = e
        else: label.append(e)
    h = []
    if ico_row and not c.get("url"):
        body = "".join(f"<p>{inline(v)}</p>" for k, v in c["body"] if k == "p")
        return f'<div class="nx-card nx-has-ico-row"><div class="nx-row"><div class="nx-ico"><i class="fa-solid {icon_for(c["title"])}" aria-hidden="true"></i></div><h3>{inline(c["title"])}</h3></div>{body}</div>'
    if c.get("url"):
        h.append(f'<a class="nx-card" href="{html.escape(c["url"])}" target="_blank" rel="noopener" style="text-decoration:none">')
    else:
        h.append('<div class="nx-card">')
    if numbered and num: h.append(f'<span class="nx-num">{esc(num)}</span>')
    if label: h.append(f'<span class="nx-eyebrow">{esc(" · ".join(label).replace(chr(92)+"*", "*"))}</span>')
    if value: h.append(f'<p class="nx-value">{esc(value)}</p>')
    elif not label:
        h.append(f'<div class="nx-ico"><i class="fa-solid {icon_for(c["title"] + " " + (c.get("sub") or ""))}" aria-hidden="true"></i></div>')
    if c["title"]: h.append(f'<h3>{inline(c["title"])}</h3>')
    if c.get("sub"): h.append(f'<p class="nx-sub2">{inline(c["sub"])}</p>')
    for kind, val in c["body"]:
        if kind == "p": h.append(f"<p>{inline(val)}</p>")
        elif kind == "price": h.append(f'<p class="nx-value">{esc(val[0])} <small style="font-size:.9rem;color:var(--nx-muted);font-weight:600">{esc(val[1])}</small></p>')
        elif kind == "mini": h.append(f'<p class="nx-mini">{inline(val)}</p>')
        elif kind == "h4": h.append(f"<h4>{inline(val)}</h4>")
        elif kind == "list": h.append(render_list(val))
        elif kind == "btns": h.append('<div class="nx-actions">' + "".join(render_btn(b, page, k if len(val) > 1 else 0) for k, b in enumerate(val)).replace('class="nx-btn"', 'class="nx-btn nx-block"', 1) + "</div>")
        elif kind == "table": h.append(table_html(val))
    h.append("</a>" if c.get("url") else "</div>")
    return "".join(h)

def price_card(c, page):
    eb = c.get("eyebrow") or []
    level = next((e for e in eb if re.match(r"^[ABC][12]$", e)), "")
    dur = next((e for e in eb if "Hafta" in e or "hafta" in e), "")
    h = ['<div class="nx-card nx-price">', '<div class="nx-price-top">', f'<span class="nx-level">{esc(level)}</span>', f'<span class="nx-badge">{esc(dur)}</span>' if dur else "", "</div>"]
    h.append(f'<h3>{inline(c["title"])}</h3>')
    if c.get("sub"): h.append(f'<p class="nx-price-sub">{inline(c["sub"])}</p>')
    for k, v in c["body"]:
        if k == "price": h.append(f'<p class="nx-amount">{esc(v[0])} <small>{esc(v[1])}</small></p>')
        elif k == "list":
            h.append('<div class="nx-rows">')
            for x in v:
                m = re.match(r"^(.*?\))\s*(.+)$", x)
                a, b = (m.group(1), m.group(2)) if m else (x, "")
                h.append(f'<div class="nx-rowline"><span>{inline(a)}</span><b>{inline(b)}</b></div>')
            h.append("</div>")
        elif k == "btns": h.append('<div class="nx-actions">' + "".join(render_btn(x, page, 0).replace('class="nx-btn"', 'class="nx-btn nx-blue nx-block"') for x in v) + "</div>")
    h.append("</div>"); return "".join(h)

def dark_band(c, page):
    eb = c.get("eyebrow") or []
    ps = [v for k, v in c["body"] if k == "p"]; minis = [v for k, v in c["body"] if k == "mini"]
    btns = [v for k, v in c["body"] if k == "btns"]
    left = "".join(f'<span class="nx-badge nx-badge-dark">{esc(e)}</span>' for e in eb) + f'<h3>{inline(c["title"])}</h3>' + (f'<p class="nx-dim">{inline(ps[0])}</p>' if ps else "")
    mid = "".join(f"<p>{inline(x)}</p>" for x in ps[1:])
    right = "".join(f'<p class="nx-band-price">{inline(m)}</p>' for m in minis) + ("".join(render_btn(x, page, 0).replace('class="nx-btn"', 'class="nx-btn nx-blue"') for x in btns[0]) if btns else "")
    return f'<div class="nx-band"><div>{left}</div><div>{mid}</div><div class="nx-band-right">{right}</div></div>'

def table_html(rows):
    if not rows: return ""
    hd, *rs = rows
    return ('<div class="nx-table-wrap"><table class="nx-table"><thead><tr>' + "".join(f"<th>{inline(c)}</th>" for c in hd) + "</tr></thead><tbody>"
            + "".join("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>" for r in rs) + "</tbody></table></div>")

def stats_html(st, dark=False):
    return f'<div class="nx-stats{" nx-dark" if dark else ""}">' + "".join(
        f'<div class="nx-stat"><b>{esc(v)}</b><span>{inline(l)}</span>{f"<small>{inline(d)}</small>" if d else ""}</div>' for v, l, d in st) + "</div>"

def blocks_html(blocks, page, prose=False):
    out = []; run = []
    def flush_run():
        nonlocal run
        if not run: return
        n = len(run)
        has_btn = [any(k == "btns" for k, _ in c["body"]) for c in run]
        # son kart tek butonlu ve başlıklı ise koyu CTA bandı
        cta = None
        if n >= 2 and has_btn[-1] and not any(has_btn[:-1]) and run[-1]["title"]:
            cta = run.pop(); n -= 1
        numbered = n >= 3 and not any(c.get("url") for c in run)
        cls = "nx-grid"
        if n == 2: cls += " nx-g2"
        elif n == 4 or n >= 7: cls += " nx-g4"
        is_price = lambda c: any(k == "price" for k, _ in c["body"])
        if any(is_price(c) for c in run):
            out.append('<div class="nx-grid nx-g4 nx-prices">' + "".join(price_card(c, page) for c in run if is_price(c)) + "</div>")
            for c in run:
                if not is_price(c): out.append(dark_band(c, page))
            run = []; return
        icorow = n >= 3 and all(len(c["body"]) == 1 and c["body"][0][0] == "p" and not c.get("eyebrow") for c in run)
        if icorow:
            out.append(f'<div class="{cls}">' + "".join(card_html(c, "", page, False, True) for c in run) + "</div>")
            run = []; return
        out.append(f'<div class="{cls}">' + "".join(card_html(c, f"{k+1:02d}", page, numbered) for k, c in enumerate(run)) + "</div>")
        if cta:
            body = [v for k, v in cta["body"] if k == "p"]; lists = [v for k, v in cta["body"] if k == "list"]
            btns = [v for k, v in cta["body"] if k == "btns"][0]
            out.append('<div class="nx-cta"><div>' + f'<h3>{inline(cta["title"])}</h3>' + "".join(f"<p>{inline(p)}</p>" for p in body)
                       + "".join(render_list(x) for x in lists) + '</div><div class="nx-actions">'
                       + "".join(render_btn(b, page, k).replace('nx-btn nx-ghost', 'nx-btn nx-line-light').replace('class="nx-btn"', 'class="nx-btn nx-light"') for k, b in enumerate(btns)) + "</div></div>")
        run = []
    for kind, val in blocks:
        if kind == "card" and not val["body"] and not val.get("url") and not val.get("eyebrow") and not val.get("sub"):
            flush_run(); out.append(f'<h3 class="nx-sub" style="text-align:center">{inline(val["title"])}</h3>'); continue
        if kind == "card" and len(val["body"]) == 1 and val["body"][0][0] == "p" and val["body"][0][1].count(" · ") >= 4:
            flush_run(); out.append(f'<h3 class="nx-sub" style="text-align:center;font-size:1.1rem">{inline(val["title"])}</h3><div class="nx-chips">' + "".join(f"<span>{esc(x)}</span>" for x in val["body"][0][1].split(" · ")) + "</div>"); continue
        if kind == "card":
            shape = lambda c: any(k == "price" for k, _ in c["body"]) or any("·" in e or "Hafta" in e for e in (c.get("eyebrow") or []))
            if run and shape(run[-1]) != shape(val): flush_run()
            run.append(val); continue
        flush_run()
        if kind == "p":
            if prose: out.append(f"<p>{inline(val)}</p>")
            elif val.startswith("**") and ":" in val[:60]: out.append(f'<p class="nx-note">{inline(val)}</p>')
            elif " · " in val and val.count(" · ") >= 4: out.append('<div class="nx-chips">' + "".join(f"<span>{esc(x)}</span>" for x in val.split(" · ")) + "</div>")
            else: out.append(f'<p class="nx-lead">{inline(val)}</p>')
        elif kind == "h3": out.append(f'<h3 class="nx-sub" style="text-align:center">{split_title(val)}</h3>' if not prose else f"<h2>{inline(val)}</h2>")
        elif kind == "h4": out.append(f'<h3 class="nx-sub" style="font-size:1.15rem">{inline(val)}</h3>' if not prose else f"<h3>{inline(val)}</h3>")
        elif kind == "list": out.append(f'<div class="nx-panel">{render_list(val)}</div>' if not prose else render_list(val))
        elif kind == "btns": out.append('<div class="nx-actions nx-center">' + "".join(render_btn(b, page, k) for k, b in enumerate(val)) + "</div>")
        elif kind == "table": out.append(table_html(val))
        elif kind == "stats": out.append(stats_html(val, dark=True))
    flush_run()
    return "\n".join(out)

def build_page(name):
    md = open(os.path.join(SRC, name + ".md"), encoding="utf-8").read()
    title, secs = parse(md)
    prose = name in LEGAL
    parts = []
    for si, ls in enumerate(secs):
        tag, h2, blocks = render_section(ls, name, si, si % 2 == 1)
        # index: etkileşimli bölümleri koru
        if name == "index" and tag:
            key = {"KARİYER DEĞERLENDİRME": "wizard", "INSTAGRAM CANLI VİDEOLAR & HİKAYELER": "reels", "SİRİUS TOPLU ETKİNLİKLER": "events"}.get(tag)
            if key and key in SPECIAL: parts.append(SPECIAL[key]); continue
        if name == "index" and not tag and not h2 and SPECIAL.get("impact"):
            parts.append(SPECIAL["impact"]); continue
        if si == 0:
            img = HERO_IMG.get(name)
            paras = [v for k, v in blocks if k == "p"]; rest = [(k, v) for k, v in blocks if k != "p"]
            btns = [v for k, v in rest if k == "btns"]; others = [(k, v) for k, v in rest if k != "btns"]
            stats = [v for k, v in others if k == "stats"]
            # index hero: "1,250+ / etiket" çiftleri
            h = ['<section class="nx-hero"><div class="nx-wrap"><div class="nx-hero-grid' + ("" if img else " nx-solo") + '"><div>']
            if tag: h.append(f'<div class="nx-tag">{esc(tag)}</div>')
            h.append(f'<h1 class="nx-h1">{split_title(h2 or title)}</h1>')
            h += [f"<p>{inline(p)}</p>" for p in paras]
            if btns: h.append('<div class="nx-actions">' + "".join(render_btn(b, name, k) for k, b in enumerate(btns[0])) + "</div>")
            for st in stats: h.append(stats_html(st))
            rem = [(k, v) for k, v in others if k != "stats"]
            if rem: h.append(blocks_html(rem, name))
            h.append("</div>")
            if img and img.startswith("map:"):
                # Sabit harita görseli (OpenStreetMap, sunucumuzda); tıklayınca Google Haritalar yeni sekmede – Google'a veri gitmez (08.12)
                h.append(f'<div><a class="nx-hero-map nx-map-statik" href="https://www.google.com/maps/search/?api=1&query={img[4:]}" target="_blank" rel="noopener" aria-label="Ofisimizi Google Haritalar’da açın"><img src="img/harita-ofis.webp" alt="Ofis konumu: Katernberger Str. 107, 45327 Essen" loading="lazy"><span class="nx-map-btn"><i class="fa-solid fa-map-location-dot" aria-hidden="true"></i> Google Haritalar’da aç</span></a><p class="nx-map-kaynak"><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a></p></div>')
            elif img: h.append(f'<div><img class="nx-hero-img" src="{img}" alt="{esc(h2 or title)}"></div>')
            h.append("</div></div></section>")
            parts.append("".join(h)); continue
        alt = len(parts) % 2 == 1
        # ek bölüm (_ek_<sayfa>.html): belirtilen başlıklı bölümden önce
        EK_BEFORE = {"dil-kurslari": "Kurs programımız", "hekim-ve-dis-hekimleri": "Süreç Nasıl İşliyor?", "saglik-personeli": "Almanya’daki Kariyerinize Doğru Adımla Başlayın"}  # hemşirelik: 8 sağlık meslek kartı (07.12, işveren sayfasından taşındı)
        xp = os.path.join(HERE, "_ek_" + name + ".html")
        if os.path.exists(xp) and name in EK_BEFORE and any(EK_BEFORE[name] in l for l in ls):
            parts.append(open(xp, encoding="utf-8").read())
        # ekip bölümü: "Essen Genel Merkezimiz" bölümünden önce
        # 07.12: kullanıcı isteğiyle gizlendi; _ekip_hakkimizda.html yedek olarak duruyor, geri koymak için True yap
        EKIP_GOSTER = False
        ep = os.path.join(HERE, "_ekip_" + name + ".html")
        if EKIP_GOSTER and os.path.exists(ep) and any("Essen Genel Merkezimiz" in l for l in ls):
            parts.append(open(ep, encoding="utf-8").read())
        # sayfa içi bağlantı hedefleri (hero butonları #programlar, #meslekler)
        BOLUM_ID = {("sirius-medicare", "Niteliklerinize Uygun Almanya Programını Seçin"): "programlar", ("sirius-saglik-meslekleri", "Almanya’da Size Uygun Eyaleti ve İşvereni Bulun"): "meslekler"}
        sid = BOLUM_ID.get((name, h2 or ""))
        h = [f'<section{f" id=\"{sid}\"" if sid else ""} class="nx-section{" nx-alt" if alt else ""}"><div class="nx-wrap">']
        if tag or h2:
            h.append('<div class="nx-head">' + (f'<div class="nx-tag">{esc(tag)}</div>' if tag else "") + (f'<h2 class="nx-h2">{split_title(h2)}</h2>' if h2 else ""))
            # başlığın hemen altındaki ilk paragraf(lar) başlık bloğuna
            while blocks and blocks[0][0] == "p" and not prose:
                h.append(f'<p class="nx-lead">{inline(blocks.pop(0)[1])}</p>')
            h.append("</div>")
        body = blocks_html(blocks, name, prose)
        h.append(f'<div class="nx-prose">{body}</div>' if prose else body)
        h.append("</div></section>")
        parts.append("".join(h))
        # ofis galerisi: "Essen Genel Merkezimiz" bölümünün ardına
        gp = os.path.join(HERE, "_galeri_" + name + ".html")
        if os.path.exists(gp) and any("Essen Genel Merkezimiz" in l for l in ls):
            parts.append(open(gp, encoding="utf-8").read())
    page = HEAD.replace("{{CANON}}", name + ".html").replace("{{TITLE}}", esc(title)).replace("{{DESC}}", html.escape(desc_of(secs), quote=True)) + '<main id="main-content" role="main" class="nx"' + ({"agb": ' lang="de"', "impressum": ' lang="de"', "legal-notice": ' lang="en"'}.get(name, "")) + '>\n' + "\n".join(parts) + "\n</main>" + REST
    if name in LEGAL:
        page = page.replace('content="noindex, nofollow"> <!-- TASLAK', 'content="noindex, follow"> <!-- TASLAK')
    if name != "index": page = MARQ.sub("", page)
    if name == "404":  # sunucu bu sayfayı her adreste gösterir; göreli yollar kökten çözülsün (IONOS)
        page = page.replace("<head>", '<head>\n    <base href="/">', 1)
        page = re.sub(r'\n    <link rel="(canonical|alternate)"[^>]*>', "", page)
        page = re.sub(r'\n    <script>/\* dil adresleri.*?</script>', "", page, flags=re.S)  # 404'te dil yönlendirmesi döngü yapar  # 404'te canonical olmaz
    open(os.path.join(HERE, name + ".html"), "w", encoding="utf-8").write(page)

def desc_of(secs):
    for ls in secs:
        for l in ls:
            if len(l) > 80 and not l.startswith(("#", "-", "[", "*", "|")):
                t = re.sub(r"\*\*|\*|\[|\]\([^)]*\)", "", l).strip()
                if len(t) <= 160: return t
                # cümle sonunda kes; olmazsa kelime sınırında
                cut = max(t.rfind(". ", 0, 160), t.rfind("! ", 0, 160), t.rfind("? ", 0, 160))
                if cut >= 70: return t[:cut + 1]
                return t[:155].rsplit(" ", 1)[0].rstrip(",;:–-") + "…"
    return "Sirius Global – Almanya'da kariyer, denklik, vize ve relokasyon."

if __name__ == "__main__":
    names = sorted(os.path.basename(p)[:-3] for p in glob.glob(os.path.join(SRC, "*.md")))
    DESIGNED = {"index", "isverenler-icin", "denklik-on-basvurusu", "konaklama", "vize-ve-aile-birlesimi", "oryantasyon-onboarding", "istihdam-destegi"}
    names = [n for n in names if n not in DESIGNED]
    for n in names: build_page(n)
    print(len(names), "sayfa üretildi")
