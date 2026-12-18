
/* Çok dilli kısa metinler: çerez bandı, bildirimler, form başlıkları (06.12) */
const SIRIUS_UI = {
    tr: { sending: "Gönderiliyor...", ck_title: "Çerez Tercihleri (DSGVO & TDDDG)", ck_text: 'Biz ve seçili üçüncü taraf sağlayıcılar (Meta, Google) çerezleri ve benzeri teknolojileri kullanırız. Bunların bir kısmı sitenin çalışması için teknik olarak zorunludur, diğerleri ise yalnızca onayınızla devreye girer. Onay verirseniz biz ve bu sağlayıcılar; sitemizin erişimini ölçmek, reklamları ilgi alanlarınıza göre göstermek ve hizmetlerimizi geliştirmek için kullanım ve cihaz bilgilerini işleyebiliriz. Onayınız yalnızca siriusglobal.de için geçerlidir ve sayfanın altındaki “Çerez Tercihleri” bağlantısından istediğiniz zaman değiştirilebilir veya geri alınabilir. “Kabul et” ile onay verirsiniz; “Reddet” ile siteyi onay vermeden, eksiksiz kullanmaya devam edersiniz. Ayrıntılar: <a href="datenschutz.html">Gizlilik Politikası</a>.', ck_ess: "Reddet", ck_all: "Kabul et", ck_saved: "Çerez tercihleriniz kaydedildi.", ck_essok: "Çerezler reddedildi; takip araçları yüklenmeyecek.", ok: n => `Teşekkürler ${n}! Başvurunuz başarıyla iletildi.`, err: "Gönderim sırasında bir hata oluştu. Lütfen daha sonra tekrar deneyin.", lang: "Dil değiştirildi: Türkçe", t_emp: "İşveren Danışmanlık ve İnsan Kaynağı Talebi", t_cand: "Almanya Kariyer ve Dil Kursu Başvurusu" },
    de: { sending: "Wird gesendet...", ck_title: "Cookie-Einstellungen (DSGVO & TDDDG)", ck_text: 'Wir und ausgewählte Drittanbieter (Meta, Google) setzen Cookies und vergleichbare Technologien ein – zum einen, weil sie für den Betrieb der Website technisch erforderlich sind, zum anderen, nur mit Ihrer Einwilligung, für weitere Zwecke. Mit Ihrer Einwilligung können wir und diese Anbieter Nutzungs- und Geräteinformationen verarbeiten, um die Reichweite unserer Website zu messen, Werbung auf Ihre Interessen abzustimmen und unser Angebot zu verbessern. Ihre Einwilligung gilt nur für siriusglobal.de und lässt sich jederzeit über „Cookie-Einstellungen“ am Seitenende ändern oder widerrufen. Mit „Akzeptieren“ stimmen Sie zu; mit „Ablehnen“ nutzen Sie die Website ohne Einwilligung in vollem Umfang weiter. Einzelheiten finden Sie in unserer <a href="datenschutz.html">Datenschutzerklärung</a>.', ck_ess: "Ablehnen", ck_all: "Akzeptieren", ck_saved: "Cookie-Einstellungen gespeichert.", ck_essok: "Abgelehnt: Es werden keine Tracking-Dienste geladen.", ok: n => `Vielen Dank, ${n}! Ihre Anfrage wurde erfolgreich gesendet.`, err: "Beim Senden ist ein Fehler aufgetreten. Bitte versuchen Sie es später erneut.", lang: "Sprache gewechselt: Deutsch", t_emp: "Arbeitgeberanfrage & Personalbedarf", t_cand: "Bewerbung für Karriere in Deutschland" },
    en: { sending: "Sending...", ck_title: "Cookie Settings (GDPR & TDDDG)", ck_text: 'We and selected third-party providers (Meta, Google) use cookies and similar technologies – partly because they are technically necessary to run the website and, only with your consent, for further purposes. With your consent, we and these providers may process usage and device information to measure the reach of our website, tailor advertising to your interests and improve our services. Your consent applies only to siriusglobal.de and can be changed or withdrawn at any time via “Cookie Preferences” at the bottom of the page. With “Accept” you give your consent; with “Reject” you continue to use the website in full without consent. Details can be found in our <a href="datenschutz.html">Privacy Policy</a>.', ck_ess: "Reject", ck_all: "Accept", ck_saved: "Cookie settings saved.", ck_essok: "Rejected: no tracking services will be loaded.", ok: n => `Thank you, ${n}! Your application has been sent successfully.`, err: "An error occurred while sending. Please try again later.", lang: "Language changed: English", t_emp: "Employer Consultation & Staff Request", t_cand: "Germany Career Application" },
    fr: { sending: "Envoi en cours...", ck_title: "Paramètres des cookies (RGPD & TDDDG)", ck_text: 'Nous et des prestataires tiers sélectionnés (Meta, Google) utilisons des cookies et des technologies similaires – d’une part parce qu’ils sont techniquement nécessaires au fonctionnement du site, d’autre part, uniquement avec votre consentement, à d’autres fins. Avec votre consentement, nous et ces prestataires pouvons traiter des informations d’utilisation et d’appareil afin de mesurer l’audience de notre site, d’adapter la publicité à vos centres d’intérêt et d’améliorer nos services. Votre consentement s’applique uniquement à siriusglobal.de et peut être modifié ou retiré à tout moment via « Préférences cookies » en bas de page. Avec « Accepter », vous donnez votre consentement ; avec « Refuser », vous continuez à utiliser pleinement le site sans consentement. Plus de détails dans notre <a href="datenschutz.html">politique de confidentialité</a>.', ck_ess: "Refuser", ck_all: "Accepter", ck_saved: "Paramètres des cookies enregistrés.", ck_essok: "Refusé : aucun outil de suivi ne sera chargé.", ok: n => `Merci, ${n} ! Votre candidature a bien été envoyée.`, err: "Une erreur est survenue lors de l’envoi. Veuillez réessayer plus tard.", lang: "Langue changée : Français", t_emp: "Demande employeur & besoin en personnel", t_cand: "Candidature pour une carrière en Allemagne" },
    ar: { sending: "جارٍ الإرسال...", ck_title: "إعدادات ملفات تعريف الارتباط (DSGVO & TDDDG)", ck_text: 'نستخدم نحن ومزوّدون خارجيون مختارون (Meta وGoogle) ملفات تعريف الارتباط والتقنيات المشابهة؛ بعضها ضروري تقنيًا لتشغيل الموقع، وبعضها الآخر لا يُستخدم إلا بموافقتك لأغراض أخرى. بموافقتك يمكننا نحن وهؤلاء المزوّدون معالجة معلومات الاستخدام والجهاز لقياس مدى وصول موقعنا وتكييف الإعلانات مع اهتماماتك وتحسين خدماتنا. تسري موافقتك على siriusglobal.de فقط، ويمكنك تغييرها أو سحبها في أي وقت عبر «تفضيلات ملفات تعريف الارتباط» أسفل الصفحة. بالنقر على «قبول» تمنح موافقتك، وبالنقر على «رفض» تواصل استخدام الموقع بالكامل دون موافقة. التفاصيل في <a href="datenschutz.html">سياسة الخصوصية</a>.', ck_ess: "رفض", ck_all: "قبول", ck_saved: "تم حفظ إعدادات ملفات تعريف الارتباط.", ck_essok: "تم الرفض: لن تُحمَّل أي أدوات تتبع.", ok: n => `شكرًا ${n}! تم إرسال طلبك بنجاح.`, err: "حدث خطأ أثناء الإرسال. يرجى المحاولة لاحقًا.", lang: "تم تغيير اللغة: العربية", t_emp: "طلب صاحب العمل والاحتياج من الموظفين", t_cand: "طلب للعمل والمسيرة المهنية في ألمانيا" },
    fa: { sending: "در حال ارسال...", ck_title: "تنظیمات کوکی (DSGVO & TDDDG)", ck_text: 'ما و ارائه‌دهندگان ثالث منتخب (Meta و Google) از کوکی‌ها و فناوری‌های مشابه استفاده می‌کنیم؛ بخشی از آن‌ها برای کارکرد سایت از نظر فنی ضروری است و بخشی دیگر فقط با رضایت شما و برای اهداف دیگر به کار می‌رود. با رضایت شما، ما و این ارائه‌دهندگان می‌توانیم اطلاعات استفاده و دستگاه را پردازش کنیم تا میزان دسترسی سایت را بسنجیم، تبلیغات را با علایق شما هماهنگ کنیم و خدمات خود را بهبود دهیم. رضایت شما فقط برای siriusglobal.de معتبر است و می‌توانید هر زمان از طریق «تنظیمات کوکی» در پایین صفحه آن را تغییر دهید یا پس بگیرید. با «پذیرش» رضایت می‌دهید و با «رد کردن» بدون رضایت، به‌طور کامل از سایت استفاده می‌کنید. جزئیات در <a href="datenschutz.html">سیاست حریم خصوصی</a>.', ck_ess: "رد کردن", ck_all: "پذیرش", ck_saved: "تنظیمات کوکی ذخیره شد.", ck_essok: "رد شد: هیچ ابزار ردیابی بارگذاری نمی‌شود.", ok: n => `سپاس ${n}! درخواست شما با موفقیت ارسال شد.`, err: "هنگام ارسال خطایی رخ داد. لطفاً بعداً دوباره تلاش کنید.", lang: "زبان تغییر کرد: فارسی", t_emp: "درخواست کارفرما و نیاز به نیرو", t_cand: "درخواست برای کار و آینده شغلی در آلمان" }
};
function siriusUI(k) { const L = localStorage.getItem('sirius_lang') || 'tr'; return (SIRIUS_UI[L] || SIRIUS_UI.tr)[k]; }
/* ==========================================
   SIRIUS GLOBAL - MULTI-LANGUAGE (TR / DE / EN) & INTERACTIVE APPLICATION LOGIC
   TalentOrange Dual-Perspective, Mega Menu, I18n Engine & DSGVO Cookie Banner
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    initLanguageSwitcher();
    initMegaMenu();
    initPerspectiveSwitcher();
    initEligibilityWizard();
    initCourseExplorer();
    initJobBoard();
    initCounterAnimations();
    initModalControls();
    initMobileNav();
    initCookieBanner();
});

/* ==========================================
   FULL MULTI-LANGUAGE I18N DICTIONARY & ENGINE (TR / DE / EN)
   ========================================== */
let currentLang = localStorage.getItem('sirius_lang') || 'tr';

