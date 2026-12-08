/* Sirius v3 – ortak alanların (üst bar, menü, kayan yazı, başvuru formu, footer) çevirisi (DE, EN, FR, AR, FA).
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
        "Ana Sayfa": "Startseite",
        "Şimdi Başvur": "Jetzt bewerben",
        // Yetenekler İçin
        "Almanya'da Çalışmak": "Arbeiten in Deutschland",
        "Hekim ve Diş Hekimi": "Ärzte und Zahnärzte",
        "Hemşire, Ergoterapist, Fizyoterapist ve Ebe": "Pflegekräfte, Ergotherapeuten, Physiotherapeuten und Hebammen", // [*]
        "Diyetisyen, Ebe, MTA, MTL, ATA, OTA": "Diätassistenten, Hebammen, MTA, MTL, ATA, OTA", // [*]
        "Ausbildung (Hemşire Yardımcısı ve Hemşire)": "Ausbildung (Pflegehilfe und Pflegefachkraft)", // [*]
        "Almanya'da TIR Şoförlüğü (Berufskraftfahrer)": "LKW-Fahrer in Deutschland (Berufskraftfahrer)", // [*]
        "Genel Almanca Kursu ve Mesleki Almanca": "Allgemeiner Deutschkurs und berufsbezogenes Deutsch", // [*]
        "Hizmetler ve Bilgiler": "Dienstleistungen & Infos",
        "Denklik Ön Başvurusu": "Vorprüfung der Gleichwertigkeit",
        "İşveren Bulma & Mülakat": "Arbeitgebersuche & Interview",
        "Vize ve Aile Birleşimi": "Visum & Familiennachzug", // [*]
        "Konaklama": "Unterkunft",
        "Oryantasyon": "Onboarding",
        "Başvuru": "Bewerbung",
        "Almanya'da çalışmaya hazır mısınız?": "Bereit, in Deutschland zu arbeiten?",
        "Size Nasıl Yardımcı Olabiliriz?": "Wie können wir helfen?",
        "Bize Ulaşın": "Kontaktieren Sie uns",
        "> Profesyoneller İçin Bilgiler": "> Infos für Fachkräfte",
        // İşverenler İçin
        "Profesyoneller İçin Bilgiler": "Infos für Fachkräfte",
        "Doktor ve Diş Hekimi": "Ärzte und Zahnärzte",
        "Hemşire, Fizyoterapist, Ergoterapist ve Ebe, MTA, MTL, ATA, OTA": "Pflegekräfte, Physiotherapeuten, Ergotherapeuten, Hebammen, MTA, MTL, ATA, OTA", // [*]
        "Ausbildung (Hemşire Yardımcısı ve Hemşire)": "Ausbildung (Pflegehilfe und Pflegefachkraft)",
        "TIR Sürücüsü ve Teknik Meslekler": "Berufskraftfahrer und technische Berufe", // [*]
        "Anaokulu Öğretmenleri": "Erzieher/innen", // [*]
        "Gastronomi ve Otelcilik": "Gastronomie & Hotellerie", // [*]
        "Hizmetlerimiz": "Leistungen",
        "İşveren İletişim": "Kontaktieren Sie uns",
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
        "Formu doldurun, Sirius Global danışmanlarımız 24 saat içinde sizinle iletişime geçsin.": "Füllen Sie das Formular aus. Unsere Berater melden sich innerhalb von 24 Stunden bei Ihnen.",
        "Adınız Soyadınız *": "Vor- und Nachname *",
        "E-posta Adresiniz *": "E-Mail-Adresse *",
        "Telefon Numaranız *": "Telefonnummer *",
        "Uzmanlık / Meslek *": "Fachrichtung / Beruf *",
        "Hekim / Diş Hekimi": "Arzt / Zahnarzt",
        "Hemşire / Sağlık Çalışanı": "Pflegekraft / Gesundheitsfachkraft",
        "Mühendis / BT Uzmanı": "Ingenieur / IT-Fachkraft",
        "İşveren / Kurum Temsilcisi": "Arbeitgeber / Einrichtung",
        "Diğer": "Sonstiges",
        "MTR, ATA, OTA, Ebe, MTLA": "MTR, ATA, OTA, Hebamme, MTLA",
        "Almanca Seviyeniz": "Ihr Deutschniveau",
        "Seviyem Yok (A0)": "Keine Kenntnisse (A0)",
        "C1 / FSP Hazır": "C1 / FSP-bereit",
        "Özgeçmiş / CV (İsteğe Bağlı)": "Lebenslauf / CV (optional)",
        "CV Dosyanızı Buraya Sürükleyin veya Seçin": "CV hierher ziehen oder auswählen",
        "Başvurumu Gönder": "Bewerbung absenden",
        // Footer (tablo)
        "Sirius Global GmbH – Essen merkezli global ağımızla; sağlık sektöründe sürdürülebilir uluslararası personel istihdamı ve Dil Akademisi çözümlerinde güvenilir iş ortağınız.": "Sirius Global GmbH, mit unserem globalen Netzwerk aus Essen Ihr verlässlicher Partner für nachhaltige internationale Personalgewinnung im Gesundheitswesen und für Sprachakademie-Lösungen.",
        "Bağlantılar": "Links",
        "Sirius Dil Akademisi": "Sirius Sprachakademie",
        "Mevzuat & Yasal (EU/DE)": "Rechtliches & Gesetzliches (EU/DE)",
        "Künye (Impressum § 5 DDG)": "Impressum § 5 DDG",
        "Gizlilik Politikası (DSGVO)": "Datenschutz (DSGVO)",
        "Şartlar & Koşullar (AGB)": "AGB",
        "Çerez Tercihleri (Cookies)": "Cookie-Einstellungen",
        "Almanya Merkez": "Zentrale Deutschland",
        "© 2026 Sirius Global GmbH. Tüm hakları saklıdır.": "© 2026 Sirius Global GmbH. Alle Rechte vorbehalten.",
        "Yapay Zekâ ile Oluşturulan Görsellere İlişkin Bilgilendirme:": "Hinweis zu KI-generierten Bildern:",
        "Web sitemizde, bilgilendirme ve tasarım amaçlarıyla kısmen yapay zekâ tarafından oluşturulmuş veya dijital olarak hazırlanmış görseller kullanılmaktadır. Bu görseller kurgusal kişi ve durumları içerebilir ve gerçek çalışanları, adayları veya müşterileri temsil etmeyebilir.": "Auf unserer Website werden zu Informations- und Gestaltungszwecken teilweise KI-generierte oder digital bearbeitete Bilder verwendet. Diese können fiktive Personen und Situationen zeigen und stellen nicht unbedingt echte Mitarbeitende, Bewerber oder Kunden dar."
    };
    var LANGS = { de: DE };
    LANGS.en = {
        "MTR, ATA, OTA, Ebe, MTLA": "MTR, ATA, OTA, Midwife, MTLA",
        "Katernberger Str. 107, 45327 Essen, Almanya": "Katernberger Str. 107, 45327 Essen, Germany",
        "Yetenekler İçin": "For Professionals",
        "İşverenler İçin": "For Employers",
        "Hakkımızda": "About Us",
        "Açık İlanlar": "Job Openings",
        "İletişim": "Contact",
        "Ana Sayfa": "Home",
        "Şimdi Başvur": "Apply Now",
        "Almanya'da Çalışmak": "Working in Germany",
        "Hekim ve Diş Hekimi": "Doctors and Dentists",
        "Hemşire, Ergoterapist, Fizyoterapist ve Ebe": "Nurses, Occupational Therapists, Physiotherapists and Midwives",
        "Diyetisyen, Ebe, MTA, MTL, ATA, OTA": "Dietitians, Midwives, MTA, MTL, ATA, OTA",
        "Ausbildung (Hemşire Yardımcısı ve Hemşire)": "Ausbildung (Nursing Assistant and Nurse)",
        "Almanya'da TIR Şoförlüğü (Berufskraftfahrer)": "Truck Driving in Germany (Berufskraftfahrer)",
        "Genel Almanca Kursu ve Mesleki Almanca": "General German Course and Professional German",
        "Hizmetler ve Bilgiler": "Services & Information",
        "Denklik Ön Başvurusu": "Recognition Pre-Application",
        "İşveren Bulma & Mülakat": "Employer Search & Interview",
        "Vize ve Aile Birleşimi": "Visa & Family Reunification",
        "Konaklama": "Accommodation",
        "Oryantasyon": "Onboarding",
        "Başvuru": "Application",
        "Almanya'da çalışmaya hazır mısınız?": "Ready to work in Germany?",
        "Size Nasıl Yardımcı Olabiliriz?": "How Can We Help You?",
        "Bize Ulaşın": "Contact Us",
        "> Profesyoneller İçin Bilgiler": "> Information for Professionals",
        "Profesyoneller İçin Bilgiler": "Information for Professionals",
        "Doktor ve Diş Hekimi": "Doctors and Dentists",
        "Hemşire, Fizyoterapist, Ergoterapist ve Ebe, MTA, MTL, ATA, OTA": "Nurses, Physiotherapists, Occupational Therapists, Midwives, MTA, MTL, ATA, OTA",
        "Ausbildung (Hemşire Yardımcısı ve Hemşire)": "Ausbildung (Nursing Assistant and Nurse)",
        "TIR Sürücüsü ve Teknik Meslekler": "Truck Drivers and Technical Professions",
        "Anaokulu Öğretmenleri": "Kindergarten Teachers",
        "Gastronomi ve Otelcilik": "Gastronomy and Hospitality",
        "Hizmetlerimiz": "Our Services",
        "Her Şey Dahil Hizmet": "All-Inclusive Service",
        "Seçilmiş Hizmetler": "Selected Services",
        "İşveren Görüşmesi": "Employer Consultation",
        "Kurumunuz için uzman mı arıyorsunuz?": "Looking for specialists for your organisation?",
        "Görüşme Talebi Alın": "Request a Meeting",
        "Sirius Global İletişim Kişiniz": "Your Sirius Global Contact",
        "> İşverenler İçin": "> For Employers",
        "Hekim": "Doctors",
        "Diş Hekimi": "Dentists",
        "Hemşire": "Nurses",
        "Fizyoterapist": "Physiotherapists",
        "Ergoterapist": "Occupational Therapists",
        "Denklik (Approbation)": "Recognition (Approbation)",
        "Vize": "Visa",
        "Almanya Kariyer & Başvuru Formu": "Germany Career & Application Form",
        "Formu doldurun, Sirius Global danışmanlarımız 24 saat içinde sizinle iletişime geçsin.": "Fill in the form and our Sirius Global consultants will contact you within 24 hours.",
        "Adınız Soyadınız *": "Full Name *",
        "E-posta Adresiniz *": "Email Address *",
        "Telefon Numaranız *": "Phone Number *",
        "Uzmanlık / Meslek *": "Specialty / Profession *",
        "Hekim / Diş Hekimi": "Doctor / Dentist",
        "Hemşire / Sağlık Çalışanı": "Nurse / Healthcare Worker",
        "Mühendis / BT Uzmanı": "Engineer / IT Specialist",
        "İşveren / Kurum Temsilcisi": "Employer / Institution Representative",
        "Diğer": "Other",
        "Almanca Seviyeniz": "Your German Level",
        "Seviyem Yok (A0)": "No German (A0)",
        "C1 / FSP Hazır": "C1 / FSP Ready",
        "Özgeçmiş / CV (İsteğe Bağlı)": "Résumé / CV (Optional)",
        "CV Dosyanızı Buraya Sürükleyin veya Seçin": "Drag and drop your CV here or browse",
        "Başvurumu Gönder": "Submit My Application",
        "Sirius Global GmbH – Essen merkezli global ağımızla; sağlık sektöründe sürdürülebilir uluslararası personel istihdamı ve Dil Akademisi çözümlerinde güvenilir iş ortağınız.": "Sirius Global GmbH – with our Essen-based global network, your trusted partner for sustainable international healthcare recruitment and language academy solutions.",
        "Bağlantılar": "Links",
        "Sirius Dil Akademisi": "Sirius Language Academy",
        "Mevzuat & Yasal (EU/DE)": "Legal & Regulatory (EU/DE)",
        "Künye (Impressum § 5 DDG)": "Imprint (Impressum § 5 DDG)",
        "Gizlilik Politikası (DSGVO)": "Privacy Policy (GDPR)",
        "Şartlar & Koşullar (AGB)": "Terms & Conditions (AGB)",
        "Çerez Tercihleri (Cookies)": "Cookie Preferences",
        "Almanya Merkez": "Headquarters Germany",
        "© 2026 Sirius Global GmbH. Tüm hakları saklıdır.": "© 2026 Sirius Global GmbH. All rights reserved.",
        "Yapay Zekâ ile Oluşturulan Görsellere İlişkin Bilgilendirme:": "Notice on AI-Generated Images:",
        "Web sitemizde, bilgilendirme ve tasarım amaçlarıyla kısmen yapay zekâ tarafından oluşturulmuş veya dijital olarak hazırlanmış görseller kullanılmaktadır. Bu görseller kurgusal kişi ve durumları içerebilir ve gerçek çalışanları, adayları veya müşterileri temsil etmeyebilir.": "Our website partly uses AI-generated or digitally prepared images for information and design purposes. These images may depict fictional people and situations and may not represent real employees, candidates or clients."
    };
    LANGS.fr = {
        "MTR, ATA, OTA, Ebe, MTLA": "MTR, ATA, OTA, Sage-femme, MTLA",
        "Katernberger Str. 107, 45327 Essen, Almanya": "Katernberger Str. 107, 45327 Essen, Allemagne",
        "Yetenekler İçin": "Pour les talents",
        "İşverenler İçin": "Pour les employeurs",
        "Hakkımızda": "À propos",
        "Açık İlanlar": "Offres d'emploi",
        "İletişim": "Contact",
        "Ana Sayfa": "Accueil",
        "Şimdi Başvur": "Postuler",
        "Almanya'da Çalışmak": "Travailler en Allemagne",
        "Hekim ve Diş Hekimi": "Médecins et dentistes",
        "Hemşire, Ergoterapist, Fizyoterapist ve Ebe": "Infirmiers, ergothérapeutes, kinésithérapeutes et sages-femmes",
        "Diyetisyen, Ebe, MTA, MTL, ATA, OTA": "Diététiciens, sages-femmes, MTA, MTL, ATA, OTA",
        "Ausbildung (Hemşire Yardımcısı ve Hemşire)": "Ausbildung (aide-soignant et infirmier)",
        "Almanya'da TIR Şoförlüğü (Berufskraftfahrer)": "Chauffeur poids lourd en Allemagne (Berufskraftfahrer)",
        "Genel Almanca Kursu ve Mesleki Almanca": "Cours d'allemand général et allemand professionnel",
        "Hizmetler ve Bilgiler": "Services & informations",
        "Denklik Ön Başvurusu": "Pré-demande d'équivalence",
        "İşveren Bulma & Mülakat": "Recherche d'employeur & entretien",
        "Vize ve Aile Birleşimi": "Visa & regroupement familial",
        "Konaklama": "Hébergement",
        "Oryantasyon": "Orientation",
        "Başvuru": "Candidature",
        "Almanya'da çalışmaya hazır mısınız?": "Prêt à travailler en Allemagne ?",
        "Size Nasıl Yardımcı Olabiliriz?": "Comment pouvons-nous vous aider ?",
        "Bize Ulaşın": "Contactez-nous",
        "> Profesyoneller İçin Bilgiler": "> Informations pour les professionnels",
        "Profesyoneller İçin Bilgiler": "Informations pour les professionnels",
        "Doktor ve Diş Hekimi": "Médecins et dentistes",
        "Hemşire, Fizyoterapist, Ergoterapist ve Ebe, MTA, MTL, ATA, OTA": "Infirmiers, kinésithérapeutes, ergothérapeutes, sages-femmes, MTA, MTL, ATA, OTA",
        "Ausbildung (Hemşire Yardımcısı ve Hemşire)": "Ausbildung (aide-soignant et infirmier)",
        "TIR Sürücüsü ve Teknik Meslekler": "Chauffeurs poids lourd et métiers techniques",
        "Anaokulu Öğretmenleri": "Éducateurs de jeunes enfants",
        "Gastronomi ve Otelcilik": "Restauration et hôtellerie",
        "Hizmetlerimiz": "Nos services",
        "Her Şey Dahil Hizmet": "Service tout compris",
        "Seçilmiş Hizmetler": "Services sélectionnés",
        "İşveren Görüşmesi": "Entretien employeur",
        "Kurumunuz için uzman mı arıyorsunuz?": "Vous recherchez des spécialistes pour votre établissement ?",
        "Görüşme Talebi Alın": "Demander un entretien",
        "Sirius Global İletişim Kişiniz": "Votre contact chez Sirius Global",
        "> İşverenler İçin": "> Pour les employeurs",
        "Hekim": "Médecins",
        "Diş Hekimi": "Dentistes",
        "Hemşire": "Infirmiers",
        "Fizyoterapist": "Kinésithérapeutes",
        "Ergoterapist": "Ergothérapeutes",
        "Denklik (Approbation)": "Équivalence (Approbation)",
        "Vize": "Visa",
        "Almanya Kariyer & Başvuru Formu": "Formulaire de carrière & candidature Allemagne",
        "Formu doldurun, Sirius Global danışmanlarımız 24 saat içinde sizinle iletişime geçsin.": "Remplissez le formulaire, nos conseillers Sirius Global vous contacteront sous 24 heures.",
        "Adınız Soyadınız *": "Nom et prénom *",
        "E-posta Adresiniz *": "Adresse e-mail *",
        "Telefon Numaranız *": "Numéro de téléphone *",
        "Uzmanlık / Meslek *": "Spécialité / Profession *",
        "Hekim / Diş Hekimi": "Médecin / Dentiste",
        "Hemşire / Sağlık Çalışanı": "Infirmier / Professionnel de santé",
        "Mühendis / BT Uzmanı": "Ingénieur / Spécialiste IT",
        "İşveren / Kurum Temsilcisi": "Employeur / Représentant d'établissement",
        "Diğer": "Autre",
        "Almanca Seviyeniz": "Votre niveau d'allemand",
        "Seviyem Yok (A0)": "Aucun niveau (A0)",
        "C1 / FSP Hazır": "C1 / Prêt pour la FSP",
        "Özgeçmiş / CV (İsteğe Bağlı)": "CV (facultatif)",
        "CV Dosyanızı Buraya Sürükleyin veya Seçin": "Glissez votre CV ici ou sélectionnez-le",
        "Başvurumu Gönder": "Envoyer ma candidature",
        "Sirius Global GmbH – Essen merkezli global ağımızla; sağlık sektöründe sürdürülebilir uluslararası personel istihdamı ve Dil Akademisi çözümlerinde güvenilir iş ortağınız.": "Sirius Global GmbH – grâce à notre réseau mondial basé à Essen, votre partenaire de confiance pour le recrutement international durable dans la santé et les solutions d'académie de langues.",
        "Bağlantılar": "Liens",
        "Sirius Dil Akademisi": "Académie de langues Sirius",
        "Mevzuat & Yasal (EU/DE)": "Mentions légales & réglementation (UE/DE)",
        "Künye (Impressum § 5 DDG)": "Mentions légales (Impressum § 5 DDG)",
        "Gizlilik Politikası (DSGVO)": "Politique de confidentialité (RGPD)",
        "Şartlar & Koşullar (AGB)": "Conditions générales (AGB)",
        "Çerez Tercihleri (Cookies)": "Préférences cookies",
        "Almanya Merkez": "Siège en Allemagne",
        "© 2026 Sirius Global GmbH. Tüm hakları saklıdır.": "© 2026 Sirius Global GmbH. Tous droits réservés.",
        "Yapay Zekâ ile Oluşturulan Görsellere İlişkin Bilgilendirme:": "Information sur les images générées par IA :",
        "Web sitemizde, bilgilendirme ve tasarım amaçlarıyla kısmen yapay zekâ tarafından oluşturulmuş veya dijital olarak hazırlanmış görseller kullanılmaktadır. Bu görseller kurgusal kişi ve durumları içerebilir ve gerçek çalışanları, adayları veya müşterileri temsil etmeyebilir.": "Notre site utilise en partie, à des fins d'information et de design, des images générées par intelligence artificielle ou préparées numériquement. Ces images peuvent représenter des personnes et situations fictives et ne représentent pas nécessairement de vrais employés, candidats ou clients."
    };
    LANGS.ar = {
        "MTR, ATA, OTA, Ebe, MTLA": "MTR، ATA، OTA، قابلة، MTLA",
        "Katernberger Str. 107, 45327 Essen, Almanya": "Katernberger Str. 107, 45327 إيسن، ألمانيا",
        "Yetenekler İçin": "للكفاءات",
        "İşverenler İçin": "لأصحاب العمل",
        "Hakkımızda": "من نحن",
        "Açık İlanlar": "الوظائف المتاحة",
        "İletişim": "اتصل بنا",
        "Ana Sayfa": "الرئيسية",
        "Şimdi Başvur": "قدّم الآن",
        "Almanya'da Çalışmak": "العمل في ألمانيا",
        "Hekim ve Diş Hekimi": "الأطباء وأطباء الأسنان",
        "Hemşire, Ergoterapist, Fizyoterapist ve Ebe": "الممرضون والمعالجون المهنيون والمعالجون الفيزيائيون والقابلات",
        "Diyetisyen, Ebe, MTA, MTL, ATA, OTA": "أخصائيو التغذية والقابلات وMTA وMTL وATA وOTA",
        "Ausbildung (Hemşire Yardımcısı ve Hemşire)": "التدريب المهني Ausbildung (مساعد تمريض وممرض)",
        "Almanya'da TIR Şoförlüğü (Berufskraftfahrer)": "قيادة الشاحنات في ألمانيا (Berufskraftfahrer)",
        "Genel Almanca Kursu ve Mesleki Almanca": "دورة اللغة الألمانية العامة والألمانية المهنية",
        "Hizmetler ve Bilgiler": "الخدمات والمعلومات",
        "Denklik Ön Başvurusu": "الطلب المبدئي لمعادلة الشهادة",
        "İşveren Bulma & Mülakat": "البحث عن صاحب عمل والمقابلة",
        "Vize ve Aile Birleşimi": "التأشيرة ولمّ شمل الأسرة",
        "Konaklama": "السكن",
        "Oryantasyon": "التوجيه",
        "Başvuru": "التقديم",
        "Almanya'da çalışmaya hazır mısınız?": "هل أنت مستعد للعمل في ألمانيا؟",
        "Size Nasıl Yardımcı Olabiliriz?": "كيف يمكننا مساعدتك؟",
        "Bize Ulaşın": "تواصل معنا",
        "> Profesyoneller İçin Bilgiler": "> معلومات للمهنيين",
        "Profesyoneller İçin Bilgiler": "معلومات للمهنيين",
        "Doktor ve Diş Hekimi": "الأطباء وأطباء الأسنان",
        "Hemşire, Fizyoterapist, Ergoterapist ve Ebe, MTA, MTL, ATA, OTA": "الممرضون والمعالجون الفيزيائيون والمهنيون والقابلات وMTA وMTL وATA وOTA",
        "Ausbildung (Hemşire Yardımcısı ve Hemşire)": "التدريب المهني Ausbildung (مساعد تمريض وممرض)",
        "TIR Sürücüsü ve Teknik Meslekler": "سائقو الشاحنات والمهن التقنية",
        "Anaokulu Öğretmenleri": "معلمو رياض الأطفال",
        "Gastronomi ve Otelcilik": "المطاعم والفنادق",
        "Hizmetlerimiz": "خدماتنا",
        "Her Şey Dahil Hizmet": "خدمة شاملة",
        "Seçilmiş Hizmetler": "خدمات مختارة",
        "İşveren Görüşmesi": "مقابلة صاحب العمل",
        "Kurumunuz için uzman mı arıyorsunuz?": "هل تبحث عن متخصصين لمؤسستك؟",
        "Görüşme Talebi Alın": "اطلب موعدًا",
        "Sirius Global İletişim Kişiniz": "جهة الاتصال لدى Sirius Global",
        "> İşverenler İçin": "> لأصحاب العمل",
        "Hekim": "الأطباء",
        "Diş Hekimi": "أطباء الأسنان",
        "Hemşire": "الممرضون",
        "Fizyoterapist": "المعالجون الفيزيائيون",
        "Ergoterapist": "المعالجون المهنيون",
        "Denklik (Approbation)": "معادلة الشهادة (Approbation)",
        "Vize": "التأشيرة",
        "Almanya Kariyer & Başvuru Formu": "نموذج التقديم والمسار المهني في ألمانيا",
        "Formu doldurun, Sirius Global danışmanlarımız 24 saat içinde sizinle iletişime geçsin.": "املأ النموذج وسيتواصل معك مستشارو Sirius Global خلال 24 ساعة.",
        "Adınız Soyadınız *": "الاسم الكامل *",
        "E-posta Adresiniz *": "البريد الإلكتروني *",
        "Telefon Numaranız *": "رقم الهاتف *",
        "Uzmanlık / Meslek *": "التخصص / المهنة *",
        "Hekim / Diş Hekimi": "طبيب / طبيب أسنان",
        "Hemşire / Sağlık Çalışanı": "ممرض / عامل صحي",
        "Mühendis / BT Uzmanı": "مهندس / متخصص تقنية معلومات",
        "İşveren / Kurum Temsilcisi": "صاحب عمل / ممثل مؤسسة",
        "Diğer": "أخرى",
        "Almanca Seviyeniz": "مستواك في اللغة الألمانية",
        "Seviyem Yok (A0)": "لا يوجد مستوى (A0)",
        "C1 / FSP Hazır": "C1 / جاهز لـ FSP",
        "Özgeçmiş / CV (İsteğe Bağlı)": "السيرة الذاتية (اختياري)",
        "CV Dosyanızı Buraya Sürükleyin veya Seçin": "اسحب سيرتك الذاتية هنا أو اخترها",
        "Başvurumu Gönder": "أرسل طلبي",
        "Sirius Global GmbH – Essen merkezli global ağımızla; sağlık sektöründe sürdürülebilir uluslararası personel istihdamı ve Dil Akademisi çözümlerinde güvenilir iş ortağınız.": "Sirius Global GmbH – بشبكتنا العالمية ومقرّنا في إيسن، شريكك الموثوق في التوظيف الدولي المستدام في القطاع الصحي وحلول أكاديمية اللغات.",
        "Bağlantılar": "روابط",
        "Sirius Dil Akademisi": "أكاديمية Sirius للغات",
        "Mevzuat & Yasal (EU/DE)": "القوانين واللوائح (EU/DE)",
        "Künye (Impressum § 5 DDG)": "بيانات الناشر (Impressum § 5 DDG)",
        "Gizlilik Politikası (DSGVO)": "سياسة الخصوصية (DSGVO)",
        "Şartlar & Koşullar (AGB)": "الشروط والأحكام (AGB)",
        "Çerez Tercihleri (Cookies)": "تفضيلات ملفات تعريف الارتباط",
        "Almanya Merkez": "المقر الرئيسي في ألمانيا",
        "© 2026 Sirius Global GmbH. Tüm hakları saklıdır.": "© 2026 Sirius Global GmbH. جميع الحقوق محفوظة.",
        "Yapay Zekâ ile Oluşturulan Görsellere İlişkin Bilgilendirme:": "تنويه بشأن الصور المُنشأة بالذكاء الاصطناعي:",
        "Web sitemizde, bilgilendirme ve tasarım amaçlarıyla kısmen yapay zekâ tarafından oluşturulmuş veya dijital olarak hazırlanmış görseller kullanılmaktadır. Bu görseller kurgusal kişi ve durumları içerebilir ve gerçek çalışanları, adayları veya müşterileri temsil etmeyebilir.": "يستخدم موقعنا لأغراض إعلامية وتصميمية صورًا أُنشئت جزئيًا بالذكاء الاصطناعي أو أُعدّت رقميًا. قد تتضمن هذه الصور أشخاصًا ومواقف خيالية ولا تمثل بالضرورة موظفين أو مرشحين أو عملاء حقيقيين."
    };
    LANGS.fa = {
        "MTR, ATA, OTA, Ebe, MTLA": "MTR، ATA، OTA، ماما، MTLA",
        "Katernberger Str. 107, 45327 Essen, Almanya": "Katernberger Str. 107, 45327 اسن، آلمان",
        "Yetenekler İçin": "برای متخصصان",
        "İşverenler İçin": "برای کارفرمایان",
        "Hakkımızda": "درباره ما",
        "Açık İlanlar": "فرصت‌های شغلی",
        "İletişim": "تماس",
        "Ana Sayfa": "صفحه اصلی",
        "Şimdi Başvur": "اکنون درخواست دهید",
        "Almanya'da Çalışmak": "کار در آلمان",
        "Hekim ve Diş Hekimi": "پزشکان و دندانپزشکان",
        "Hemşire, Ergoterapist, Fizyoterapist ve Ebe": "پرستاران، کاردرمانگران، فیزیوتراپیست‌ها و ماماها",
        "Diyetisyen, Ebe, MTA, MTL, ATA, OTA": "متخصصان تغذیه، ماماها، MTA، MTL، ATA، OTA",
        "Ausbildung (Hemşire Yardımcısı ve Hemşire)": "آوسبیلدونگ (کمک‌پرستار و پرستار)",
        "Almanya'da TIR Şoförlüğü (Berufskraftfahrer)": "رانندگی کامیون در آلمان (Berufskraftfahrer)",
        "Genel Almanca Kursu ve Mesleki Almanca": "دوره آلمانی عمومی و آلمانی تخصصی",
        "Hizmetler ve Bilgiler": "خدمات و اطلاعات",
        "Denklik Ön Başvurusu": "پیش‌درخواست ارزشیابی مدرک",
        "İşveren Bulma & Mülakat": "یافتن کارفرما و مصاحبه",
        "Vize ve Aile Birleşimi": "ویزا و پیوستن خانواده",
        "Konaklama": "اسکان",
        "Oryantasyon": "آشنایی و جهت‌یابی",
        "Başvuru": "درخواست",
        "Almanya'da çalışmaya hazır mısınız?": "آماده کار در آلمان هستید؟",
        "Size Nasıl Yardımcı Olabiliriz?": "چگونه می‌توانیم کمک کنیم؟",
        "Bize Ulaşın": "با ما تماس بگیرید",
        "> Profesyoneller İçin Bilgiler": "> اطلاعات برای متخصصان",
        "Profesyoneller İçin Bilgiler": "اطلاعات برای متخصصان",
        "Doktor ve Diş Hekimi": "پزشکان و دندانپزشکان",
        "Hemşire, Fizyoterapist, Ergoterapist ve Ebe, MTA, MTL, ATA, OTA": "پرستاران، فیزیوتراپیست‌ها، کاردرمانگران، ماماها، MTA، MTL، ATA، OTA",
        "Ausbildung (Hemşire Yardımcısı ve Hemşire)": "آوسبیلدونگ (کمک‌پرستار و پرستار)",
        "TIR Sürücüsü ve Teknik Meslekler": "رانندگان کامیون و مشاغل فنی",
        "Anaokulu Öğretmenleri": "مربیان مهدکودک",
        "Gastronomi ve Otelcilik": "رستوران‌داری و هتلداری",
        "Hizmetlerimiz": "خدمات ما",
        "Her Şey Dahil Hizmet": "خدمات جامع",
        "Seçilmiş Hizmetler": "خدمات منتخب",
        "İşveren Görüşmesi": "گفتگو با کارفرما",
        "Kurumunuz için uzman mı arıyorsunuz?": "به دنبال متخصص برای مؤسسه خود هستید؟",
        "Görüşme Talebi Alın": "درخواست جلسه",
        "Sirius Global İletişim Kişiniz": "فرد رابط شما در Sirius Global",
        "> İşverenler İçin": "> برای کارفرمایان",
        "Hekim": "پزشکان",
        "Diş Hekimi": "دندانپزشکان",
        "Hemşire": "پرستاران",
        "Fizyoterapist": "فیزیوتراپیست‌ها",
        "Ergoterapist": "کاردرمانگران",
        "Denklik (Approbation)": "ارزشیابی مدرک (Approbation)",
        "Vize": "ویزا",
        "Almanya Kariyer & Başvuru Formu": "فرم مسیر شغلی و درخواست آلمان",
        "Formu doldurun, Sirius Global danışmanlarımız 24 saat içinde sizinle iletişime geçsin.": "فرم را پر کنید؛ مشاوران Sirius Global ظرف ۲۴ ساعت با شما تماس می‌گیرند.",
        "Adınız Soyadınız *": "نام و نام خانوادگی *",
        "E-posta Adresiniz *": "آدرس ایمیل *",
        "Telefon Numaranız *": "شماره تلفن *",
        "Uzmanlık / Meslek *": "تخصص / حرفه *",
        "Hekim / Diş Hekimi": "پزشک / دندانپزشک",
        "Hemşire / Sağlık Çalışanı": "پرستار / کادر درمان",
        "Mühendis / BT Uzmanı": "مهندس / متخصص فناوری اطلاعات",
        "İşveren / Kurum Temsilcisi": "کارفرما / نماینده مؤسسه",
        "Diğer": "سایر",
        "Almanca Seviyeniz": "سطح زبان آلمانی شما",
        "Seviyem Yok (A0)": "بدون سطح (A0)",
        "C1 / FSP Hazır": "C1 / آماده FSP",
        "Özgeçmiş / CV (İsteğe Bağlı)": "رزومه / CV (اختیاری)",
        "CV Dosyanızı Buraya Sürükleyin veya Seçin": "رزومه خود را اینجا بکشید یا انتخاب کنید",
        "Başvurumu Gönder": "ارسال درخواست من",
        "Sirius Global GmbH – Essen merkezli global ağımızla; sağlık sektöründe sürdürülebilir uluslararası personel istihdamı ve Dil Akademisi çözümlerinde güvenilir iş ortağınız.": "Sirius Global GmbH – با شبکه جهانی ما مستقر در اسن، شریک قابل اعتماد شما در جذب پایدار نیروی بین‌المللی در حوزه سلامت و راهکارهای آکادمی زبان.",
        "Bağlantılar": "پیوندها",
        "Sirius Dil Akademisi": "آکادمی زبان Sirius",
        "Mevzuat & Yasal (EU/DE)": "قوانین و مقررات (EU/DE)",
        "Künye (Impressum § 5 DDG)": "اطلاعات حقوقی (Impressum § 5 DDG)",
        "Gizlilik Politikası (DSGVO)": "سیاست حریم خصوصی (DSGVO)",
        "Şartlar & Koşullar (AGB)": "شرایط و ضوابط (AGB)",
        "Çerez Tercihleri (Cookies)": "تنظیمات کوکی",
        "Almanya Merkez": "دفتر مرکزی آلمان",
        "© 2026 Sirius Global GmbH. Tüm hakları saklıdır.": "© 2026 Sirius Global GmbH. تمامی حقوق محفوظ است.",
        "Yapay Zekâ ile Oluşturulan Görsellere İlişkin Bilgilendirme:": "اطلاعیه درباره تصاویر ساخته‌شده با هوش مصنوعی:",
        "Web sitemizde, bilgilendirme ve tasarım amaçlarıyla kısmen yapay zekâ tarafından oluşturulmuş veya dijital olarak hazırlanmış görseller kullanılmaktadır. Bu görseller kurgusal kişi ve durumları içerebilir ve gerçek çalışanları, adayları veya müşterileri temsil etmeyebilir.": "وب‌سایت ما برای اهداف اطلاع‌رسانی و طراحی، بخشی از تصاویر را با هوش مصنوعی یا به‌صورت دیجیتال تهیه کرده است. این تصاویر ممکن است افراد و موقعیت‌های خیالی را نشان دهند و لزوماً کارکنان، داوطلبان یا مشتریان واقعی را نمایش نمی‌دهند."
    };
    var PH = { "Örn: Dr. Ahmet Yılmaz": "z. B. Dr. Max Mustermann", "ahmet@example.com": "max@beispiel.de", "+90 532 000 0000": "z. B. +49 170 0000000" };
    var PH_EN = { "Örn: Dr. Ahmet Yılmaz": "e.g. Dr. John Smith", "ahmet@example.com": "john@example.com", "+90 532 000 0000": "e.g. +44 7700 000000" };
    var AREAS = ".top-bar, .marquee-strip, header, .site-header, .mega-dropdown-panel, .marquee, .marquee-container, .marquee-wrapper, #contact-modal, footer, .site-footer, main";
    var items = [];

    function capture() {
        var roots = document.querySelectorAll(AREAS);
        var seen = new Set();
        roots.forEach(function (root) {
            var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
            var n;
            while ((n = w.nextNode())) {
                var t = n.nodeValue.replace(/\s+/g, " ").trim();
                if (!t || seen.has(n)) continue;
                seen.add(n);
                var el = n.parentElement;
                if (!el || el.closest("script,style,#current-lang-label,.lang-option-btn,.hp-lang-m")) continue;  // dil seçici main.js yönetir
                var idx = Array.prototype.indexOf.call(el.childNodes, n);
                items.push({ el: el, idx: idx, tr: t, orig: n.nodeValue, single: el.childNodes.length === 1 });
            }
            root.querySelectorAll("[placeholder]").forEach(function (i) { i.__phTr = i.__phTr || i.getAttribute("placeholder"); });
        });
        // sekme başlığı, görsel açıklamaları ve erişilebilirlik etiketleri
        if (!window.__trTitle) window.__trTitle = document.title;
        document.querySelectorAll("[aria-label],img[alt],[title]").forEach(function (e) {
            if (e.closest(".sirius-ai-chat-window,.sirius-ai-chat-trigger")) return;
            if (e.__attrTr) return;
            e.__attrTr = {};
            ["aria-label", "alt", "title"].forEach(function (a) { var v = e.getAttribute(a); if (v && /[A-Za-zÇĞİÖŞÜçğıöşü]/.test(v)) e.__attrTr[a] = v; });
        });
    }
    function cevir(t, lang) {
        if (lang === "tr" || !t) return t;
        var dd = LANGS[lang], ss = (window.SIRIUS_SAYFA || {})[lang];
        return (dd && dd[t]) || (ss && ss[t]) || null;
    }

    var SAYFA_LANGS = { de: 1, en: 1, fr: 1, ar: 1, fa: 1 }, loading = {};
    function apply(lang) {
        if (SAYFA_LANGS[lang] && !(window.SIRIUS_SAYFA || {})[lang] && !loading[lang]) {
            loading[lang] = 1;
            var sc = document.createElement("script");
            sc.src = "i18n-sayfa-" + lang + ".js?v=v129";
            sc.onload = function () { if ((localStorage.getItem("sirius_lang") || "tr") === lang) apply(lang); };
            document.head.appendChild(sc);
        }
        items.forEach(function (it) {
            var dict = LANGS[lang], sd = (window.SIRIUS_SAYFA || {})[lang];
            var ozel = it.el.getAttribute && it.el.getAttribute("data-ceviri");
            var target = lang === "tr" ? it.tr : ((ozel && sd && sd[ozel]) || (dict && dict[it.tr]) || (sd && sd[it.tr]) || null);
            if (!target) target = it.tr;  // bu dilde çeviri yoksa önceki dilde kalmasın
            var node = it.el.childNodes[it.idx];
            if (!node || node.nodeType !== 3) {
                var texts = Array.prototype.filter.call(it.el.childNodes, function (c) { return c.nodeType === 3 && c.nodeValue.trim(); });
                if (texts.length !== 1) return;
                node = texts[0];
            }
            var ov = it.orig || node.nodeValue;
            if (lang === "tr" && it.orig) { node.nodeValue = it.orig; return; }
            var lead = ov.match(/^\s*/)[0], tail = ov.match(/\s*$/)[0];
            node.nodeValue = lead + target + tail;
        });
        // birden çok parçaya bölünmüş başlık/paragraflar: bütün hâlinde çevir
        var bol = lang !== "tr" && ((window.SIRIUS_SAYFA || {})[lang] || {}).__bolunmus;
        if (bol) {
            var gruplar = new Map();
            items.forEach(function (it) {
                var h = it.el.closest && it.el.closest("h1,h2,h3,h4,p,label");
                if (!h) return;
                if (!gruplar.has(h)) gruplar.set(h, []);
                gruplar.get(h).push(it);
            });
            gruplar.forEach(function (lst) {
                if (lst.length < 2) return;
                var v = bol[lst.map(function (x) { return x.tr; }).join("|")];
                if (!v || v.length !== lst.length) return;
                lst.forEach(function (it, i) {
                    var node = it.el.childNodes[it.idx];
                    if (!node || node.nodeType !== 3) return;
                    var ov = it.orig || node.nodeValue;
                    var lead = ov.match(/^\s*/)[0], tail = ov.match(/\s*$/)[0];
                    node.nodeValue = lead + v[i] + tail;
                });
            });
        }
        var tt = window.__trTitle || "", parca = tt.split(" | ");
        var tb = cevir(tt, lang) || (parca.length > 1 && cevir(parca[0], lang) ? cevir(parca[0], lang) + " | " + parca.slice(1).join(" | ") : null);
        document.title = lang === "tr" ? tt : (tb || tt);
        document.querySelectorAll("[aria-label],img[alt],[title]").forEach(function (e) {
            if (!e.__attrTr) return;
            Object.keys(e.__attrTr).forEach(function (a) { var x = e.__attrTr[a]; e.setAttribute(a, cevir(x, lang) || x); });
        });
        document.querySelectorAll("[placeholder]").forEach(function (i) {
            if (!i.__phTr) return;
            var x = i.__phTr, dd = LANGS[lang], ss = (window.SIRIUS_SAYFA || {})[lang];
            i.setAttribute("placeholder", lang === "tr" ? x : ((lang === "de" && PH[x]) || (lang === "en" && PH_EN[x]) || (dd && dd[x]) || (ss && ss[x]) || x));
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
