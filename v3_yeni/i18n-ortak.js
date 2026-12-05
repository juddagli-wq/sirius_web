/* Sirius v3 – ortak alanların (üst bar, menü, kayan yazı, başvuru formu, footer) Almanca çevirisi.
   Kaynak: Google Sheet "Menu items (DE)" sekmesi; tabloda olmayan yeni öğeler [*] ile işaretli (Claude çevirisi, kontrol edilmeli).
   main.js'ten ÖNCE yüklenmeli. */
(function () {
    var DE = {
        "Katernberger Str. 107, 45327 Essen, Almanya": "Katernberger Str. 107, 45327 Essen, Deutschland",
        // Ana menü (tablo)
        "Yetenekler İçin": "Für Fachkräfte",
        "İşverenler İçin": "Für Arbeitgeber",
        "Hakkımızda": "Über uns",
        "Açık İlanlar": "Stellenangebote",
        "İletişim": "Kontakt",
        "Şimdi Başvur": "Jetzt bewerben",
        // Yetenekler İçin
        "Almanya'da Çalışmak": "Arbeiten in Deutschland",
        "Hekim ve Diş Hekimi": "Ärzte und Zahnärzte",
        "Hemşire, Ergoterapist, Fizyoterapist ve Ebe": "Pflegekräfte, Ergotherapeuten, Physiotherapeuten und Hebammen", // [*]
        "Diyetisyen, Ebe, MTA, MTL, ATA, OTA": "Diätassistenten, Hebammen, MTA, MTL, ATA, OTA", // [*]
        "Ausbildung (Hemşire Yardımcısı ve Hemşire)": "Ausbildung (Pflegehilfe und Pflegefachkraft)", // [*]
        "Almanya'da TIR Şoförlüğü (Berufskraftfahrer)": "LKW-Fahrer in Deutschland (Berufskraftfahrer)", // [*]
        "Almanca B2 Kursu ve Mesleki Almanca": "Deutschkurs B2 und berufsbezogenes Deutsch", // [*]
        "Hizmetler ve Bilgiler": "Dienstleistungen & Infos",
        "Denklik Ön Başvurusu": "Anerkennungsverfahren (Bescheid)",
        "İşveren Bulma & Mülakat": "Arbeitgebersuche & Interview",
        "Vize ve Aile Birleşimi": "Visum & Familiennachzug", // [*]
        "Konaklama": "Unterkunft",
        "Oryantasyon": "Orientierung",
        "Başvuru": "Bewerbung",
        "Almanya'da çalışmaya hazır mısınız?": "Bereit, in Deutschland zu arbeiten?",
        "Size Nasıl Yardımcı Olabiliriz?": "Wie können wir helfen?",
        "Bize Ulaşın": "Kontaktieren Sie uns",
        "> Profesyoneller İçin Bilgiler": "> Infos für Fachkräfte",
        // İşverenler İçin
        "Profesyoneller İçin Bilgiler": "Infos für Fachkräfte",
        "Doktor ve Diş Hekimi": "Ärzte und Zahnärzte",
        "Hemşire, Fizyoterapist, Ergoterapist ve Ebe, MTA, MTL, ATA, OTA": "Pflegekräfte, Physiotherapeuten, Ergotherapeuten, Hebammen, MTA, MTL, ATA, OTA", // [*]
        "Ausbildung (Hemşire Yardımcısı ve Hemşire) ": "Ausbildung (Pflegehilfe und Pflegefachkraft)",
        "TIR Sürücüsü ve Teknik Meslekler": "Berufskraftfahrer und technische Berufe", // [*]
        "Anaokulu Öğretmenleri": "Erzieher/innen", // [*]
        "Gastronomi ve Otelcilik": "Gastronomie & Hotellerie", // [*]
        "Hizmetlerimiz": "Unsere Dienstleistungen",
        "Her Şey Dahil Hizmet": "All-Inclusive Service",
        "Seçilmiş Hizmetler": "Ausgewählte Services",
        "İşveren Görüşmesi": "Arbeitgebergespräch",
        "Kurumunuz için uzman mı arıyorsunuz?": "Suchen Sie Fachkräfte für Ihre Einrichtung?",
        "Görüşme Talebi Alın": "Gespräch anfragen",
        "Sirius Global İletişim Kişiniz": "Ihre Ansprechpartnerin bei Sirius Global",
        "> İşverenler İçin": "> Für Arbeitgeber",
        // Kayan yazı
        "Hekim": "Ärzte",
        "Diş Hekimi": "Zahnärzte",
        "Hemşire": "Pflegekräfte",
        "Fizyoterapist": "Physiotherapeuten",
        "Ergoterapist": "Ergotherapeuten",
        "Denklik (Approbation)": "Anerkennung (Approbation)",
        "Vize": "Visum",
        // Başvuru formu (modal)
        "Almanya Kariyer & Başvuru Formu": "Karriere- & Bewerbungsformular Deutschland",
        "Formu doldurun, Sirius Global danışmanlarımız 24 saat içinde sizinle iletişime geçsin.": "Füllen Sie das Formular aus – unsere Berater melden sich innerhalb von 24 Stunden bei Ihnen.",
        "Adınız Soyadınız *": "Vor- und Nachname *",
        "E-posta Adresiniz *": "E-Mail-Adresse *",
        "Telefon Numaranız *": "Telefonnummer *",
        "Uzmanlık / Meslek *": "Fachrichtung / Beruf *",
        "Hekim / Diş Hekimi": "Arzt / Zahnarzt",
        "Hemşire / Sağlık Çalışanı": "Pflegekraft / Gesundheitsfachkraft",
        "Mühendis / BT Uzmanı": "Ingenieur / IT-Fachkraft",
        "İşveren / Kurum Temsilcisi": "Arbeitgeber / Einrichtung",
        "Diğer": "Sonstiges",
        "Almanca Seviyeniz": "Ihr Deutschniveau",
        "Seviyem Yok (A0)": "Keine Kenntnisse (A0)",
        "C1 / FSP Hazır": "C1 / FSP-bereit",
        "Özgeçmiş / CV (İsteğe Bağlı)": "Lebenslauf / CV (optional)",
        "CV Dosyanızı Buraya Sürükleyin veya Seçin": "CV hierher ziehen oder auswählen",
        "Başvurumu Gönder": "Bewerbung absenden",
        // Footer (tablo)
        "Sirius Global GmbH – Essen merkezli global ağımızla; sağlık sektöründe sürdürülebilir uluslararası personel istihdamı ve Dil Akademisi çözümlerinde güvenilir iş ortağınız.": "Sirius Global GmbH – mit unserem globalen Netzwerk aus Essen Ihr verlässlicher Partner für nachhaltige internationale Personalgewinnung im Gesundheitswesen und für Sprachakademie-Lösungen.",
        "Bağlantılar": "Links",
        "Sirius Dil Akademisi": "Sirius Sprachakademie",
        "Mevzuat & Yasal (EU/DE)": "Rechtliches & Gesetzliches (EU/DE)",
        "Künye (Impressum § 5 DDG)": "Impressum § 5 DDG",
        "Gizlilik Politikası (DSGVO)": "Datenschutz (DSGVO)",
        "Şartlar & Koşullar (AGB)": "AGB",
        "Çerez Tercihleri (Cookies)": "Cookie-Einstellungen",
        "Almanya Merkez": "Zentrale Deutschland",
        "© 2026 Copyright © Sirius Global GmbH. Tüm hakları saklıdır.": "© 2026 Copyright © Sirius Global GmbH. Alle Rechte vorbehalten.",
        "Yapay Zekâ ile Oluşturulan Görsellere İlişkin Bilgilendirme:": "Hinweis zu KI-generierten Bildern:",
        "Web sitemizde, bilgilendirme ve tasarım amaçlarıyla kısmen yapay zekâ tarafından oluşturulmuş veya dijital olarak hazırlanmış görseller kullanılmaktadır. Bu görseller kurgusal kişi ve durumları içerebilir ve gerçek çalışanları, adayları veya müşterileri temsil etmeyebilir.": "Auf unserer Website werden zu Informations- und Gestaltungszwecken teilweise KI-generierte oder digital bearbeitete Bilder verwendet. Diese können fiktive Personen und Situationen zeigen und stellen nicht unbedingt echte Mitarbeitende, Bewerber oder Kunden dar."
    };
    var PH = { "Örn: Dr. Ahmet Yılmaz": "z. B. Dr. Max Mustermann", "ornek@email.com": "beispiel@email.com" };
    var AREAS = ".top-bar, .marquee-strip, header, .site-header, .mega-dropdown-panel, .marquee, .marquee-container, .marquee-wrapper, #contact-modal, footer, .site-footer";
    var items = [];

    function capture() {
        var roots = document.querySelectorAll(AREAS);
        var seen = new Set();
        roots.forEach(function (root) {
            var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
            var n;
            while ((n = w.nextNode())) {
                var t = n.nodeValue.trim();
                if (!t || seen.has(n)) continue;
                seen.add(n);
                var el = n.parentElement;
                if (!el || el.closest("script,style")) continue;
                var idx = Array.prototype.indexOf.call(el.childNodes, n);
                items.push({ el: el, idx: idx, tr: t, single: el.childNodes.length === 1 });
            }
            root.querySelectorAll("[placeholder]").forEach(function (i) { i.__phTr = i.__phTr || i.getAttribute("placeholder"); });
        });
    }

    function apply(lang) {
        items.forEach(function (it) {
            var target = lang === "de" ? (DE[it.tr] || null) : (lang === "tr" ? it.tr : null);
            if (!target) return;
            var node = it.el.childNodes[it.idx];
            if (!node || node.nodeType !== 3) {
                var texts = Array.prototype.filter.call(it.el.childNodes, function (c) { return c.nodeType === 3 && c.nodeValue.trim(); });
                if (texts.length !== 1) return;
                node = texts[0];
            }
            var lead = node.nodeValue.match(/^\s*/)[0], tail = node.nodeValue.match(/\s*$/)[0];
            node.nodeValue = lead + target + tail;
        });
        document.querySelectorAll("[placeholder]").forEach(function (i) {
            if (!i.__phTr) return;
            i.setAttribute("placeholder", lang === "de" ? (PH[i.__phTr] || i.__phTr) : i.__phTr);
        });
    }

    document.addEventListener("DOMContentLoaded", function () {
        capture();
        var orig = window.switchLanguage;
        if (typeof orig === "function") {
            window.switchLanguage = function (lang) {
                var r = orig.apply(this, arguments);
                apply(lang);
                return r;
            };
        }
        // main.js kendi DOMContentLoaded işini bitirdikten sonra mevcut dili uygula
        setTimeout(function () { apply(localStorage.getItem("sirius_lang") || "tr"); }, 0);
        document.addEventListener("click", function (e) {
            var b = e.target.closest && e.target.closest(".lang-btn, .lang-option-btn");
            if (b && b.dataset.lang) setTimeout(function () { apply(b.dataset.lang); }, 0);
        });
    });
})();