const translations = {
    tr: {
        nav_home: "Ana Sayfa",
        nav_about: "Hakkımızda",
        nav_medicare: "Sirius Medicare",
        nav_academy: "Akademi",
        nav_employers: "İşverenler",
        nav_jobs: "Açık İlanlar",
        nav_contact: "İletişim",
        
        btn_candidate: "Adaylar İçin",
        btn_employer: "İşverenler İçin",
        
        // Mega menu trigger labels
        mega_talents: "Yetenekler İçin",
        mega_employers: "İşverenler İçin",
        mega_about: "Hakkımızda",
        
        // Mega Panel 1 - Talents
        mega_t_col1_title: "Almanya'da Çalışmak",
        mega_t_col1_1: "Hekim ve Diş Hekimi",
        mega_t_col1_2: "Hemşire, Ergoterapist, Fizyoterapist ve Ebe",
        mega_t_col1_3: "Ausbildung (Hemşire Yardımcısı ve Hemşire)",
        mega_t_col1_4: "Almanya'da TIR Şoförlüğü (Berufskraftfahrer)",
        mega_t_col1_5: "Diyetisyen, Ebe, MTA, MTL, ATA, OTA",
        mega_t_col1_6: "Genel Almanca Kursu ve Mesleki Almanca",
        mega_t_col2_title: "Hizmetler ve Bilgiler",
        mega_t_col2_1: "Sirius Global Programı",
        mega_t_col2_2: "Almanca Dil Okullarımız",
        mega_t_col2_3: "Hemşirelik Denklik Eğitimi",
        mega_t_col2_4: "Sirius Kampüsü & Konaklama",
        mega_t_col2_5: "Sıkça Sorulan Sorular",
        mega_t_col3_title: "Başvuru",
        mega_t_col3_desc: "Almanya'da çalışmaya hazır mısınız?",
        mega_t_col3_btn: "Şimdi Başvur",
        mega_t_sidebar_title: "Size Nasıl Yardımcı Olabiliriz?",
        mega_t_sidebar_sub: "Sirius Global İletişim Kişiniz",
        mega_t_sidebar_team: "Yasemin Acar",
        mega_t_sidebar_link: "Profesyoneller İçin Bilgiler",
        
        // Mega Panel 2 - Employers
        mega_e_col1_title: "Profesyoneller İçin Bilgiler",
        mega_e_col1_1: "Akut Bakım Hemşireleri",
        mega_e_col1_2: "Ameliyathane & Anestezi (OTA/ATA)",
        mega_e_col1_3: "Radyoloji & MTR Teknikeri",
        mega_e_col1_4: "Klinik Doktorları",
        mega_e_col2_title: "Hizmetlerimiz",
        mega_e_col2_1: "Nitelikli Personel Vermittlung",
        mega_e_col2_2: "İnterkültürel Atölyeler",
        mega_e_col2_3: "Vize & Denklik Hizmetleri",
        mega_e_col2_4: "Etik İşe Alım",
        mega_e_col3_title: "İşveren Görüşmesi",
        mega_e_col3_desc: "Kurumunuz için uzman mı arıyorsunuz?",
        mega_e_col3_btn: "Görüşme Talebi Alın",
        mega_e_sidebar_title: "Kurumsal İnsan Kaynağı",
        mega_e_sidebar_sub: "Almanya Genel Merkez",
        
        // Mega Panel 3 - About
        mega_a_col1_title: "Şirketimiz",
        mega_a_col1_1: "Vizyon & Misyonumuz",
        mega_a_col1_2: "Essen Genel Merkezimiz",
        mega_a_col2_title: "Kalite & Etik",
        mega_a_col2_1: "Etik İşe Alım",
        mega_a_col2_2: "Basın & Medya",
        mega_a_col3_title: "İletişim",
        mega_a_col3_desc: "Bizimle doğrudan iletişime geçin.",
        mega_a_col3_btn: "İletişim Sayfası",
        mega_a_sidebar_title: "Essen Merkez Ofisi",
        mega_a_sidebar_desc: "Katernberger Str. 107, 45327 Essen, Almanya",
        
        // Header CTA button
        header_cta: "Şimdi Başvur",
        
        // Floating badges
        badge_1_sub: "Almanya'da Yerleşen Aday",
        badge_2_sub: "Vize & Denklik Başarısı",
        
        // Top bar
        top_address: "Katernberger Str. 107, 45327 Essen, Almanya",
        
        hero_tag_candidate: `<i class="fa-solid fa-certificate" aria-hidden="true"></i> ALMANYA'DA KANITLANMIŞ KARİYER YOLCULUĞU`,
        hero_title_candidate: `Almanya'da Hayalinizdeki Kariyer ve Yaşama Giden <span class="highlight">Uluslararası Köprü</span>`,
        hero_desc_candidate: `Sirius Global; hekimleri, diş hekimlerini, hemşireleri, fizyoterapistleri, ergoterapistleri ve diğer sağlık profesyonellerini Almanya’nın önde gelen sağlık kurumlarıyla buluşturuyor. Mesleğe yeni başlamak isteyenler için 1,5 yıllık Pflegeassistent ve 3 yıllık Pflegefachkraft Ausbildung programlarına da yerleştirme yapıyoruz. Dil eğitiminden denkliğe, vizeden konaklamaya kadar tüm süreçte yanınızdayız.`,
        
        hero_tag_employer: `<i class="fa-solid fa-building-hospital" aria-hidden="true"></i> SAĞLIK VE İŞ PİYASASI İÇİN YETENEK ÇÖZÜMLERİ`,
        hero_title_employer: `Kurumunuz İçin Nitelikli Uluslararası İnsan Kaynağı <span class="highlight">Ve Etik İşe Alım</span>`,
        hero_desc_employer: `Almanya'daki klinik, hastane ve kurumların uzman personel ihtiyacını uçtan uca yönetiyoruz. Sirius Talent & Partner modeli ile adayın dil yeterliliğinden denklik ve Almanya'ya intikaline kadar %100 güvence veriyoruz.`,
        
        cta_wizard: `<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> Uygunluk Testini Başlat`,
        cta_jobs: `<i class="fa-solid fa-briefcase" aria-hidden="true"></i> Açık İlanları Keşfet`,
        cta_consulting: `<i class="fa-solid fa-calendar-days" aria-hidden="true"></i> İşveren Danışmanlığı Alın`,
        
        section_wizard_tag: `<i class="fa-solid fa-sliders" aria-hidden="true"></i> KARİYER DEĞERLENDİRME`,
        section_wizard_title: `Almanya Kariyer & Uygunluk Testi`,
        section_wizard_subtitle: `3 hızlı adımda profilinizi değerlendirin, size en uygun Sirius programını ve Almanya yol haritanızı anında görün.`,
        
        section_services_tag: `<i class="fa-solid fa-cubes-stacked" aria-hidden="true"></i> BÜTÜNLEŞİK HİZMET MODELİMİZ`,
        section_services_title: `Sirius Ekosistemi <span>Uçtan Uca Çözümler</span>`,
        section_services_subtitle: `Dil eğitiminden denklik sürecine, konaklamadan hastane yerleşimine tüm ihtiyaçlarınız tek çatı altında.`,
        
        section_reels_tag: `<i class="fa-brands fa-instagram" aria-hidden="true"></i> INSTAGRAM CANLI VİDEOLAR & HİKAYELER`,
        section_reels_title: `Almanya Yolculuğu <span>Canlı Deneyimler</span>`,
        section_reels_subtitle: `Almanya’da yeni bir kariyere adım atan adaylarımızın başarı hikâyeleri, ilk günleri ve iş yerindeki deneyimleri. @sirius_global Instagram kanalımızdan en sevilen reels videoları.`,
        
        stat_candidates: "Danışmanlık Verilen Aday",
        stat_placed: "Almanya'da Yerleşen Uzman",
        stat_hospitals: "Anlaşmalı Klinik & Hastane",
        stat_satisfaction: "Aday & Kurum Memnuniyeti",
        
        // Events section
        section_events_tag: `<i class="fa-solid fa-people-group" aria-hidden="true"></i> SİRİUS TOPLU ETKİNLİKLER`,
        section_events_title: `Birlikte Büyüyoruz <span>& Eğleniyoruz</span>`,
        section_events_subtitle: `Sirius Global ailesi olarak adaylarımız ve ekibimizle düzenlediğimiz spor, kültür ve sosyal etkinliklerden kareler.`,
        event_1_badge: "SPORTİF ETKİNLİK",
        event_1_title: "Pilates & Wellness Günü",
        event_1_desc: "Ekip olarak bedensel ve zihinsel sağlığımıza yatırım yapıyoruz.",
        event_2_badge: "KÜLTÜR GEZİSİ",
        event_2_title: "Paris Kültür Turu",
        event_2_desc: "Adaylarımız ve ekibimizle birlikte unutulmaz bir Paris gezisi.",
        event_3_badge: "SOSYAL BULUŞMA",
        event_3_title: "Kahvaltı Buluşması",
        event_3_desc: "Sıcak bir kahvaltı sofrasında tanışma ve networking etkinliği.",
        
        footer_brand_desc: "Sirius Global GmbH – Essen merkezli global ağımızla; sağlık sektöründe sürdürülebilir uluslararası personel istihdamı ve Dil Akademisi çözümlerinde güvenilir iş ortağınız.",
        footer_services_title: "Hizmetler",
        footer_legal_title: "Mevzuat & Yasal (EU/DE)",
        footer_contact_title: "Essen Merkez Ofis",
        footer_rights: "© 2026 Sirius Global GmbH. Tüm hakları saklıdır."
    },
    de: {
        nav_home: "Startseite",
        nav_about: "Über uns",
        nav_medicare: "Sirius Medicare",
        nav_academy: "Akademie",
        nav_employers: "Für Arbeitgeber",
        nav_jobs: "Stellenangebote",
        nav_contact: "Kontakt",
        
        btn_candidate: "Für Bewerber",
        btn_employer: "Für Arbeitgeber",
        
        // Mega menu trigger labels
        mega_talents: "Für Talente",
        mega_employers: "Für Arbeitgeber",
        mega_about: "Über uns",
        
        // Mega Panel 1 - Talents
        mega_t_col1_title: "Arbeiten in Deutschland",
        mega_t_col1_1: "Ärzte",
        mega_t_col1_2: "Pflegekräfte, Ergo- & Physiotherapeuten",
        mega_t_col1_3: "Ausbildung (Pflegeassistenz & Pflegefachkraft)",
        mega_t_col1_4: "LKW-Fahrer",
        mega_t_col2_title: "Leistungen & Informationen",
        mega_t_col2_1: "Das Sirius Global Programm",
        mega_t_col2_2: "Unsere Sprachschulen",
        mega_t_col2_3: "Anerkennungskurse Pflege",
        mega_t_col2_4: "Sirius Campus & Unterkunft",
        mega_t_col2_5: "Häufig gestellte Fragen",
        mega_t_col3_title: "Bewerbung",
        mega_t_col3_desc: "Bereit, in Deutschland zu arbeiten?",
        mega_t_col3_btn: "Jetzt bewerben",
        mega_t_sidebar_title: "Wie können wir helfen?",
        mega_t_sidebar_sub: "Ihr Sirius Ansprechpartner",
        mega_t_sidebar_team: "Sirius Beratungsteam",
        mega_t_sidebar_link: "Infos für Fachkräfte",
        
        // Mega Panel 2 - Employers
        mega_e_col1_title: "Gesundheit & Pflege",
        mega_e_col1_1: "Akutpflege-Fachkräfte",
        mega_e_col1_2: "OP & Anästhesie (OTA/ATA)",
        mega_e_col1_3: "Radiologie & MTR-Techniker",
        mega_e_col1_4: "Klinikärzte",
        mega_e_col2_title: "Unsere Leistungen",
        mega_e_col2_1: "Qualifizierte Personalvermittlung",
        mega_e_col2_2: "Interkulturelle Workshops",
        mega_e_col2_3: "Visum & Anerkennungsservice",
        mega_e_col2_4: "Ethisches Recruiting",
        mega_e_col3_title: "Arbeitgeber-Gespräch",
        mega_e_col3_desc: "Suchen Sie Fachkräfte für Ihre Einrichtung?",
        mega_e_col3_btn: "Beratung anfordern",
        mega_e_sidebar_title: "Personalberatung",
        mega_e_sidebar_sub: "Hauptsitz Deutschland",
        
        // Mega Panel 3 - About
        mega_a_col1_title: "Unser Unternehmen",
        mega_a_col1_1: "Vision & Mission",
        mega_a_col1_2: "Standort Essen",
        mega_a_col2_title: "Qualität & Ethik",
        mega_a_col2_1: "Ethische Anwerbung",
        mega_a_col2_2: "Presse & Medien",
        mega_a_col3_title: "Kontakt",
        mega_a_col3_desc: "Kontaktieren Sie uns direkt.",
        mega_a_col3_btn: "Kontaktseite",
        mega_a_sidebar_title: "Zentrale Essen",
        mega_a_sidebar_desc: "Katernberger Str. 107, 45327 Essen, Deutschland",
        
        // Header CTA button
        header_cta: "Jetzt bewerben",
        
        // Floating badges
        badge_1_sub: "In DE platzierte Fachkräfte",
        badge_2_sub: "Visum- & Anerkennungserfolg",
        
        // Top bar
        top_address: "Katernberger Str. 107, 45327 Essen, Deutschland",
        
        hero_tag_candidate: `<i class="fa-solid fa-certificate" aria-hidden="true"></i> BEWÄHRTER KARRIEREWEG IN DEUTSCHLAND`,
        hero_title_candidate: `Ihre internationale Brücke zu <span class="highlight">Karriere & Leben</span> in Deutschland`,
        hero_desc_candidate: `Sirius Global verbindet Pflegekräfte, Ärzte und hochqualifizierte Fachkräfte mit führenden deutschen Krankenhäusern und Unternehmen. Wir begleiten Sie vom Sprachkurs bis zur Anerkennung und Relocation.`,
        
        hero_tag_employer: `<i class="fa-solid fa-building-hospital" aria-hidden="true"></i> PERSONAL- UND RECRUITING-LÖSUNGEN`,
        hero_title_employer: `Qualifizierte internationale Fachkräfte <span class="highlight">mit ethischer Anwerbung</span>`,
        hero_desc_employer: `Wir decken den Fachkräftebedarf deutscher Kliniken und Pflegeeinrichtungen nachhaltig. garantieren wir volle Transparenz und Qualität.`,
        
        cta_wizard: `<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> Eignungstest starten`,
        cta_jobs: `<i class="fa-solid fa-briefcase" aria-hidden="true"></i> Stellenangebote entdecken`,
        cta_consulting: `<i class="fa-solid fa-calendar-days" aria-hidden="true"></i> Arbeitgeber-Beratung anfordern`,
        
        section_wizard_tag: `<i class="fa-solid fa-sliders" aria-hidden="true"></i> KARRIEREBEWERTUNG`,
        section_wizard_title: `Karriere- & Eignungstest für Deutschland`,
        section_wizard_subtitle: `Bewerten Sie Ihr Profil in 3 schnellen Schritten und finden Sie das passende Sirius-Programm für Ihren Weg nach Deutschland.`,
        
        section_services_tag: `<i class="fa-solid fa-cubes-stacked" aria-hidden="true"></i> UNSERE LEISTUNGEN`,
        section_services_title: `Das Sirius Ökosystem <span>End-to-End Lösungen</span>`,
        section_services_subtitle: `Sprachkurse, Berufsanerkennung, Relocation und Vermittlung – alles aus einer Hand.`,
        
        section_reels_tag: `<i class="fa-brands fa-instagram" aria-hidden="true"></i> INSTAGRAM REELS & ERFOLGSGESCHICHTEN`,
        section_reels_title: `Erfolgsgeschichten & <span>Impressionen</span>`,
        section_reels_subtitle: `Erfahren Sie aus erster Hand, wie unsere Fachkräfte in Deutschland erfolgreich gestartet sind.`,
        
        stat_candidates: "Beratene Kandidaten",
        stat_placed: "Platzierte Fachkräfte in DE",
        stat_hospitals: "Partnerkliniken & Krankenhäuser",
        stat_satisfaction: "Zufriedenheit der Partner",
        
        // Events section
        section_events_tag: `<i class="fa-solid fa-people-group" aria-hidden="true"></i> SIRIUS GEMEINSCHAFTSEVENTS`,
        section_events_title: `Gemeinsam wachsen <span>& Spaß haben</span>`,
        section_events_subtitle: `Impressionen von unseren Sport-, Kultur- und Sozialveranstaltungen mit Kandidaten und Team.`,
        event_1_badge: "SPORTEVENT",
        event_1_title: "Pilates & Wellness Tag",
        event_1_desc: "Als Team investieren wir in unsere körperliche und geistige Gesundheit.",
        event_2_badge: "KULTURREISE",
        event_2_title: "Paris Kulturreise",
        event_2_desc: "Eine unvergessliche Paris-Reise mit unseren Kandidaten und dem Team.",
        event_3_badge: "SOZIALES TREFFEN",
        event_3_title: "Frühstücks-Treffen",
        event_3_desc: "Networking und Kennenlernen bei einem gemütlichen Frühstück.",
        
        footer_brand_desc: "Sirius Global GmbH – Ihr zertifizierter Partner für nachhaltige Personalvermittlung, Pflegekräfte und Sprachakademie in Essen.",
        footer_services_title: "Leistungen",
        footer_legal_title: "Rechtliches (EU/DE)",
        footer_contact_title: "Zentrale Essen",
        footer_rights: "© 2026 Sirius Global GmbH. Alle Rechte vorbehalten."
    },
    en: {
        nav_home: "Home",
        nav_about: "About Us",
        nav_medicare: "Sirius Medicare",
        nav_academy: "Academy",
        nav_employers: "For Employers",
        nav_jobs: "Open Jobs",
        nav_contact: "Contact",
        
        btn_candidate: "For Candidates",
        btn_employer: "For Employers",
        
        // Mega menu trigger labels
        mega_talents: "For Talents",
        mega_employers: "For Employers",
        mega_about: "About Us",
        
        // Mega Panel 1 - Talents
        mega_t_col1_title: "Working in Germany",
        mega_t_col1_1: "Doctors",
        mega_t_col1_2: "Nurses, Occupational & Physiotherapists",
        mega_t_col1_3: "Ausbildung (Nursing Assistant & Nurse)",
        mega_t_col1_4: "Truck Drivers",
        mega_t_col2_title: "Services & Information",
        mega_t_col2_1: "The Sirius Global Program",
        mega_t_col2_2: "Our German Language Schools",
        mega_t_col2_3: "Nursing Recognition Courses",
        mega_t_col2_4: "Sirius Campus & Accommodation",
        mega_t_col2_5: "Frequently Asked Questions",
        mega_t_col3_title: "Application",
        mega_t_col3_desc: "Ready to work in Germany?",
        mega_t_col3_btn: "Apply Now",
        mega_t_sidebar_title: "How Can We Help?",
        mega_t_sidebar_sub: "Your Sirius Contact Person",
        mega_t_sidebar_team: "Sirius Advisory Team",
        mega_t_sidebar_link: "Information for Professionals",
        
        // Mega Panel 2 - Employers
        mega_e_col1_title: "Healthcare & Nursing",
        mega_e_col1_1: "Acute Care Nurses",
        mega_e_col1_2: "OR & Anesthesia (OTA/ATA)",
        mega_e_col1_3: "Radiology & MTR Technicians",
        mega_e_col1_4: "Clinical Physicians",
        mega_e_col2_title: "Our Services",
        mega_e_col2_1: "Qualified Staff Placement",
        mega_e_col2_2: "Intercultural Workshops",
        mega_e_col2_3: "Visa & Recognition Services",
        mega_e_col2_4: "Ethical Recruiting",
        mega_e_col3_title: "Employer Meeting",
        mega_e_col3_desc: "Looking for specialists for your institution?",
        mega_e_col3_btn: "Request Consultation",
        mega_e_sidebar_title: "Corporate Recruitment",
        mega_e_sidebar_sub: "Germany Headquarters",
        
        // Mega Panel 3 - About
        mega_a_col1_title: "Our Company",
        mega_a_col1_1: "Vision & Mission",
        mega_a_col1_2: "Essen HQ Office",
        mega_a_col2_title: "Quality & Ethics",
        mega_a_col2_1: "Ethical Recruitment",
        mega_a_col2_2: "Press & Media",
        mega_a_col3_title: "Contact",
        mega_a_col3_desc: "Get in touch with us directly.",
        mega_a_col3_btn: "Contact Page",
        mega_a_sidebar_title: "Essen Head Office",
        mega_a_sidebar_desc: "Katernberger Str. 107, 45327 Essen, Germany",
        
        // Header CTA button
        header_cta: "Apply Now",
        
        // Floating badges
        badge_1_sub: "Specialists Placed in Germany",
        badge_2_sub: "Visa & Recognition Success",
        
        // Top bar
        top_address: "Katernberger Str. 107, 45327 Essen, Germany",
        
        hero_tag_candidate: `<i class="fa-solid fa-certificate" aria-hidden="true"></i> PROVEN CAREER PATHWAY IN GERMANY`,
        hero_title_candidate: `Your International Bridge to <span class="highlight">Career & Life</span> in Germany`,
        hero_desc_candidate: `Sirius Global connects healthcare professionals, medical doctors, and skilled specialists with leading German hospitals and institutions. From language learning to recognition and housing, we support you all the way.`,
        
        hero_tag_employer: `<i class="fa-solid fa-building-hospital" aria-hidden="true"></i> HEALTHCARE RECRUITMENT SOLUTIONS`,
        hero_title_employer: `Qualified International Talent <span class="highlight">with Ethical Recruitment</span>`,
        hero_desc_employer: `We manage end-to-end recruitment for German hospitals and clinics. we ensure 100% compliance, language competence, and long-term retention.`,
        
        cta_wizard: `<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> Start Eligibility Test`,
        cta_jobs: `<i class="fa-solid fa-briefcase" aria-hidden="true"></i> Explore Open Positions`,
        cta_consulting: `<i class="fa-solid fa-calendar-days" aria-hidden="true"></i> Request Employer Consultation`,
        
        section_wizard_tag: `<i class="fa-solid fa-sliders" aria-hidden="true"></i> CAREER ASSESSMENT`,
        section_wizard_title: `Germany Career Eligibility Test`,
        section_wizard_subtitle: `Evaluate your profile in 3 quick steps and uncover your ideal Sirius pathway to Germany.`,
        
        section_services_tag: `<i class="fa-solid fa-cubes-stacked" aria-hidden="true"></i> INTEGRATED SERVICES`,
        section_services_title: `The Sirius Ecosystem <span>End-to-End Solutions</span>`,
        section_services_subtitle: `Language courses, degree recognition, relocation support, and placement – all under one roof.`,
        
        section_reels_tag: `<i class="fa-brands fa-instagram" aria-hidden="true"></i> INSTAGRAM REELS & TESTIMONIALS`,
        section_reels_title: `Live Experiences <span>& Testimonials</span>`,
        section_reels_subtitle: `Watch real stories from doctors and nurses starting their new lives and careers in Germany.`,
        
        stat_candidates: "Candidates Advised",
        stat_placed: "Specialists Placed in Germany",
        stat_hospitals: "Partner Hospitals & Clinics",
        stat_satisfaction: "Candidate & Client Satisfaction",
        
        // Events section
        section_events_tag: `<i class="fa-solid fa-people-group" aria-hidden="true"></i> SIRIUS COMMUNITY EVENTS`,
        section_events_title: `Growing Together <span>& Having Fun</span>`,
        section_events_subtitle: `Highlights from our sports, cultural, and social events with candidates and our team.`,
        event_1_badge: "SPORTS EVENT",
        event_1_title: "Pilates & Wellness Day",
        event_1_desc: "As a team, we invest in our physical and mental well-being.",
        event_2_badge: "CULTURAL TRIP",
        event_2_title: "Paris Cultural Tour",
        event_2_desc: "An unforgettable trip to Paris with our candidates and team.",
        event_3_badge: "SOCIAL MEETUP",
        event_3_title: "Breakfast Meetup",
        event_3_desc: "Networking and getting to know each other over a warm breakfast.",
        
        footer_brand_desc: "Sirius Global GmbH – Your certified partner for sustainable international recruitment, healthcare professionals, and language academy in Essen.",
        footer_services_title: "Services",
        footer_legal_title: "Legal (EU/DE)",
        footer_contact_title: "Essen HQ",
        footer_rights: "© 2026 Sirius Global GmbH. All rights reserved."
    },
    fr: {
        nav_home: "Accueil",
        nav_about: "À propos",
        nav_medicare: "Sirius Medicare",
        nav_academy: "Sirius Académie",
        nav_employers: "Pour les Employeurs",
        nav_jobs: "Offres d'emploi",
        nav_contact: "Contact",
        
        btn_candidate: "Pour les Candidats",
        btn_employer: "Pour les Employeurs",
        
        mega_talents: "Pour les Talents",
        mega_employers: "Pour les Employeurs",
        mega_about: "À propos",
        
        mega_t_col1_title: "Travailler en Allemagne",
        mega_t_col1_1: "Médecins",
        mega_t_col1_2: "Infirmiers, Ergothérapeutes & Kinésithérapeutes",
        mega_t_col1_3: "Ausbildung (Aide-soignant & Infirmier)",
        mega_t_col1_4: "Chauffeurs Poids Lourds",
        mega_t_col2_title: "Services et Informations",
        mega_t_col2_1: "Le Programme Sirius Global",
        mega_t_col2_2: "Nos Écoles d'Allemand",
        mega_t_col2_3: "Reconnaissance Infirmière",
        mega_t_col2_4: "Campus Sirius & Logement",
        mega_t_col2_5: "Foire Aux Questions (FAQ)",
        mega_t_col3_title: "Candidature",
        mega_t_col3_desc: "Prêt à travailler en Allemagne?",
        mega_t_col3_btn: "Postuler Maintenant",
        mega_t_sidebar_title: "Comment vous aider?",
        mega_t_sidebar_sub: "Votre contact Sirius",
        mega_t_sidebar_team: "Équipe de Conseil Sirius",
        mega_t_sidebar_link: "Infos Professionnels",
        
        mega_e_col1_title: "Santé & Soins",
        mega_e_col1_1: "Infirmiers en Soins Intensifs",
        mega_e_col1_2: "Bloc Opératoire (OTA/ATA)",
        mega_e_col1_3: "Radiologie & Techniciens MTR",
        mega_e_col1_4: "Médecins Hospitaliers",
        mega_e_col2_title: "Nos Services",
        mega_e_col2_1: "Recrutement Qualifié",
        mega_e_col2_2: "Ateliers Interculturels",
        mega_e_col2_3: "Service Visa & Homologation",
        mega_e_col2_4: "Recrutement éthique",
        mega_e_col3_title: "Rendez-vous Employeur",
        mega_e_col3_desc: "Vous cherchez des spécialistes?",
        mega_e_col3_btn: "Demander un Conseil",
        mega_e_sidebar_title: "Recrutement d'Entreprise",
        mega_e_sidebar_sub: "Siège en Allemagne",
        
        mega_a_col1_title: "Notre Entreprise",
        mega_a_col1_1: "Vision & Mission",
        mega_a_col1_2: "Bureau d'Essen",
        mega_a_col2_title: "Qualité & Éthique",
        mega_a_col2_1: "Recrutement éthique",
        mega_a_col2_2: "Presse & Médias",
        mega_a_col3_title: "Contact",
        mega_a_col3_desc: "Contactez-nous directement.",
        mega_a_col3_btn: "Page de Contact",
        mega_a_sidebar_title: "Siège Social Essen",
        mega_a_sidebar_desc: "Katernberger Str. 107, 45327 Essen, Allemagne",
        
        header_cta: "Postuler Maintenant",
        badge_1_sub: "Spécialistes Placés en Allemagne",
        badge_2_sub: "Succès Visa & Homologation",
        top_address: "Katernberger Str. 107, 45327 Essen, Allemagne",
        
        hero_tag_candidate: `<i class="fa-solid fa-certificate" aria-hidden="true"></i> PARCOURS DE CARRIÈRE EN ALLEMAGNE`,
        hero_title_candidate: `Votre passerelle internationale vers <span class="highlight">Carrière & Vie</span> en Allemagne`,
        hero_desc_candidate: `Sirius Global relie les professionnels de santé, médecins et spécialistes aux meilleurs hôpitaux allemands. Des cours de langue à l'homologation et au logement.`,
        
        hero_tag_employer: `<i class="fa-solid fa-building-hospital" aria-hidden="true"></i> SOLUTIONS DE RECRUTEMENT DE SANTÉ`,
        hero_title_employer: `Talents internationaux qualifiés <span class="highlight">avec recrutement éthique</span>`,
        hero_desc_employer: `Nous répondons durablement aux besoins en personnel des hôpitaux allemands.`,
        
        cta_wizard: `<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> Test d'Éligibilité`,
        cta_jobs: `<i class="fa-solid fa-briefcase" aria-hidden="true"></i> Explorer les Offres`,
        cta_consulting: `<i class="fa-solid fa-calendar-days" aria-hidden="true"></i> Demander une Consultation`,
        
        section_wizard_tag: `<i class="fa-solid fa-sliders" aria-hidden="true"></i> ÉVALUATION DE CARRIÈRE`,
        section_wizard_title: `Test d'Éligibilité de Carrière en Allemagne`,
        section_wizard_subtitle: `Évaluez votre profil en 3 étapes simples et trouvez votre programme Sirius idéal.`,
        
        section_services_tag: `<i class="fa-solid fa-cubes-stacked" aria-hidden="true"></i> SERVICES INTÉGRÉS`,
        section_services_title: `L'Écosystème Sirius <span>Solutions Complètes</span>`,
        section_services_subtitle: `Cours de langue, homologation de diplôme, soutien à l'installation et placement.`,
        
        section_reels_tag: `<i class="fa-brands fa-instagram" aria-hidden="true"></i> REELS INSTAGRAM & TÉMOIGNAGES`,
        section_reels_title: `Expériences En Direct <span>& Témoignages</span>`,
        section_reels_subtitle: `Découvrez les histoires réelles de nos médecins et infirmiers en Allemagne.`,
        
        stat_candidates: "Candidats Conseillés",
        stat_placed: "Spécialistes Placés en Allemagne",
        stat_hospitals: "Hôpitaux & Cliniques Partenaires",
        stat_satisfaction: "Satisfaction Candidats & Clients",
        
        section_events_tag: `<i class="fa-solid fa-people-group" aria-hidden="true"></i> ÉVÉNEMENTS COMMUNAUTAIRES`,
        section_events_title: `Grandir Ensemble <span>& S'Amuser</span>`,
        section_events_subtitle: `Retrouvez les moments forts de nos activités sportives, culturelles et sociales.`,
        event_1_badge: "ÉVÉNEMENT SPORTIF",
        event_1_title: "Journée Pilates & Bien-être",
        event_1_desc: "Investir dans notre bien-être physique et mental en équipe.",
        event_2_badge: "VOYAGE CULTUREL",
        event_2_title: "Visite Culturelle de Paris",
        event_2_desc: "Un voyage inoubliable à Paris avec nos candidats et l'équipe.",
        event_3_badge: "RENCONTRE SOCIALE",
        event_3_title: "Petit-Déjeuner Réseau",
        event_3_desc: "Rencontre et réseautage autour d'un petit-déjeuner convivial.",
        
        footer_brand_desc: "Sirius Global GmbH – Votre partenaire certifié pour le recrutement international durable en santé à Essen.",
        footer_services_title: "Services",
        footer_legal_title: "Légal (UE/DE)",
        footer_contact_title: "Siège Essen",
        footer_rights: "© 2026 Sirius Global GmbH. Tous droits réservés."
    },
    ar: {
        nav_home: "الرئيسية",
        nav_about: "من نحن",
        nav_medicare: "سيريوس ميديكير",
        nav_academy: "أكاديمية سيريوس",
        nav_employers: "أصحاب العمل",
        nav_jobs: "فرص العمل",
        nav_contact: "اتصل بنا",
        
        btn_candidate: "للمرشحين",
        btn_employer: "لأصحاب العمل",
        
        mega_talents: "للكوادر والكوادر الشابة",
        mega_employers: "لأصحاب العمل",
        mega_about: "عن سيريوس",
        
        mega_t_col1_title: "العمل في ألمانيا",
        mega_t_col1_1: "الأطباء",
        mega_t_col1_2: "التمريض والعلاج الوظيفي والطبيعي",
        mega_t_col1_3: "التدريب المهني (مساعد تمريض وتمريض)",
        mega_t_col1_4: "سائقو الشاحنات",
        mega_t_col2_title: "الخدمات والمعلومات",
        mega_t_col2_1: "برنامج سيريوس غلوبال",
        mega_t_col2_2: "مدارس اللغة الألمانية",
        mega_t_col2_3: "معادلة شهادات التمريض",
        mega_t_col2_4: "مجمع سيريوس والسكن",
        mega_t_col2_5: "الأسئلة الشائعة",
        mega_t_col3_title: "التقديم",
        mega_t_col3_desc: "هل أنت مستعد للعمل في ألمانيا؟",
        mega_t_col3_btn: "قدّم الآن",
        mega_t_sidebar_title: "كيف يمكننا مساعدتك؟",
        mega_t_sidebar_sub: "مستشارك في سيريوس",
        mega_t_sidebar_team: "فريق استشارات سيريوس",
        mega_t_sidebar_link: "معلومات للمختصين",
        
        mega_e_col1_title: "الرعاية الصحية والتمريض",
        mega_e_col1_1: "تمريض الرعاية الحادة",
        mega_e_col1_2: "غرف العمليات والتخدير",
        mega_e_col1_3: "الأشعة وفنيو MTR",
        mega_e_col1_4: "أطباء المستشفيات",
        mega_e_col2_title: "خدماتنا المؤسسية",
        mega_e_col2_1: "تأمين الكوادر المؤهلة",
        mega_e_col2_2: "ورش العمل الثقافية",
        mega_e_col2_3: "خدمات التأشيرة والمعادلة",
        mega_e_col2_4: "التوظيف الأخلاقي",
        mega_e_col3_title: "استشارة أصحاب العمل",
        mega_e_col3_desc: "هل تبحث عن كوادر لمؤسستك؟",
        mega_e_col3_btn: "طلب استشارة",
        mega_e_sidebar_title: "توظيف الكوادر",
        mega_e_sidebar_sub: "المقر الرئيسي في ألمانيا",
        
        mega_a_col1_title: "شركتنا",
        mega_a_col1_1: "الرؤية والرسالة",
        mega_a_col1_2: "مقراتنا في إيسن وبرلين",
        mega_a_col2_title: "الجودة والأخلاقيات",
        mega_a_col2_1: "التوظيف الأخلاقي",
        mega_a_col2_2: "الصحافة والإعلام",
        mega_a_col3_title: "التواصل",
        mega_a_col3_desc: "تواصل معنا مباشرة.",
        mega_a_col3_btn: "صفحة التواصل",
        mega_a_sidebar_title: "المقر الرئيسي - إيسن",
        mega_a_sidebar_desc: "Katernberger Str. 107, 45327 Essen, Germany",
        
        header_cta: "قدّم الآن",
        badge_1_sub: "متخصص تم توظيفهم في ألمانيا",
        badge_2_sub: "نسبة نجاح التأشيرة والمعادلة",
        top_address: "Katernberger Str. 107, 45327 Essen, Germany",
        
        hero_tag_candidate: `<i class="fa-solid fa-certificate" aria-hidden="true"></i> مسار مهني موثوق في ألمانيا`,
        hero_title_candidate: `جسركم الدولي نحو <span class="highlight">المهنة والحياة</span> في ألمانيا`,
        hero_desc_candidate: `تربط سيريوس غلوبال المتخصصين في الرعاية الصحية والأطباء بالمستشفيات الألمانية المرموقة. من تعلم اللغة إلى المعادلة والسكن.`,
        
        hero_tag_employer: `<i class="fa-solid fa-building-hospital" aria-hidden="true"></i> حلول توظيف الرعاية الصحية`,
        hero_title_employer: `كوادر دولية مؤهلة <span class="highlight">مع توظيف أخلاقي عادل</span>`,
        hero_desc_employer: `ندعم المستشفيات الألمانية بنخبة الكوادر الطبية وفق أعلى معايير التوظيف الأخلاقي المعتمدة.`,
        
        cta_wizard: `<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> بدء اختبار التأهيل`,
        cta_jobs: `<i class="fa-solid fa-briefcase" aria-hidden="true"></i> استكشاف الوظائف`,
        cta_consulting: `<i class="fa-solid fa-calendar-days" aria-hidden="true"></i> طلب استشارة مؤسسية`,
        
        section_wizard_tag: `<i class="fa-solid fa-sliders" aria-hidden="true"></i> تقييم المهنة`,
        section_wizard_title: `اختبار التأهيل المهني للألمانية`,
        section_wizard_subtitle: `قيّم ملفك الشخصي في 3 خطوات سريعة واكتشف برنامج سيريوس المناسب لك.`,
        
        section_services_tag: `<i class="fa-solid fa-cubes-stacked" aria-hidden="true"></i> الخدمات المتكاملة`,
        section_services_title: `منظومة سيريوس <span>حلول شاملة متكاملة</span>`,
        section_services_subtitle: `دورات اللغة، معادلة الشهادات، خدمات الاستقرار والتأطير تحت سقف واحد.`,
        
        section_reels_tag: `<i class="fa-brands fa-instagram" aria-hidden="true"></i> مقاطع انستغرام وقصص النجاح`,
        section_reels_title: `تجارب حية <span>وقصص نجاح</span>`,
        section_reels_subtitle: `شاهد قصصاً واقعية لأطبائنا وممرضينا الذين بدؤوا حياتهم المهنية في ألمانيا.`,
        
        stat_candidates: "مرشح تم تقديم الاستشارة لهم",
        stat_placed: "متخصص تم توظيفهم في ألمانيا",
        stat_hospitals: "مستشفى وعيادة شريكة",
        stat_satisfaction: "نسبة رضا العملاء والمرشحين",
        
        section_events_tag: `<i class="fa-solid fa-people-group" aria-hidden="true"></i> الفعاليات الجماعية`,
        section_events_title: `ننمو معا <span>ونستمتع بأوقاتنا</span>`,
        section_events_subtitle: `لقطات من أنشطتنا الرياضية والثقافية والاجتماعية مع مرشحينا وفريقنا.`,
        event_1_badge: "فعالية رياضية",
        event_1_title: "يوم البيلاتس والعافية",
        event_1_desc: "نستثمر كفريق في صحتنا البدنية والذهنية.",
        event_2_badge: "رحلة ثقافية",
        event_2_title: "جولة باريس الثقافية",
        event_2_desc: "رحلة لا تُنسى إلى باريس رفقة مرشحينا وفريق العمل.",
        event_3_badge: "لقاء الاجتماعي",
        event_3_title: "لقاء الإفطار الجماعي",
        event_3_desc: "تعارف وتواصل شبكي حول مائدة إفطار دافئة.",
        
        footer_brand_desc: "سيريوس غلوبال – شريككم المعتمد للتوظيف الدولي المستدام وأكاديمية اللغة في إيسن وبرلين.",
        footer_services_title: "الخدمات",
        footer_legal_title: "القوانين (الاتحاد الأوروبي)",
        footer_contact_title: "المقر الرئيسي إيسن",
        footer_rights: "© 2026 جميع الحقوق محفوظة لشركة Sirius Global GmbH."
    },
    fa: {
        nav_home: "صفحه اصلی",
        nav_about: "درباره ما",
        nav_medicare: "سیریوس مدیکر",
        nav_academy: "آکادمی سیریوس",
        nav_employers: "برای کارفرمایان",
        nav_jobs: "فرصت‌های شغلی",
        nav_contact: "تماس با ما",
        
        btn_candidate: "برای متقاضیان",
        btn_employer: "برای کارفرمایان",
        
        mega_talents: "برای متخصصین",
        mega_employers: "برای کارفرمایان",
        mega_about: "درباره ما",
        
        mega_t_col1_title: "کار در آلمان",
        mega_t_col1_1: "پزشکان",
        mega_t_col1_2: "پرستاری، کاردرمانی و فیزیوتراپی",
        mega_t_col1_3: "آوسبیلدونگ (دستیار پرستار و پرستاری)",
        mega_t_col1_4: "رانندگان کامیون",
        mega_t_col2_title: "خدمات و اطلاعات",
        mega_t_col2_1: "برنامه سیریوس گلوبال",
        mega_t_col2_2: "آموزشگاه‌های زبان آلمانی",
        mega_t_col2_3: "معادلسازی مدرک پرستاری",
        mega_t_col2_4: "کمپ سیریوس و اسکان",
        mega_t_col2_5: "سوالات متداول",
        mega_t_col3_title: "ثبت درخواست",
        mega_t_col3_desc: "آیا آماده کار در آلمان هستید؟",
        mega_t_col3_btn: "همین حالا درخواست دهید",
        mega_t_sidebar_title: "چگونه می‌توانیم کمک کنیم؟",
        mega_t_sidebar_sub: "مشاور اختصاصی سیریوس",
        mega_t_sidebar_team: "تیم مشاوره سیریوس",
        mega_t_sidebar_link: "اطلاعات متخصصین",
        
        mega_e_col1_title: "بهداشت و درمان",
        mega_e_col1_1: "پرستاران بخش‌های ویژه",
        mega_e_col1_2: "اتاق عمل و بیهوشی",
        mega_e_col1_3: "رادیولوژی و تکنیسین‌های MTR",
        mega_e_col1_4: "پزشکان بیمارستان",
        mega_e_col2_title: "خدمات سازمانی ما",
        mega_e_col2_1: "جذب نیروهای متخصص",
        mega_e_col2_2: "کارگاه‌های بین فرهنگی",
        mega_e_col2_3: "خدمات ویزا و معادلسازی",
        mega_e_col2_4: "توظیف اخلاقی و عادلانه",
        mega_e_col3_title: "مشاوره کارفرمایان",
        mega_e_col3_desc: "به دنبال جذب متخصص هستید؟",
        mega_e_col3_btn: "درخواست مشاوره",
        mega_e_sidebar_title: "جذب نیروی انسانی",
        mega_e_sidebar_sub: "دفتر مرکزی آلمان",
        
        mega_a_col1_title: "شرکت ما",
        mega_a_col1_1: "چشم‌انداز و ماموریت",
        mega_a_col1_2: "دفاتر اسن و برلین",
        mega_a_col2_title: "کیفیت و اخلاق",
        mega_a_col2_1: "استخدام اخلاقی",
        mega_a_col2_2: "مطبوعات و رسانه‌ها",
        mega_a_col3_title: "ارتباط با ما",
        mega_a_col3_desc: "مستقیماً با ما در تماس باشید.",
        mega_a_col3_btn: "صفحه تماس",
        mega_a_sidebar_title: "دفتر مرکزی اسن",
        mega_a_sidebar_desc: "Katernberger Str. 107, 45327 Essen, Germany",
        
        header_cta: "همین حالا درخواست دهید",
        badge_1_sub: "متخصص مستقر شده در آلمان",
        badge_2_sub: "موفقیت ویزا و معادلسازی",
        top_address: "Katernberger Str. 107, 45327 Essen, Germany",
        
        hero_tag_candidate: `<i class="fa-solid fa-certificate" aria-hidden="true"></i> مسیر شغلی تایید شده در آلمان`,
        hero_title_candidate: `پل بین‌المللی شما به سوی <span class="highlight">شغل و زندگی</span> در آلمان`,
        hero_desc_candidate: `سیریوس گلوبال متخصصان بهداشت و درمان و پزشکان را به بیمارستان‌های برجسته آلمان متصل می‌کند. از آموزش زبان تا معادلسازی و اسکان.`,
        
        hero_tag_employer: `<i class="fa-solid fa-building-hospital" aria-hidden="true"></i> راهکارهای جذب کادر درمان`,
        hero_title_employer: `نیروی متخصص بین‌المللی <span class="highlight">با استخدام اخلاقی و عادلانه</span>`,
        hero_desc_employer: `ما نیاز بیمارستان‌های آلمان را به صورت پایدار و بر اساس استانداردهای اخلاقی بین‌المللی تامین می‌کنیم.`,
        
        cta_wizard: `<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> شروع ارزیابی اولیه`,
        cta_jobs: `<i class="fa-solid fa-briefcase" aria-hidden="true"></i> مشاهده فرصت‌های شغلی`,
        cta_consulting: `<i class="fa-solid fa-calendar-days" aria-hidden="true"></i> درخواست مشاوره کارفرما`,
        
        section_wizard_tag: `<i class="fa-solid fa-sliders" aria-hidden="true"></i> ارزیابی شغلی`,
        section_wizard_title: `تست ارزیابی اولیه کار در آلمان`,
        section_wizard_subtitle: `رزومه خود را در ۳ گام سریع ارزیابی کرده و بهترین مسیر سیریوس را انتخاب کنید.`,
        
        section_services_tag: `<i class="fa-solid fa-cubes-stacked" aria-hidden="true"></i> خدمات یکپارچه`,
        section_services_title: `اکوسیستم سیریوس <span>راهکارهای جامع صفر تا صد</span>`,
        section_services_subtitle: `دوره‌های زبان، معادلسازی مدرک، خدمات مهاجرت و کاریابی یکجا.`,
        
        section_reels_tag: `<i class="fa-brands fa-instagram" aria-hidden="true"></i> ویدیوها و داستان‌های موفقیت`,
        section_reels_title: `تجارب واقعی <span>و داستان‌های موفقیت</span>`,
        section_reels_subtitle: `داستان‌های واقعی پزشکان و پرستاران ما را که کار خود را در آلمان آغاز کرده‌اند ببینید.`,
        
        stat_candidates: "متقاضی دریافت مشاوره",
        stat_placed: "متخصص مستقر شده در آلمان",
        stat_hospitals: "بیمارستان و کلینیک طرف قرارداد",
        stat_satisfaction: "میزان رضایت متقاضیان و کارفرمایان",
        
        section_events_tag: `<i class="fa-solid fa-people-group" aria-hidden="true"></i> رویدادهای گروهی`,
        section_events_title: `رشد دسته‌جمعی <span>و لحظات خوش</span>`,
        section_events_subtitle: `تصاویری از رویدادهای ورزشی، فرهنگی و اجتماعی ما با متقاضیان و تیم سیریوس.`,
        event_1_badge: "رویداد ورزشی",
        event_1_title: "روز پیلاتس و تندرستی",
        event_1_desc: "سرمایه‌گذاری بر سلامتی جسمی و روحی به عنوان یک تیم.",
        event_2_badge: "تور فرهنگی",
        event_2_title: "تور فرهنگی پاریس",
        event_2_desc: "سفری فراموش نشدنی به پاریس همراه متقاضیان و تیم سیریوس.",
        event_3_badge: "دیدار دوستانه",
        event_3_title: "دورهمی صبحانه",
        event_3_desc: "آشنایی و شبکه‌سازی در یک محیط صمیمی.",
        
        footer_brand_desc: "سیریوس گلوبال – شریک معتبر شما در تامین نیروی متخصص بین‌المللی و آکادمی زبان در اسن و برلین.",
        footer_services_title: "خدمات",
        footer_legal_title: "قوانین و مقررات",
        footer_contact_title: "دفتر مرکزی اسن",
        footer_rights: "© 2026 تمامی حقوق برای Sirius Global GmbH محفوظ است."
    }
};

