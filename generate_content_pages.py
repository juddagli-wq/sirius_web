#!/usr/bin/env python3
"""Revizyon tablosundaki (Google Sheet, "Revize" sekmesi) uzun metin satırlarından
içerik sayfalarını üretir. Kabuk olarak tir-surucusu.html'in <main> dışındaki kısmı
(head, header, footer, modal) kullanılır; yalnızca <title>, description ve <main> değişir.

Kullanım: python3 generate_content_pages.py icerik/revizyon-tablosu-YYYY-MM-DD.csv
"""
import csv
import html
import re
import sys

CSV = sys.argv[1] if len(sys.argv) > 1 else 'icerik/revizyon-tablosu-2026-12-04.csv'
ROWS = list(csv.reader(open(CSV, encoding='utf-8')))
SHELL = open('tir-surucusu.html', encoding='utf-8').read()


def cell(n):
    """Tablodaki satır numarası (1'den başlar) -> A sütunu."""
    return ROWS[n - 1][0].replace('\r', '').strip()


# Sayfa tanımları: (dosya, etiket, sayfa başlığı satırı, içerik satırları, modal türü)
PAGES = [
    dict(file='ausbildung.html', tag="ALMANYA'DA ÇALIŞMAK", title_row=57, rows=range(58, 62), modal='candidate'),
    dict(file='tir-surucusu.html', tag="ALMANYA'DA ÇALIŞMAK", title_row=62, rows=range(63, 73), modal='candidate'),
    dict(file='almanca-kursu.html', tag="ALMANYA'DA ÇALIŞMAK", title_row=None, rows=range(73, 82), modal='candidate'),
    dict(file='isveren-doktor.html', tag='İŞVERENLER İÇİN', title_row=None, rows=range(82, 89), modal='employer'),
    dict(file='isveren-saglik-personeli.html', tag='İŞVERENLER İÇİN', title_row=None, rows=range(89, 100), modal='employer'),
    dict(file='isveren-ausbildung.html', tag='İŞVERENLER İÇİN', title_row=None, rows=range(100, 107), modal='employer'),
    # Menüde tek kalem: "TIR Sürücüsü ve Teknik Meslekler" -> iki bölüm tek sayfada
    dict(file='isveren-tir-teknik.html', tag='İŞVERENLER İÇİN', title_row=None,
         page_title='TIR Sürücüsü ve Teknik Meslekler', rows=list(range(107, 114)) + list(range(114, 119)),
         modal='employer', split_at=(107, 114)),
]

esc = html.escape
LABEL_RE = re.compile(r'^([^:.]{2,80}):\s+(.+)$')


def is_heading(line):
    if LABEL_RE.match(line):
        return False
    if len(line) > 95:
        return False
    return not line.endswith(('.', ',', ';')) or line.endswith('?')


def render_lines_block(lines, modal):
    """Boş satırla ayrılmış tek bir blok."""
    out = []
    # Tablo (Yıl ... sütunları)
    if lines and lines[0].startswith('Yıl') and len(lines) > 1:
        rows = [re.split(r'\t+|\s{2,}', l.strip()) for l in lines]
        out.append('<div class="cp-table-wrap"><table class="cp-table"><thead><tr>'
                   + ''.join(f'<th>{esc(c)}</th>' for c in rows[0]) + '</tr></thead><tbody>')
        for r in rows[1:]:
            cls = ' class="cp-total"' if r[0].startswith('Toplam') else ''
            out.append(f'<tr{cls}>' + ''.join(f'<td>{esc(c)}</td>' for c in r) + '</tr>')
        out.append('</tbody></table></div>')
        return out
    items, plain = [], []

    def flush():
        if items:
            out.append('<ul class="cp-list">' + ''.join(items) + '</ul>')
            items.clear()
        if plain:
            if len(plain) >= 2:
                out.append('<ul class="cp-list">' + ''.join(f'<li>{esc(p)}</li>' for p in plain) + '</ul>')
            else:
                out.append(f'<p>{esc(plain[0])}</p>')
            plain.clear()

    for line in lines:
        m_btn = re.fullmatch(r'\[(.+)\]', line)
        if m_btn:
            flush()
            out.append(f'<p class="cp-cta"><button class="btn btn-orange" type="button" onclick="openModal(\'{modal}\')">'
                       f'{esc(m_btn.group(1))}</button></p>')
            continue
        if '·' in line and '@' in line:
            flush()
            parts = [p.strip() for p in line.split('·')]
            links = []
            for p in parts:
                if '@' in p:
                    links.append(f'<a href="mailto:{esc(p)}">{esc(p)}</a>')
                elif re.fullmatch(r'\+?[\d ]+', p):
                    links.append(f'<a href="tel:{p.replace(" ", "")}">{esc(p)}</a>')
                else:
                    links.append(f'<strong>{esc(p)}</strong>')
            out.append('<p class="cp-contact">' + ' · '.join(links) + '</p>')
            continue
        if line.startswith('*'):
            flush()
            out.append(f'<p class="cp-note">{esc(line)}</p>')
            continue
        m_num = re.match(r'^(\d+)\.\s+(.+)$', line)
        if m_num and not LABEL_RE.match(m_num.group(2)):
            flush()
            out.append(f'<h3>{esc(line)}</h3>')
            continue
        m = LABEL_RE.match(line)
        if m:
            if plain:
                flush()
            items.append(f'<li><strong>{esc(m.group(1))}:</strong> {esc(m.group(2))}</li>')
            continue
        if is_heading(line):
            flush()
            out.append(f'<h3>{esc(line)}</h3>')
            continue
        if items:
            flush()
        plain.append(line)
    flush()
    return out


