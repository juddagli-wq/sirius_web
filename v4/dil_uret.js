// DE/EN/FR/AR/FA statik dil sayfalarını üretir (09.12; FR/AR/FA eklendi).
// Kullanım: v4 klasöründe `python3 -m http.server 8765 --bind 127.0.0.1` açıkken `node dil_uret.js`
// Her TR sayfası görünmez Chrome'da sirius_lang=<dil> ile açılır, çevrilmiş hâli <dil>/ altına yazılır.
// Sıra: python3 apply_shell.py && python3 build.py && node dil_uret.js
const fs = require('fs'), path = require('path');
const puppeteer = require(process.env.PUPPETEER || '/Users/Agency/.npm/_npx/702923228c2ce1e6/node_modules/puppeteer-core');
const HERE = __dirname, PORT = 8765, LANGS = (process.env.LANGS || 'de,en,fr,ar,fa').split(',');
const SKIP = new Set(['404']);   // 404 tüm dillerde ortak

(async () => {
  const pages = fs.readdirSync(HERE).filter(f => f.endsWith('.html') && !f.startsWith('_') && !SKIP.has(f.slice(0, -5)));
  const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
  let say = 0, sorun = [];
  for (const lang of LANGS) {
    fs.mkdirSync(path.join(HERE, lang), { recursive: true });
    for (const file of pages) {
      const p = await b.newPage();
      await p.evaluateOnNewDocument(l => { window.__SIRIUS_RENDER = 1; localStorage.setItem('sirius_lang', l); }, lang);
      await p.goto(`http://127.0.0.1:${PORT}/${file}`, { waitUntil: 'networkidle0', timeout: 60000 });
      await new Promise(r => setTimeout(r, 1200));
      const out = await p.evaluate((lang, file) => {
        const d = document, canon = file === 'index.html' ? '' : file;
        // çalışma anında eklenen sözlük scripti (sayfa yüklenince yine eklenir)
        d.querySelectorAll('script[src*="i18n-sayfa-"]').forEach(s => s.remove());
        // main.js'in çalışma anında eklediği öğeler (çerez bildirimi, bildirim balonu) sayfa açılınca yeniden eklenir
        d.querySelectorAll('#sirius-cookie-banner, #sirius-toast, .sirius-toast, #modal-desc-kurs').forEach(x => x.remove());
        d.querySelectorAll('.lang-option-btn, .lang-btn').forEach(x => x.classList.toggle('active', x.dataset.lang === lang));
        const h = d.documentElement;
        h.setAttribute('lang', lang); h.setAttribute('data-sayfa-dil', lang); if (lang === 'ar' || lang === 'fa') h.setAttribute('dir', 'rtl'); else h.removeAttribute('dir');
        const c = d.querySelector('link[rel="canonical"]'); if (c) c.href = `https://siriusglobal.de/${lang}/${canon}`;
        // meta açıklama
        const ss = (window.SIRIUS_SAYFA || {})[lang] || {}, md = d.querySelector('meta[name="description"]');
        let descCevrildi = true;
        if (md) {
          const v = md.getAttribute('content');
          if (ss[v]) md.setAttribute('content', ss[v]);
          else {  // sözlükte yoksa: çevrilmiş sayfanın ilk uygun paragrafı (build.py desc_of ile aynı mantık)
            const ps = [...d.querySelectorAll('main p')].map(x => x.innerText.replace(/\s+/g, ' ').trim()).filter(t => t.length > 40);
            let t = ps.find(x => x.length > 80) || ps[0] || '';
            if (t.length > 160) {
              const cut = Math.max(t.lastIndexOf('. ', 160), t.lastIndexOf('! ', 160), t.lastIndexOf('? ', 160));
              t = cut >= 70 ? t.slice(0, cut + 1) : t.slice(0, 155).replace(/\s+\S*$/, '').replace(/[,;:–-]+$/, '') + '…';
            }
            if (t) md.setAttribute('content', t); else descCevrildi = false;
          }
        }
        // varlıklar kökten: <base href="../">; sayfa bağlantıları dil klasöründe kalsın
        const base = d.createElement('base'); base.href = '../'; d.head.insertBefore(base, d.head.firstChild);
        d.querySelectorAll('a[href]').forEach(a => {
          const v = a.getAttribute('href');
          if (/^(https?:|mailto:|tel:|javascript:|\/\/)/i.test(v) || v.startsWith('/') || v === '#') return;
          if (v.startsWith('#')) a.setAttribute('href', `${lang}/${canon}${v}`);
          else if (v === './' || v.startsWith('./#')) a.setAttribute('href', `${lang}/${v.slice(2)}`);
          else if (/^[\w-]+\.html(#.*)?$/.test(v)) a.setAttribute('href', `${lang}/${v}`);
        });
        const trHarf = (d.body.innerText.match(/[ğşıİĞŞ]/g) || []).length;
        return { html: '<!DOCTYPE html>\n' + h.outerHTML, trHarf, descCevrildi, title: d.title };
      }, lang, file);
      fs.writeFileSync(path.join(HERE, lang, file), out.html);
      say++;
      if (out.trHarf > 0 || !out.descCevrildi) sorun.push(`${lang}/${file}: TR harf ${out.trHarf}${out.descCevrildi ? '' : ', açıklama çevrilmedi'}`);
      await p.close();
    }
  }
  await b.close();
  console.log(say, 'dil sayfası üretildi');
  if (sorun.length) console.log('KONTROL:\n' + sorun.join('\n'));
})();