/* Dil adresleri (09.12): TR kökte, DE /de/, EN /en/ statik sayfalar. FR/AR/FA kök sayfada anlık çeviri. */
function dilSayfasinaGit(lang) {
    const STATIK = { tr: '', de: 'de/', en: 'en/', fr: 'fr/', ar: 'ar/', fa: 'fa/' };
    const pl = document.documentElement.getAttribute('data-sayfa-dil') || 'tr';
    if (lang === pl) return false;
    if (!(lang in STATIK)) return false;
    const parts = location.pathname.split('/');
    const file = parts.pop();
    if (pl !== 'tr') parts.pop();                         // 'de' / 'en' klasörünü çıkar
    localStorage.setItem('sirius_lang', lang);
    location.href = parts.join('/') + '/' + (STATIK[lang] || '') + file + location.hash;
    return true;
}

function initLanguageSwitcher() {
    const langBtns = document.querySelectorAll('.lang-btn, .lang-option-btn');
    
    langBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const targetBtn = e.target.closest('.lang-btn, .lang-option-btn');
            if (targetBtn) {
                const selectedLang = targetBtn.dataset.lang;
                if (selectedLang && dilSayfasinaGit(selectedLang)) return;
                if (selectedLang) {
                    switchLanguage(selectedLang);
                }
            }
        });
    });

    // Load saved language on init
    switchLanguage(currentLang, false);
}