def render_cell(text, modal, heading_tag='h2', skip_first=False):
    lines = text.split('\n')
    first = lines[0].strip()
    rest = '\n'.join(lines[1:])
    out = []
    if not skip_first:
        out.append(f'<{heading_tag}>{esc(first)}</{heading_tag}>')
    for block in re.split(r'\n\s*\n', rest):
        bl = [l.strip() for l in block.split('\n') if l.strip()]
        if bl:
            out += render_lines_block(bl, modal)
    return out


def build(page):
    rows = list(page['rows'])
    modal = page['modal']
    sections = []
    if page.get('title_row'):
        h1 = cell(page['title_row']).split('\n')[0].strip()
        hero_extra = []
        body_rows = rows
    else:
        first = cell(rows[0])
        h1 = page.get('page_title') or first.split('\n')[0].strip()
        if page.get('page_title'):
            hero_extra = []
            body_rows = rows
        else:
            # İlk hücre: başlık + (varsa) alt başlık + giriş metni -> hero
            hero_extra = render_cell(first, modal, skip_first=True)
            body_rows = rows[1:]
    for n in body_rows:
        anchor = ''
        if page.get('split_at') and n in page['split_at']:
            anchor = ' id="tir"' if n == page['split_at'][0] else ' id="teknik"'
            sections.append((anchor, render_cell(cell(n), modal, heading_tag='h2')))
        else:
            sections.append((anchor, render_cell(cell(n), modal)))

    title_plain = h1.split(':')[0]
    desc_src = ' '.join(re.sub(r'<[^>]+>', ' ', ' '.join(hero_extra or sections[0][1])).split())
    desc = html.unescape(desc_src)[:155].rsplit(' ', 1)[0]

    main = ['<main id="main-content" role="main" class="content-page">',
            '    <section class="cp-hero"><div class="container cp-narrow">',
            f'        <div class="section-tag orange">{esc(page["tag"])}</div>',
            f'        <h1 class="hero-title">{esc(h1)}</h1>']
    main += ['        ' + h for h in hero_extra]
    if not any('cp-cta' in h for h in hero_extra):
        label = 'İşveren Görüşmesi Planlayın' if modal == 'employer' else 'Şimdi Başvur'
        main.append(f'        <p class="cp-cta"><button class="btn btn-orange" type="button" onclick="openModal(\'{modal}\')">{label}</button></p>')
    main.append('    </div></section>')
    for i, (anchor, sec) in enumerate(sections):
        alt = ' cp-alt' if i % 2 == 0 else ''
        main.append(f'    <section class="cp-section{alt}"{anchor}><div class="container cp-narrow">')
        main += ['        ' + h for h in sec]
        main.append('    </div></section>')
    main.append('</main>')

    s = SHELL
    s = re.sub(r'<title>.*?</title>', f'<title>{esc(title_plain)} | Sirius Global</title>', s, count=1, flags=re.S)
    if re.search(r'<meta name="description"', s):
        s = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{esc(desc)}">', s, count=1)
    else:
        s = s.replace('</title>', f'</title>\n    <meta name="description" content="{esc(desc)}">', 1)
    s = re.sub(r'<main id="main-content".*?</main>', lambda _: '\n'.join(main), s, count=1, flags=re.S)
    open(page['file'], 'w', encoding='utf-8').write(s)
    print('yazıldı:', page['file'], '-', h1)


for p in PAGES:
    build(p)
