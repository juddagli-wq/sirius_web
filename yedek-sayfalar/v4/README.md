# Yedekteki v4 sayfaları

2026-12-07: Kullanıcı isteğiyle sitede kaldırıldı, burada yedek duruyor.

- `gastronomi.html` + `gastronomi.md`
- `otelcilik.html` + `otelcilik.md`

Geri almak için: `.md` dosyalarını `v4/_kaynak/`a taşı, `v4/_shell.html` ve `v4/index.html` menüsüne
`<a href="gastronomi.html">Gastronomi</a><a href="otelcilik.html">Otelcilik</a>` ekle (Sanayi'den sonra),
`v4/_hero_img.txt`e `gastronomi	img/gastronomi.webp` ve `otelcilik	img/otelcilik.webp` satırlarını ekle,
sonra `python3 v4/apply_shell.py && python3 v4/build.py`. Görseller `v4/img/` içinde duruyor.