function switchLanguage(lang, notify = true) {
    if (!translations[lang]) return;

    currentLang = lang;
    localStorage.setItem('sirius_lang', lang);
    document.documentElement.lang = lang;

    // Handle RTL / LTR direction for Arabic and Persian/Farsi
    if (lang === 'ar' || lang === 'fa') {
        document.documentElement.dir = 'rtl';
    } else {
        document.documentElement.dir = 'ltr';
    }

    // Update active state and current language label in dropdown button
    const langBtns = document.querySelectorAll('.lang-btn, .lang-option-btn');
    langBtns.forEach(b => {
        if (b.dataset.lang === lang) {
            b.classList.add('active');
        } else {
            b.classList.remove('active');
        }
    });

    const langLabels = {
        tr: '🇹🇷 TR',
        en: '🇬🇧 EN',
        de: '🇩🇪 DE',
        fr: '🇫🇷 FR',
        ar: '🇸🇦 AR',
        fa: '🇮🇷 FA'
    };

    const currentLangLabel = document.getElementById('current-lang-label');
    if (currentLangLabel && langLabels[lang]) {
        currentLangLabel.innerHTML = `<span class="flag-icon">${langLabels[lang].split(' ')[0]}</span> ${langLabels[lang].split(' ')[1]} <i class="fa-solid fa-chevron-down" style="font-size: 0.72rem; margin-left: 2px;"></i>`;
    }

    const dict = translations[lang];

    // 1. Perspective buttons
    const candidateBtn = document.getElementById('btn-perspective-candidate');
    const employerBtn = document.getElementById('btn-perspective-employer');
    if (candidateBtn) candidateBtn.textContent = dict.btn_candidate;
    if (employerBtn) employerBtn.textContent = dict.btn_employer;

    // 2. Hero Section
    const heroTag = document.getElementById('hero-tag');
    const heroTitle = document.getElementById('hero-title');
    const heroDesc = document.getElementById('hero-desc');
    const primaryCta = document.getElementById('hero-primary-cta');
    const secondaryCta = document.getElementById('hero-secondary-cta');

    if (heroTag) {
        heroTag.innerHTML = currentMode === 'candidate' ? dict.hero_tag_candidate : dict.hero_tag_employer;
    }
    if (heroTitle) {
        heroTitle.innerHTML = currentMode === 'candidate' ? dict.hero_title_candidate : dict.hero_title_employer;
    }
    if (heroDesc) {
        heroDesc.textContent = currentMode === 'candidate' ? dict.hero_desc_candidate : dict.hero_desc_employer;
    }
    if (primaryCta && currentMode === 'candidate') {
        primaryCta.innerHTML = dict.cta_wizard;
    } else if (primaryCta && currentMode === 'employer') {
        primaryCta.innerHTML = dict.cta_consulting;
    }
    if (secondaryCta) {
        secondaryCta.innerHTML = dict.cta_jobs;
    }

    // 3. Navigation Links
    const navLinks = document.querySelectorAll('.nav-link');
    const isTranslatable = (key, text) => {
        text = text.trim();
        for (const langKey in translations) {
            if (translations[langKey][key] === text) return true;
        }
        return false;
    };

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        const text = link.textContent;
        
        if ((href === 'index.html' || href === './') && isTranslatable('nav_home', text)) link.textContent = dict.nav_home;
        if (href === 'hakkimizda.html' && isTranslatable('nav_about', text)) link.textContent = dict.nav_about;
        if (href === 'sirius-medicare.html' && isTranslatable('nav_medicare', text)) link.textContent = dict.nav_medicare;
        if (href === 'hekim-ve-dis-hekimleri.html' && isTranslatable('mega_t_col1_1', text)) link.textContent = dict.mega_t_col1_1;
        if (href === 'saglik-personeli.html' && isTranslatable('mega_t_col1_2', text)) link.textContent = dict.mega_t_col1_2;
        if (href === 'mesleki-egitim-ausbildung.html' && isTranslatable('mega_t_col1_3', text)) link.textContent = dict.mega_t_col1_3;
        if (href === 'lojistik.html' && isTranslatable('mega_t_col1_4', text)) link.textContent = dict.mega_t_col1_4;
        if (href === 'sirius-akademi.html' && isTranslatable('nav_academy', text)) link.textContent = dict.nav_academy;
        if (href === 'isverenler-icin.html' && isTranslatable('nav_employers', text)) link.textContent = dict.nav_employers;
        if (href === 'kariyer-firsatlari.html' && isTranslatable('nav_jobs', text)) link.textContent = dict.nav_jobs;
        if (href === 'iletisim.html' && isTranslatable('nav_contact', text)) link.textContent = dict.nav_contact;
    });

    // 3b. Mega Menu Trigger Buttons
    const megaTriggers = document.querySelectorAll('.mega-trigger-btn');
    if (megaTriggers.length >= 3) {
        megaTriggers[0].innerHTML = dict.mega_talents + ' <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>';
        megaTriggers[1].innerHTML = dict.mega_employers + ' <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>';
        megaTriggers[2].innerHTML = dict.mega_about + ' <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>';
    }

    // 3c. Mega Panel 1 - Talents
    const megaPanelTalents = document.getElementById('mega-panel-talents');
    if (megaPanelTalents) {
        const cols = megaPanelTalents.querySelectorAll('.mega-column-title');
        const links = megaPanelTalents.querySelectorAll('.mega-links-list');
        if (cols[0]) cols[0].textContent = dict.mega_t_col1_title;
        if (cols[1]) cols[1].textContent = dict.mega_t_col2_title;
        if (cols[2]) cols[2].textContent = dict.mega_t_col3_title;
        // Column 1 links
        if (links[0]) {
            // Bağlantıya göre çevir (2026-12-04: menü 6 kaleme çıktı, sıra yerine href kullanılıyor)
            const col1Keys = {
                'hekim-ve-dis-hekimleri.html': 'mega_t_col1_1',
                'saglik-personeli.html': 'mega_t_col1_2',
                'sirius-saglik-meslekleri.html': 'mega_t_col1_5',
                'mesleki-egitim-ausbildung.html': 'mega_t_col1_3',
                'lojistik.html': 'mega_t_col1_4',
                'dil-kurslari.html': 'mega_t_col1_6'
            };
            links[0].querySelectorAll('a').forEach(a => {
                const key = col1Keys[a.getAttribute('href')];
                if (key && dict[key]) a.textContent = dict[key];
            });
        }
        // Column 2 links (Custom structure, removed dynamic translation for now)
        if (links[1]) {
            // No overwrite for new nested structure
        }
        // Column 3 description & button
        const col3Desc = megaPanelTalents.querySelectorAll('.mega-panel-inner > div')[2];
        if (col3Desc) {
            const p = col3Desc.querySelector('p');
            const btn = col3Desc.querySelector('.btn');
            if (p) p.textContent = dict.mega_t_col3_desc;
            if (btn) btn.innerHTML = '<i class="fa-regular fa-face-smile" aria-hidden="true"></i> ' + dict.mega_t_col3_btn;
        }
        // Sidebar
        const sidebar = megaPanelTalents.querySelector('.mega-sidebar-box');
        if (sidebar) {
            const sTitle = sidebar.querySelector('.mega-sidebar-title');
            if (sTitle) sTitle.textContent = dict.mega_t_sidebar_title;
            const sSub = sidebar.querySelectorAll('div[style]');
            if (sSub.length > 0) {
                for (const el of sSub) {
                    if (el.textContent.trim() && el.style.fontSize === '0.8rem') {
                        el.textContent = dict.mega_t_sidebar_sub;
                        break;
                    }
                }
            }
            const sTeam = sidebar.querySelector('div[style*="font-weight: 700"][style*="color: var(--text-primary)"]');
            if (sTeam) sTeam.textContent = dict.mega_t_sidebar_team;
            const sLink = sidebar.querySelector('a[href="kariyer-firsatlari.html"]');
            if (sLink) sLink.innerHTML = '&gt; ' + dict.mega_t_sidebar_link;
        }
    }

    // 3d. Mega Panel 2 - Employers
    const megaPanelEmployers = document.getElementById('mega-panel-employers');
    if (megaPanelEmployers) {
        const cols = megaPanelEmployers.querySelectorAll('.mega-column-title');
        const links = megaPanelEmployers.querySelectorAll('.mega-links-list');
        if (cols[0]) cols[0].textContent = dict.mega_e_col1_title;
        if (cols[1]) cols[1].textContent = dict.mega_e_col2_title;
        if (cols[2]) cols[2].textContent = dict.mega_e_col3_title;
        // Column 1 links (Custom structure, removed dynamic translation for now)
        if (links[0]) {
            // No overwrite for new custom list
        }
        // Column 2 links (Custom structure, removed dynamic translation for now)
        if (links[1]) {
            // No overwrite for new custom list
        }
        // Column 3 description & button
        const col3Desc = megaPanelEmployers.querySelectorAll('.mega-panel-inner > div')[2];
        if (col3Desc) {
            const p = col3Desc.querySelector('p');
            const btn = col3Desc.querySelector('.btn');
            if (p) p.textContent = dict.mega_e_col3_desc;
            if (btn) btn.innerHTML = '<i class="fa-solid fa-calendar-check" aria-hidden="true"></i> ' + dict.mega_e_col3_btn;
        }
        // Sidebar
        const sidebar = megaPanelEmployers.querySelector('.mega-sidebar-box');
        if (sidebar) {
            const sTitle = sidebar.querySelector('.mega-sidebar-title');
            if (sTitle) sTitle.textContent = dict.mega_e_sidebar_title;
            const sSub = sidebar.querySelectorAll('div[style]');
            if (sSub.length > 0) {
                for (const el of sSub) {
                    if (el.textContent.trim() && el.style.fontSize === '0.8rem') {
                        el.textContent = dict.mega_e_sidebar_sub;
                        break;
                    }
                }
            }
        }
    }

    // 3e. Mega Panel 3 - About
    const megaPanelAbout = document.getElementById('mega-panel-about');
    if (megaPanelAbout) {
        const cols = megaPanelAbout.querySelectorAll('.mega-column-title');
        const links = megaPanelAbout.querySelectorAll('.mega-links-list');
        if (cols[0]) cols[0].textContent = dict.mega_a_col1_title;
        if (cols[1]) cols[1].textContent = dict.mega_a_col2_title;
        if (cols[2]) cols[2].textContent = dict.mega_a_col3_title;
        // Column 1 links
        if (links[0]) {
            const items = links[0].querySelectorAll('a');
            if (items[0]) items[0].textContent = dict.mega_a_col1_1;
            if (items[1]) items[1].textContent = dict.mega_a_col1_2;
        }
        // Column 2 links
        if (links[1]) {
            const items = links[1].querySelectorAll('a');
            if (items[0]) items[0].textContent = dict.mega_a_col2_1;
            if (items[1]) items[1].textContent = dict.mega_a_col2_2;
        }
        // Column 3 description & button
        const col3Divs = megaPanelAbout.querySelectorAll('.mega-panel-inner > div');
        if (col3Divs[2]) {
            const p = col3Divs[2].querySelector('p');
            const btn = col3Divs[2].querySelector('.btn');
            if (p) p.textContent = dict.mega_a_col3_desc;
            if (btn) btn.textContent = dict.mega_a_col3_btn;
        }
        // Sidebar
        const sidebar = megaPanelAbout.querySelector('.mega-sidebar-box');
        if (sidebar) {
            const sTitle = sidebar.querySelector('.mega-sidebar-title');
            const sDesc = sidebar.querySelector('.mega-sidebar-desc');
            if (sTitle) sTitle.textContent = dict.mega_a_sidebar_title;
            if (sDesc) sDesc.textContent = dict.mega_a_sidebar_desc;
        }
    }

    // 3f. Header CTA Button
    // (08.12) Başvur butonu artık burada değiştirilmiyor; metnini i18n-ortak.js çeviriyor (eski kod gülen yüz ikonu ekliyordu)

    // 3g. Floating Badges on Hero
    const badge1Sub = document.getElementById('floating-badge-1-sub');
    const badge2Sub = document.getElementById('floating-badge-2-sub');
    if (badge1Sub) badge1Sub.textContent = dict.badge_1_sub;
    if (badge2Sub) badge2Sub.textContent = dict.badge_2_sub;

    // 3h. Top Bar Address
    const topAddressLink = document.querySelector('.top-contact-item[href*="maps"]');
    if (topAddressLink) {
        topAddressLink.innerHTML = '<i class="fa-solid fa-location-dot" aria-hidden="true"></i> ' + dict.top_address;
    }

    // 4. Wizard & Reels Sections
    const wizardSection = document.getElementById('wizard-section');
    if (wizardSection) {
        const tag = wizardSection.querySelector('.section-tag');
        const title = wizardSection.querySelector('.section-title');
        const sub = wizardSection.querySelector('.section-subtitle');
        if (tag) tag.innerHTML = dict.section_wizard_tag;
        if (title) title.innerHTML = dict.section_wizard_title;
        if (sub) sub.textContent = dict.section_wizard_subtitle;
    }

    const reelsSection = document.getElementById('instagram-reels-section');
    if (reelsSection) {
        const tag = reelsSection.querySelector('.section-tag');
        const title = reelsSection.querySelector('.section-title');
        const sub = reelsSection.querySelector('.section-subtitle');
        if (tag) tag.innerHTML = dict.section_reels_tag;
        if (title) title.innerHTML = dict.section_reels_title;
        if (sub) sub.textContent = dict.section_reels_subtitle;
    }

    // 4b. Events Section
    const eventsSection = document.getElementById('events-section');
    if (eventsSection) {
        const tag = document.getElementById('events-tag');
        const title = document.getElementById('events-title');
        const sub = document.getElementById('events-subtitle');
        if (tag) tag.innerHTML = dict.section_events_tag;
        if (title) title.innerHTML = dict.section_events_title;
        if (sub) sub.textContent = dict.section_events_subtitle;

        const eventCards = eventsSection.querySelectorAll('.event-card');
        const eventKeys = [
            { badge: 'event_1_badge', title: 'event_1_title', desc: 'event_1_desc', icon: '<i class="fa-solid fa-dumbbell" aria-hidden="true"></i>' },
            { badge: 'event_2_badge', title: 'event_2_title', desc: 'event_2_desc', icon: '<i class="fa-solid fa-plane" aria-hidden="true"></i>' },
            { badge: 'event_3_badge', title: 'event_3_title', desc: 'event_3_desc', icon: '<i class="fa-solid fa-mug-hot" aria-hidden="true"></i>' }
        ];
        eventCards.forEach((card, i) => {
            if (eventKeys[i]) {
                const h3 = card.querySelector('.event-card-title');
                const p = card.querySelector('.event-card-desc');
                const badge = card.querySelector('span[style*="border-radius: 99px"]');
                if (h3) h3.textContent = dict[eventKeys[i].title];
                if (p) p.textContent = dict[eventKeys[i].desc];
                if (badge) badge.innerHTML = eventKeys[i].icon + ' ' + dict[eventKeys[i].badge];
            }
        });
    }

    // 5. Stat Labels
    const statBoxes = document.querySelectorAll('.stat-box');
    if (statBoxes.length >= 4) {
        const labels = statBoxes[0].querySelector('.stat-label');
        if (labels) labels.textContent = dict.stat_candidates;
        const l2 = statBoxes[1].querySelector('.stat-label');
        if (l2) l2.textContent = dict.stat_placed;
        const l3 = statBoxes[2].querySelector('.stat-label');
        if (l3) l3.textContent = dict.stat_hospitals;
        const l4 = statBoxes[3].querySelector('.stat-label');
        if (l4) l4.textContent = dict.stat_satisfaction;
    }

    // 6. Footer
    // (08.12) Footer artık burada değiştirilmiyor; metinlerini i18n-ortak.js çeviriyor (eski sözlükte 'Essen ve Berlin' vardı)

    // 7. Universal data-i18n Automatic Element Translation Loop
    const i18nElements = document.querySelectorAll('[data-i18n]');
    i18nElements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (key && dict[key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = dict[key];
            } else if (dict[key].includes('<') && dict[key].includes('>')) {
                el.innerHTML = dict[key];
            } else {
                el.textContent = dict[key];
            }
        }
    });

    if (notify) {
        const toastMessages = {
            tr: `Dil değiştirildi: Türkçe`,
            de: `Sprache gewechselt: Deutsch`,
            en: `Language changed: English`
        };
        showToast((SIRIUS_UI[lang] || {}).lang || toastMessages[lang] || `Language: ${lang.toUpperCase()}`);
    }
}

/* ==========================================
   DSGVO / GDPR COOKIE CONSENT BANNER
   ========================================== */
/* Takip araçları (10.12): yalnızca "Kabul et" sonrası yüklenir (DSGVO Md. 6/1 a, TDDDG § 25/1).
   Eski 'sirius_cookie_consent' kaydı takip yokken verildiği için geçersiz; herkese bant yeniden sorulur. */
const SIRIUS_TAKIP = {
    metaPixel: '1803571027304733',   // Sirius Meta Pixel
    gtm: 'GTM-KWCHK832',              // Sirius Google etiketi (Google Ads AW-18627211816'ya bağlı) – yalnız onaydan sonra yüklenir
    adsLeadSendTo: 'AW-18627211816/Eom6CKmVj80dEKjkkrJF', // Google Ads dönüşümü "Site formu - başvuru" (15.12)
    ga4: 'G-7NZVET60RG',              // Google Analytics 4 "siriusglobal.de" (hesap Sirius Global GmbH, 16.12) – yalnız onaydan sonra
    googleAds: '',                    // Google Ads etiket kimliği (AW-XXXXXXXXX) – hesap açılınca
    googleAdsLead: ''                 // Google Ads "Lead" dönüşüm etiketi (AW-.../xxxx sonrası kısım)
};
const SIRIUS_ONAY_KEY = 'sirius_consent_v2';
function siriusOnay() { try { return localStorage.getItem(SIRIUS_ONAY_KEY); } catch (e) { return null; } }
function siriusBotMu() {
    return !!(window.__SIRIUS_RENDER || navigator.webdriver ||
        /bot|crawl|spider|slurp|google|bing|yandex|baidu|duckduck|facebookexternal|lighthouse|headless|preview/i.test(navigator.userAgent));
}
function siriusTakipYukle() {
    if (window.__siriusTakip || siriusOnay() !== 'all' || siriusBotMu()) return;
    window.__siriusTakip = true;
    const T = SIRIUS_TAKIP;
    if (T.metaPixel) {
        !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', T.metaPixel);
        fbq('track', 'PageView');
    }
    if (T.gtm) {
        window.dataLayer = window.dataLayer || [];
        window.gtag = window.gtag || function () { dataLayer.push(arguments); };
        gtag('consent', 'default', { ad_storage: 'granted', analytics_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted' });
        dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
        const g = document.createElement('script'); g.async = true;
        g.src = 'https://www.googletagmanager.com/gtm.js?id=' + T.gtm;
        document.head.appendChild(g);
    }
    if (T.ga4 || T.googleAds) {
        window.dataLayer = window.dataLayer || [];
        window.gtag = function () { dataLayer.push(arguments); };
        gtag('consent', 'default', { ad_storage: 'granted', analytics_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted' });
        const sc = document.createElement('script'); sc.async = true;
        sc.src = 'https://www.googletagmanager.com/gtag/js?id=' + (T.ga4 || T.googleAds);
        document.head.appendChild(sc);
        gtag('js', new Date());
        if (T.ga4) gtag('config', T.ga4);
        if (T.googleAds) gtag('config', T.googleAds);
    }
}
/* Olaylar: Lead = form gönderildi, Contact = telefon/e-posta bağlantısı tıklandı (form içeriği gönderilmez) */
function siriusOlay(ad, veri) {
    if (siriusOnay() !== 'all' || !window.__siriusTakip) return;
    const T = SIRIUS_TAKIP;
    try {
        if (window.fbq) fbq('track', ad, veri || {});
        /* GTM tetikleyicileri için: Özel etkinlik adı "generate_lead" (form) / "contact" (tel/e-posta tıklaması) */
        if (T.gtm && window.dataLayer) dataLayer.push({ event: ad === 'Lead' ? 'generate_lead' : (ad === 'Contact' ? 'contact' : ad) });
        if (ad === 'Lead' && T.adsLeadSendTo && window.gtag) gtag('event', 'conversion', { send_to: T.adsLeadSendTo });
        if (window.gtag) {
            if (ad === 'Lead') {
                gtag('event', 'generate_lead', veri || {});
                if (T.googleAds && T.googleAdsLead) gtag('event', 'conversion', { send_to: T.googleAds + '/' + T.googleAdsLead });
            } else if (ad === 'Contact') gtag('event', 'contact', veri || {});
        }
    } catch (e) {}
}
function siriusTakipSil() {   // onay geri alınınca takip çerezlerini sil
    const host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').map(c => c.split('=')[0].trim())
        .filter(n => /^(_fbp|_fbc|_ga|_ga_.*|_gid|_gcl_.*)$/.test(n))
        .forEach(n => ['', host, '.' + host].forEach(d =>
            document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '')));
}

function initCookieBanner() {
    if (!siriusOnay()) {
        showCookieBanner();
    }
    siriusTakipYukle();
    document.addEventListener('click', (e) => {
        const a = e.target.closest && e.target.closest('a[href^="tel:"], a[href^="mailto:"]');
        if (a) siriusOlay('Contact', { content_name: a.getAttribute('href').startsWith('tel:') ? 'telefon' : 'e-posta' });
    });

    document.addEventListener('click', (e) => {
        if (e.target && (e.target.id === 'footer-cookie-trigger' || e.target.closest('#footer-cookie-trigger, .cookie-ayar-ac'))) {
            e.preventDefault();
            showCookieBanner(true);
        }
    });
}

function showCookieBanner(force = false) {
    let banner = document.getElementById('sirius-cookie-banner');
    if (!banner) {
        banner = document.createElement('div');
        banner.id = 'sirius-cookie-banner';
        banner.className = 'cookie-banner-overlay';
        banner.setAttribute('role', 'dialog');
        banner.setAttribute('aria-label', siriusUI('ck_title'));
        
        banner.innerHTML = `
            <div class="container cookie-banner-inner">
                <div class="cookie-text">
                    <strong><i class="fa-solid fa-cookie-bite" style="color: var(--brand-orange);" aria-hidden="true"></i> <span class="ck-title">${siriusUI('ck_title')}</span></strong><br>
                    <span class="ck-text">${siriusUI('ck_text')}</span>
                </div>
                <div class="cookie-actions">
                    <button class="btn btn-orange" style="padding: 10px 22px; font-size: 0.88rem;" id="btn-cookie-essential" type="button">${siriusUI('ck_ess')}</button>
                    <button class="btn btn-orange" style="padding: 10px 22px; font-size: 0.88rem;" id="btn-cookie-accept" type="button">${siriusUI('ck_all')}</button>
                </div>
            </div>
        `;

        document.body.appendChild(banner);
        // dil değişince bant metnini güncelle (dinleyici bir kez eklenir)
        if (!window.__ckDinleyici) { window.__ckDinleyici = true;
        document.addEventListener('click', (e) => {
            const banner = document.getElementById('sirius-cookie-banner');
            if (!banner) return;
            const b = e.target.closest && e.target.closest('.lang-btn, .lang-option-btn');
            if (!b) return;
            setTimeout(() => {
                banner.querySelector('.ck-title').textContent = siriusUI('ck_title');
                banner.querySelector('.ck-text').innerHTML = siriusUI('ck_text');
                banner.querySelector('#btn-cookie-essential').textContent = siriusUI('ck_ess');
                banner.querySelector('#btn-cookie-accept').textContent = siriusUI('ck_all');
                banner.setAttribute('aria-label', siriusUI('ck_title'));
            }, 0);
        }); }

        document.getElementById('btn-cookie-accept')?.addEventListener('click', () => {
            localStorage.setItem(SIRIUS_ONAY_KEY, 'all');
            banner.remove();
            siriusTakipYukle();
            showToast(siriusUI('ck_saved'));
        });

        document.getElementById('btn-cookie-essential')?.addEventListener('click', () => {
            const oncekiTam = siriusOnay() === 'all';
            localStorage.setItem(SIRIUS_ONAY_KEY, 'essential');
            banner.remove();
            showToast(siriusUI('ck_essok'));
            if (oncekiTam) { siriusTakipSil(); if (window.__siriusTakip) setTimeout(() => location.reload(), 1200); }
        });
    }
}

/* ==========================================
   MEGA MENU INTERACTION (Click & Hover Support)
   ========================================== */
function initMegaMenu() {
    const triggerItems = document.querySelectorAll('.mega-trigger-item');

    triggerItems.forEach(item => {
        const btn = item.querySelector('.mega-trigger-btn');
        const panel = item.querySelector('.mega-dropdown-panel');

        if (btn && panel) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();

                triggerItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('open');
                        const otherPanel = otherItem.querySelector('.mega-dropdown-panel');
                        if (otherPanel) otherPanel.classList.remove('active');
                    }
                });

                item.classList.toggle('open');
                panel.classList.toggle('active');
            });
        }
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.mega-trigger-item')) {
            triggerItems.forEach(item => {
                item.classList.remove('open');
                const panel = item.querySelector('.mega-dropdown-panel');
                if (panel) panel.classList.remove('active');
            });
        }
    });
}

/* ==========================================
   1. DUAL PERSPECTIVE SWITCHER
   ========================================== */
let currentMode = 'candidate';

function initPerspectiveSwitcher() {
    const candidateBtn = document.getElementById('btn-perspective-candidate');
    const employerBtn = document.getElementById('btn-perspective-employer');

    if (candidateBtn && employerBtn) {
        candidateBtn.addEventListener('click', () => switchPerspective('candidate'));
        employerBtn.addEventListener('click', () => switchPerspective('employer'));
    }
}

function switchPerspective(mode) {
    currentMode = mode;
    const candidateBtn = document.getElementById('btn-perspective-candidate');
    const employerBtn = document.getElementById('btn-perspective-employer');
    const dict = translations[currentLang] || translations.tr;

    if (mode === 'candidate') {
        if (candidateBtn) candidateBtn.classList.add('active');
        if (employerBtn) employerBtn.classList.remove('active');
        switchLanguage(currentLang, false);
    } else {
        if (employerBtn) employerBtn.classList.add('active');
        if (candidateBtn) candidateBtn.classList.remove('active');
        switchLanguage(currentLang, false);
    }
}

/* ==========================================
   3. INTERACTIVE CAREER ELIGIBILITY WIZARD
   ========================================== */
let wizardData = { profession: '', germanLevel: '', goal: '' };

function initEligibilityWizard() {
    const optionCards = document.querySelectorAll('.wizard-option-card');
    const nextBtn = document.getElementById('wizard-next-btn');
    const prevBtn = document.getElementById('wizard-prev-btn');

    let currentStep = 1;

    optionCards.forEach(card => {
        card.addEventListener('click', function() {
            const step = this.dataset.step;
            const value = this.dataset.value;

            const siblings = this.parentElement.querySelectorAll('.wizard-option-card');
            siblings.forEach(s => s.classList.remove('selected'));

            this.classList.add('selected');

            if (step === '1') wizardData.profession = value;
            if (step === '2') wizardData.germanLevel = value;
            if (step === '3') wizardData.goal = value;
        });
    });

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (currentStep < 3) {
                document.getElementById(`wizard-step-${currentStep}`).style.display = 'none';
                document.querySelector(`.step-node[data-step="${currentStep}"]`).classList.add('completed');
                currentStep++;
                document.getElementById(`wizard-step-${currentStep}`).style.display = 'block';
                document.querySelector(`.step-node[data-step="${currentStep}"]`).classList.add('active');
                if (prevBtn) prevBtn.style.display = 'inline-flex';
                if (currentStep === 3) nextBtn.textContent = currentLang === 'de' ? 'Ergebnis anzeigen' : (currentLang === 'en' ? 'Show Result' : 'Sonucu Gör');
            } else {
                showWizardResult();
            }
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentStep > 1) {
                document.getElementById(`wizard-step-${currentStep}`).style.display = 'none';
                document.querySelector(`.step-node[data-step="${currentStep}"]`).classList.remove('active');
                currentStep--;
                document.getElementById(`wizard-step-${currentStep}`).style.display = 'block';
                if (currentStep === 1) prevBtn.style.display = 'none';
                nextBtn.textContent = currentLang === 'de' ? 'Weiter' : (currentLang === 'en' ? 'Next' : 'İleri');
            }
        });
    }
}

function showWizardResult() {
    const wizardBody = document.getElementById('wizard-body');
    if (!wizardBody) return;

    let recTitle = "Tebrikler! Almanya Kariyer Yolculuğunuz İçin Tam Uyumlu Bir Profildesiniz.";
    let recDesc = "Sirius Medicare ve Sirius Akademi programlarımız ile Almanca dil eğitiminiz, denkliğiniz ve Almanya'da doğrudan klinik/hastane yerleşiminiz garantili olarak planlanabilir.";

    if (currentLang === 'de') {
        recTitle = "Herzlichen Glückwunsch! Ihr Profil ist ideal für eine Karriere in Deutschland.";
        recDesc = "Mit Sirius Medicare und der Sirius Akademie planen wir Ihren Sprachkurs, die Anerkennung und Ihre direkte Anstellung an deutschen Kliniken.";
    } else if (currentLang === 'en') {
        recTitle = "Congratulations! Your profile is eligible for a healthcare career in Germany.";
        recDesc = "Through Sirius Medicare and Sirius Academy, we arrange your German language training, diploma recognition, and direct hospital placement.";
    }

    wizardBody.innerHTML = `
        <div style="text-align: center; padding: 20px 0;">
            <div style="width: 70px; height: 70px; background: rgba(0, 176, 234, 0.1); color: var(--brand-orange); border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 2.2rem; margin-bottom: 20px;">✓</div>
            <h3 style="font-size: 1.8rem; margin-bottom: 12px; color: var(--text-primary);">${recTitle}</h3>
            <p style="color: var(--text-secondary); font-size: 1.1rem; max-width: 600px; margin: 0 auto 30px;">${recDesc}</p>
            <button class="btn btn-orange" onclick="openModal('candidate', '${wizardData.profession}')">${currentLang === 'de' ? 'Jetzt beraten lassen' : (currentLang === 'en' ? 'Consult Advisor Now' : 'Hemen Danışmanla Görüşün')}</button>
        </div>
    `;
}

/* ==========================================
   4. COURSE EXPLORER
   ========================================== */
function initCourseExplorer() {
    const tabBtns = document.querySelectorAll('.course-tab-btn');
    const courseCards = document.querySelectorAll('.course-card');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const filter = this.dataset.filter;

            courseCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

/* ==========================================
   5. GERMANY JOB BOARD
   ========================================== */
function initJobBoard() {
    document.addEventListener('click', (e) => {
        if (e.target && e.target.classList.contains('btn-job-apply')) {
            const role = e.target.dataset.role || 'Genel Başvuru';
            openModal('candidate', role);
        }
    });
}

/* ==========================================
   6. ANIMATED COUNTERS
   ========================================== */
function initCounterAnimations() {
    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.dataset.target, 10) || 0;
                    let current = 0;
                    const step = Math.max(1, Math.ceil(target / 40));
                    const timer = setInterval(() => {
                        current += step;
                        if (current >= target) {
                            stat.textContent = target.toLocaleString() + (stat.dataset.suffix || '');
                            clearInterval(timer);
                        } else {
                            stat.textContent = current.toLocaleString() + (stat.dataset.suffix || '');
                        }
                    }, 30);
                });
            }
        });
    }, { threshold: 0.5 });

    const impactSection = document.getElementById('impact-section');
    if (impactSection) observer.observe(impactSection);
}

/* ==========================================
   7. MODAL CONTROLS
   ========================================== */
function initModalControls() {
    const modalOverlay = document.getElementById('contact-modal');
    const modalClose = document.getElementById('modal-close');
    const appForm = document.getElementById('sirius-app-form');

    if (modalClose && modalOverlay) {
        modalClose.addEventListener('click', closeModal);
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeModal();
        });
    }

    const loginModal = document.getElementById('login-modal');
    const closeLoginBtn = document.getElementById('close-login-modal');
    if (loginModal && closeLoginBtn) {
        closeLoginBtn.addEventListener('click', closeLoginModal);
        loginModal.addEventListener('click', (e) => {
            if (e.target === loginModal) closeLoginModal();
        });
    }

    const cvInput = document.getElementById('file-cv-upload');
    const fileNameDisplay = document.getElementById('file-name-display');
    
    if (cvInput && fileNameDisplay) {
        cvInput.addEventListener('change', function() {
            if (this.files && this.files[0]) {
                fileNameDisplay.textContent = 'Seçilen Dosya: ' + this.files[0].name;
            } else {
                fileNameDisplay.textContent = '';
            }
        });
    }

    if (appForm) {
        appForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const nameInput = document.getElementById('form-name');
            const name = nameInput ? nameInput.value : 'Aday';
            const btn = appForm.querySelector('button[type="submit"]');
            const oldText = btn.innerHTML;
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> ' + siriusUI('sending');
            btn.disabled = true;

            const formData = new FormData();
            formData.append("Ad Soyad", name);
            formData.append("E-posta", document.getElementById('form-email') ? document.getElementById('form-email').value : '');
            formData.append("Telefon", document.getElementById('form-phone') ? document.getElementById('form-phone').value : '');
            const isEmp = appForm.dataset.mode === 'employer';
            formData.append("Datenschutz-Einwilligung", document.getElementById('form-onay') && document.getElementById('form-onay').checked ? "ja" : "nein");
            const v = id => (document.getElementById(id) ? document.getElementById(id).value : '');
            if (isEmp) {
                formData.append("_subject", "İşveren görüşme talebi");
                formData.append("Firma / Kurum", v('form-company'));
                formData.append("Aranan Pozisyon", v('form-position'));
                formData.append("Personel İhtiyacı", v('form-count'));
                formData.append("Şehir / Bölge", v('form-city'));
                formData.append("Not", v('form-note'));
            } else {
                const konu = appForm.dataset.konu || '';
                formData.append("_subject", konu ? "Yeni aday başvurusu – " + konu : "Yeni aday başvurusu");
                if (konu) formData.append("Konu", konu);
                formData.append("Uzmanlık", v('form-profession'));
                formData.append("Almanca Seviyesi", v('form-german'));
            }
            
            if (cvInput && cvInput.files && cvInput.files[0]) {
                formData.append("attachment", cvInput.files[0]);
            }

            fetch("https://formsubmit.co/ajax/info@siriusglobal.de", {
                method: "POST",
                headers: { 
                    'Accept': 'application/json'
                },
                body: formData
            })
            .then(response => response.json().then(data => {
                if (!response.ok || data.success === false || data.success === "false") throw new Error(data.message || response.status);
                return data;
            }))
            .then(data => {
                closeModal();
                showToast(siriusUI('ok')(name));
                siriusOlay('Lead', { content_name: isEmp ? 'isveren' : (appForm.dataset.konu || 'aday') });
                appForm.reset();
                if(fileNameDisplay) fileNameDisplay.textContent = '';
                btn.innerHTML = oldText;
                btn.disabled = false;
            })
            .catch(error => {
                console.error(error);
                showToast(siriusUI('err'));
                btn.innerHTML = oldText;
                btn.disabled = false;
            });
        });
    }
}

function openModal(type = 'candidate', role = '') {
    const modalOverlay = document.getElementById('contact-modal');
    const modalTitle = document.getElementById('modal-title');
    const roleSelect = document.getElementById('form-profession');

    if (modalTitle) {
        modalTitle.textContent = siriusUI(type === 'employer' ? 't_emp' : 't_cand');
    }

    if (roleSelect && role && [...roleSelect.options].some(o => o.value === role)) {
        roleSelect.value = role;
    }

    // İşveren formu: aday alanları gizlenir, işveren alanları gösterilir
    const isEmp = type === 'employer';
    const cf = document.getElementById('form-cand-fields'), ef = document.getElementById('form-emp-fields'), fm = document.getElementById('sirius-app-form');
    if (cf) cf.style.display = isEmp ? 'none' : 'grid';
    if (ef) ef.style.display = isEmp ? 'block' : 'none';
    if (roleSelect) roleSelect.required = !isEmp;
    ['form-company', 'form-position'].forEach(id => { const el = document.getElementById(id); if (el) el.required = isEmp; });
    if (fm) fm.dataset.mode = isEmp ? 'employer' : 'candidate';
    // seçenek olmayan bağlam (ör. 'Vize - § 81a') e-postada konu olarak gider
    if (fm) fm.dataset.konu = (role && !(roleSelect && [...roleSelect.options].some(o => o.value === role))) ? role : '';

    if (modalOverlay) modalOverlay.classList.add('active');
}

function closeModal() {
    const modalOverlay = document.getElementById('contact-modal');
    if (modalOverlay) modalOverlay.classList.remove('active');
}

function openLoginModal() {
    const loginModal = document.getElementById('login-modal');
    if (loginModal) loginModal.style.display = 'flex';
}

function closeLoginModal() {
    const loginModal = document.getElementById('login-modal');
    if (loginModal) loginModal.style.display = 'none';
}

function showLoginComingSoon() {
    closeLoginModal();
    showToast("İşveren portalımız altyapı çalışmaları nedeniyle çok yakında aktif olacaktır. İlginiz için teşekkürler.");
}

function toggleSubmenu(event, submenuId) {
    event.preventDefault();
    event.stopPropagation();
    const submenu = document.getElementById(submenuId);
    const btn = event.currentTarget;
    if (submenu) {
        if (submenu.style.display === 'none') {
            submenu.style.display = 'block';
            btn.classList.add('open');
        } else {
            submenu.style.display = 'none';
            btn.classList.remove('open');
        }
    }
}

function showToast(message) {
    let toast = document.getElementById('sirius-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'sirius-toast';
        toast.className = 'toast-notification';
        document.body.appendChild(toast);
    }

    toast.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
        <span></span>
    `;
    toast.querySelector('span').textContent = message;

    toast.classList.add('active');
    setTimeout(() => {
        toast.classList.remove('active');
    }, 4500);
}

/* ==========================================
   8. MOBILE NAV
   ========================================== */
function initMobileNav() {
    const toggle = document.getElementById('mobile-toggle');
    const navMenu = document.querySelector('.mega-nav-group');

    if (toggle && navMenu) {
        toggle.addEventListener('click', () => {
            if (navMenu.style.display === 'flex') {
                navMenu.style.display = 'none';
            } else {
                navMenu.style.display = 'flex';
                navMenu.style.flexDirection = 'column';
                navMenu.style.position = 'absolute';
                navMenu.style.top = '100%';
                navMenu.style.left = '0';
                navMenu.style.width = '100%';
                navMenu.style.background = '#FFFFFF';
                navMenu.style.padding = '24px';
                navMenu.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)';
            }
        });
    }
}

// Almanca kursu kayıt butonu → başvuru formu (06.12)
document.addEventListener('click', function (e) {
    const a = e.target.closest('a[href="#kurs-kayit"]');
    if (!a) return;
    e.preventDefault();
    const L = localStorage.getItem('sirius_lang') || 'tr';
    const T = {
        tr: ['Almanca Kursu Kayıt Formu', 'Formu doldurun, sizinle iletişime geçelim.'],
        de: ['Anmeldung zum Deutschkurs', 'Füllen Sie das Formular aus – wir melden uns bei Ihnen.'],
        en: ['German Course Registration', 'Fill out the form and we will get in touch with you.'],
        fr: ['Inscription au cours d’allemand', 'Remplissez le formulaire, nous vous contacterons.'],
        ar: ['نموذج التسجيل في دورة اللغة الألمانية', 'املأ النموذج وسنتواصل معك.'],
        fa: ['فرم ثبت‌نام دوره زبان آلمانی', 'فرم را پر کنید، با شما تماس می‌گیریم.']
    }[L] || null;
    openModal('candidate', 'kurs');
    const t = document.getElementById('modal-title'), d = document.getElementById('modal-desc');
    if (T && t) t.textContent = T[0];
    if (T && d) {
        // orijinal açıklamaya dokunma (çeviri motoru onu izliyor); kurs metni ayrı öğede
        let k = document.getElementById('modal-desc-kurs');
        if (!k) { k = document.createElement('p'); k.id = 'modal-desc-kurs'; k.className = d.className; d.after(k); }
        k.textContent = T[1]; k.hidden = false; d.hidden = true;
    }
});
(function () {
    const _om = window.openModal;
    window.openModal = function (type, role) {
        const d = document.getElementById('modal-desc'), k = document.getElementById('modal-desc-kurs');
        if (d) d.hidden = false;
        if (k) k.hidden = true;
        return _om.apply(this, arguments);
    };
})();

// Mobil menü: alt menüyü ana başlığa dokununca aç/kapat (06.12)
document.addEventListener('click', function (e) {
    const t = e.target.closest('.hp-has > a');
    if (!t || !window.matchMedia('(max-width:1060px)').matches) return;
    e.preventDefault();
    const li = t.parentElement, o = !li.classList.contains('open');
    document.querySelectorAll('.hp-has.open').forEach(x => { x.classList.remove('open'); x.firstElementChild.setAttribute('aria-expanded', 'false'); });
    if (o) { li.classList.add('open'); t.setAttribute('aria-expanded', 'true'); }
});

/* Harita: yalnız onayla yükle (DSGVO, 08.12) */
document.addEventListener('click', (e) => {
    const b = e.target.closest('.nx-map-onay button');
    if (!b) return;
    const box = b.closest('.nx-map-onay');
    const f = document.createElement('iframe');
    f.className = 'nx-hero-img nx-hero-map';
    f.src = box.dataset.src;
    f.title = 'Sirius Global Essen – Google Maps';
    f.loading = 'lazy';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    f.allowFullscreen = true;
    box.replaceWith(f);
});

/* Escape: form penceresini ve açık mobil menüyü kapat (08.12) */
document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const m = document.getElementById('contact-modal');
    if (m && m.classList.contains('active')) { closeModal(); return; }
    const menu = document.querySelector('.hp-menu.open');
    if (menu) { menu.classList.remove('open'); const b = document.querySelector('.hp-burger'); if (b) { b.setAttribute('aria-expanded', 'false'); b.focus(); } }
    document.querySelectorAll('.lang-selector-dropdown.open').forEach(d => d.classList.remove('open'));
});

// Dil seçilince açılır dil menüsünü kapat (08.12)
document.addEventListener('click', (e) => {
    const opt = e.target.closest && e.target.closest('.lang-selector-dropdown .lang-option-btn');
    if (!opt) return;
    const dd = opt.closest('.lang-selector-dropdown');
    dd.classList.remove('open');
    dd.classList.add('kapat');
    const b = dd.querySelector('.lang-dropdown-btn');
    if (b) b.setAttribute('aria-expanded', 'false');
    if (document.activeElement && dd.contains(document.activeElement)) document.activeElement.blur();
    dd.addEventListener('mouseleave', () => dd.classList.remove('kapat'), { once: true });
});


/* Başlık sığdırma: kelimeler asla bölünmez; sığmayan başlığın yazısı küçültülür (kullanıcı isteği 08.12) */
(function () {
    var calisiyor = false, zaman = null;
    function sigdir() {
        calisiyor = true;
        document.querySelectorAll('h1,h2,h3,h4').forEach(function (h) {
            h.style.removeProperty('font-size');
            if (!h.clientWidth) return;
            var fs = parseFloat(getComputedStyle(h).fontSize), min = fs * 0.55, i = 0;
            while (h.scrollWidth > h.clientWidth + 1 && fs > min && i < 40) {
                fs -= 0.5; i++;
                h.style.setProperty('font-size', fs + 'px', 'important');
            }
        });
        setTimeout(function () { calisiyor = false; }, 0);
    }
    function planla() { if (calisiyor) return; clearTimeout(zaman); zaman = setTimeout(sigdir, 60); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', planla); else planla();
    window.addEventListener('load', planla);
    window.addEventListener('resize', planla);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(planla);
    new MutationObserver(planla).observe(document.body, { childList: true, characterData: true, subtree: true });
})();

/* WhatsApp butonu (16.12): Türkçe sayfalarda TR numarası, diğer dillerde (de/en/fr/ar/fa) DE numarası.
   Yalnızca wa.me bağlantısı; tıklamadan önce hiçbir dış istek yapılmaz. */
(function () {
    var WA_TR = '905421333526', WA_DIGER = '4917661645770';
    function waNumara() {
        var l = (document.documentElement.lang || 'tr').toLowerCase().slice(0, 2);
        if (/^\/(de|en|fr|ar|fa)\//.test(location.pathname)) return WA_DIGER;
        return l === 'tr' ? WA_TR : WA_DIGER;
    }
    function waKur() {
        var a = document.querySelector('a.whatsapp-float-btn');
        if (!a) {
            a = document.createElement('a');
            a.className = 'whatsapp-float-btn';
            a.target = '_blank';
            a.rel = 'noopener';
            a.innerHTML = '<i class="fa-brands fa-whatsapp" aria-hidden="true"></i>';
            document.body.appendChild(a);
        }
        a.href = 'https://wa.me/' + waNumara();
        a.setAttribute('aria-label', 'WhatsApp');
        a.title = 'WhatsApp';
    }
    /* TR telefon (17.12): iletişim sayfasındaki +90 numarası yalnız Türkçe sayfada görünür. */
    function telKur() {
        var tr = waNumara() === WA_TR;
        document.querySelectorAll('a[href="tel:+905421333526"]').forEach(function (a) {
            var p = a.closest('p') || a;
            p.style.display = tr ? '' : 'none';
        });
        /* 18.12: üst bardaki (header) +49 2013 2076856 yerine Türkçe sayfada TR numarası */
        document.querySelectorAll('a.top-contact-item[href="tel:+4920132076856"], a.top-contact-item[data-tel-tr]').forEach(function (a) {
            var ic = '<i class="fa-solid fa-phone" aria-hidden="true"></i> ';
            if (tr) {
                if (a.getAttribute('href') === 'tel:+905421333526' && a.textContent.indexOf('+90 542') > -1) return;
                a.setAttribute('data-tel-tr', '1');
                a.href = 'tel:+905421333526';
                a.setAttribute('aria-label', 'Telefon: +90 542 133 35 26');
                a.innerHTML = ic + '+90 542 133 35 26';
            } else if (a.hasAttribute('data-tel-tr') && a.textContent.indexOf('+49 2013') === -1) {
                a.removeAttribute('data-tel-tr');
                a.href = 'tel:+4920132076856';
                a.setAttribute('aria-label', 'Telefon: +49 2013 2076856');
                a.innerHTML = ic + '+49 2013 2076856';
            }
        });
    }
    function kur() { waKur(); telKur(); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', kur); else kur();
    new MutationObserver(function () {
        var a = document.querySelector('a.whatsapp-float-btn');
        if (a && a.href !== 'https://wa.me/' + waNumara()) a.href = 'https://wa.me/' + waNumara();
        telKur();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    /* çeviri katmanı üst bar yazısını sonradan geri yazabiliyor: üst barı izle (yalnız gerekirse değiştirir, döngü yapmaz) */
    function ustBarIzle() {
        var bar = document.querySelector('.top-contact-info');
        if (bar) new MutationObserver(telKur).observe(bar, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ['href'] });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ustBarIzle); else ustBarIzle();
    window.addEventListener('load', telKur);
})();
