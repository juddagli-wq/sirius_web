/* ==========================================
   SIRIUS AI ASİSTANI
   Sorular Cloudflare Worker'a (asistan/ klasörü) gider; o da Sirius
   bilgi dosyasıyla Claude'a sorar. Cevap, sorunun yazıldığı dilde gelir.
   ========================================== */

(function () {
    // Worker yayına alınınca adresi buraya yazın (örn. https://sirius-asistan.<hesap>.workers.dev)
    const ASISTAN_URL = 'https://sirius-asistan.sirius-asistan.workers.dev';
    const SITE_TABAN = 'https://www.siriusglobal.de/';

    const UI = {
        tr: { badge: 'AI ASİSTAN', title: 'Sirius AI Asistanı', sub: 'Sorularınızı her dilde yanıtlar',
              hello: 'Merhaba! Ben <strong>Sirius AI Asistanı</strong>. Almanca kursları, mesleki denklik, vize, iş bulma ve Almanya’da yaşam hakkında sorularınızı yanıtlayabilirim. Hangi dilde yazarsanız o dilde cevap veririm.',
              ph: 'Sorunuzu yazın…', open: 'Asistanı aç', close: 'Kapat', send: 'Gönder',
              chips: ['Hizmetleriniz nelerdir?', 'Denklik süreci nasıl işliyor?', 'Almanca kursu ücretleri nedir?', 'İşe yerleştirme ücretli mi?'],
              err: 'Şu anda yanıt veremiyorum. Lütfen <a href="tel:+4920132076856">+49 201 32076856</a> veya <a href="mailto:info@siriusglobal.de">info@siriusglobal.de</a> üzerinden bize ulaşın.',
              busy: 'Çok fazla soru gönderildi, lütfen bir dakika sonra tekrar deneyin.',
              note: 'Yapay zekâ yanıtıdır, bağlayıcı değildir.' },
        de: { badge: 'KI-ASSISTENT', title: 'Sirius KI-Assistent', sub: 'Beantwortet Fragen in jeder Sprache',
              hello: 'Hallo! Ich bin der <strong>Sirius KI-Assistent</strong>. Ich beantworte Ihre Fragen zu Deutschkursen, Anerkennung, Visum, Jobsuche und dem Leben in Deutschland – in der Sprache, in der Sie schreiben.',
              ph: 'Ihre Frage…', open: 'Assistent öffnen', close: 'Schließen', send: 'Senden',
              chips: ['Welche Leistungen bieten Sie an?', 'Wie läuft die Anerkennung ab?', 'Was kosten die Deutschkurse?', 'Ist die Vermittlung kostenpflichtig?'],
              err: 'Ich kann gerade nicht antworten. Bitte kontaktieren Sie uns unter <a href="tel:+4920132076856">+49 201 32076856</a> oder <a href="mailto:info@siriusglobal.de">info@siriusglobal.de</a>.',
              busy: 'Zu viele Anfragen – bitte versuchen Sie es in einer Minute erneut.',
              note: 'KI-generierte Antwort, unverbindlich.' },
        en: { badge: 'AI ASSISTANT', title: 'Sirius AI Assistant', sub: 'Answers your questions in any language',
              hello: 'Hello! I’m the <strong>Sirius AI Assistant</strong>. I can answer your questions about German courses, recognition of qualifications, visas, finding a job and life in Germany – in whatever language you write.',
              ph: 'Type your question…', open: 'Open assistant', close: 'Close', send: 'Send',
              chips: ['What services do you offer?', 'How does recognition work?', 'How much are the German courses?', 'Is job placement free?'],
              err: 'I can’t answer right now. Please contact us at <a href="tel:+4920132076856">+49 201 32076856</a> or <a href="mailto:info@siriusglobal.de">info@siriusglobal.de</a>.',
              busy: 'Too many requests – please try again in a minute.',
              note: 'AI-generated answer, not binding.' },
        fr: { badge: 'ASSISTANT IA', title: 'Assistant IA Sirius', sub: 'Répond dans toutes les langues',
              hello: 'Bonjour ! Je suis l’<strong>assistant IA de Sirius</strong>. Je réponds à vos questions sur les cours d’allemand, la reconnaissance des diplômes, le visa, la recherche d’emploi et la vie en Allemagne – dans la langue de votre message.',
              ph: 'Votre question…', open: 'Ouvrir l’assistant', close: 'Fermer', send: 'Envoyer',
              chips: ['Quels services proposez-vous ?', 'Comment fonctionne la reconnaissance ?', 'Quel est le prix des cours d’allemand ?', 'Le placement est-il payant ?'],
              err: 'Je ne peux pas répondre pour le moment. Contactez-nous au <a href="tel:+4920132076856">+49 201 32076856</a> ou à <a href="mailto:info@siriusglobal.de">info@siriusglobal.de</a>.',
              busy: 'Trop de demandes – veuillez réessayer dans une minute.',
              note: 'Réponse générée par IA, sans engagement.' },
        ar: { badge: 'المساعد الذكي', title: 'مساعد Sirius الذكي', sub: 'يجيب عن أسئلتك بأي لغة',
              hello: 'مرحبًا! أنا <strong>مساعد Sirius الذكي</strong>. أجيب عن أسئلتك حول دورات اللغة الألمانية ومعادلة الشهادات والتأشيرة والبحث عن عمل والحياة في ألمانيا، باللغة التي تكتب بها.',
              ph: 'اكتب سؤالك…', open: 'فتح المساعد', close: 'إغلاق', send: 'إرسال',
              chips: ['ما هي خدماتكم؟', 'كيف تتم معادلة الشهادة؟', 'كم تكلفة دورات اللغة الألمانية؟', 'هل خدمة التوظيف مدفوعة؟'],
              err: 'لا أستطيع الرد الآن. يرجى التواصل معنا على <a href="tel:+4920132076856">+49 201 32076856</a> أو <a href="mailto:info@siriusglobal.de">info@siriusglobal.de</a>.',
              busy: 'طلبات كثيرة جدًا، يرجى المحاولة بعد دقيقة.',
              note: 'إجابة مولّدة بالذكاء الاصطناعي وغير ملزمة.' },
        fa: { badge: 'دستیار هوشمند', title: 'دستیار هوشمند Sirius', sub: 'به هر زبانی پاسخ می‌دهد',
              hello: 'سلام! من <strong>دستیار هوشمند Sirius</strong> هستم. به پرسش‌های شما درباره دوره‌های زبان آلمانی، ارزشیابی مدرک، ویزا، کاریابی و زندگی در آلمان پاسخ می‌دهم؛ به همان زبانی که می‌نویسید.',
              ph: 'پرسش خود را بنویسید…', open: 'باز کردن دستیار', close: 'بستن', send: 'ارسال',
              chips: ['چه خدماتی ارائه می‌دهید؟', 'روند ارزشیابی مدرک چگونه است؟', 'هزینه دوره‌های زبان آلمانی چقدر است؟', 'آیا کاریابی هزینه دارد؟'],
              err: 'در حال حاضر نمی‌توانم پاسخ دهم. لطفاً با <a href="tel:+4920132076856">+49 201 32076856</a> یا <a href="mailto:info@siriusglobal.de">info@siriusglobal.de</a> تماس بگیرید.',
              busy: 'درخواست‌ها زیاد است؛ لطفاً یک دقیقه دیگر دوباره امتحان کنید.',
              note: 'پاسخ تولیدشده با هوش مصنوعی، غیرالزام‌آور.' }
    };

    const dil = () => { const l = localStorage.getItem('sirius_lang') || 'tr'; return UI[l] ? l : 'tr'; };
    const t = (k) => UI[dil()][k];
    const gecmis = []; // {role, content}

    // Model cevabını güvenli HTML'e çevir: önce kaçış, sonra **kalın**, liste, bağlantı
    function bicimle(metin) {
        let s = metin.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
        s = s.replace(/(https?:\/\/[^\s<)]+[^\s<).,;:!?])/g, (u) => {
            let href = u;
            // Test sitesinde site içi bağlantılar bulunulan sitede açılsın
            if (u.startsWith(SITE_TABAN) && location.origin + '/' !== SITE_TABAN) href = u.replace(SITE_TABAN, '');
            const etiket = u.replace(/^https?:\/\/(www\.)?/, '');
            const dis = !href.startsWith('http') || href.includes('siriusglobal.de') ? '' : ' target="_blank" rel="noopener"';
            return `<a href="${href}"${dis}>${etiket}</a>`;
        });
        s = s.replace(/(\+49[\d ()]{8,18}\d)/g, (n) => `<a href="tel:${n.replace(/[^\d+]/g, '')}">${n}</a>`);
        s = s.replace(/([\w.+-]+@siriusglobal\.de)/g, '<a href="mailto:$1">$1</a>');
        s = s.replace(/^[-•] (.*)$/gm, '• $1');
        return s.replace(/\n/g, '<br>');
    }

    function createChatbotUI() {
        const triggerBtn = document.createElement('button');
        triggerBtn.className = 'sirius-ai-trigger-btn';
        triggerBtn.innerHTML = '<i class="fa-solid fa-robot"></i><span class="sirius-ai-badge"></span>';

        const chatWindow = document.createElement('div');
        chatWindow.className = 'sirius-ai-chat-window';
        chatWindow.setAttribute('translate', 'no');
        chatWindow.innerHTML = `
            <div class="sirius-ai-chat-header">
                <div class="sirius-ai-avatar-box">
                    <div class="sirius-ai-avatar"><i class="fa-solid fa-brain"></i></div>
                    <div class="sirius-ai-header-info"><h4 data-k="title"></h4><span data-k="sub"></span></div>
                </div>
                <button class="sirius-ai-close-btn"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <div class="sirius-ai-chat-messages" id="sirius-ai-messages" aria-live="polite">
                <div class="sirius-ai-msg bot" dir="auto" data-k="hello"></div>
                <div class="sirius-ai-quick-options"></div>
            </div>
            <div class="sirius-ai-chat-input-container">
                <input type="text" class="sirius-ai-input" id="sirius-ai-input-field" name="sirius-ai-soru" autocomplete="off" maxlength="1000" dir="auto">
                <button class="sirius-ai-send-btn" id="sirius-ai-send-trigger"><i class="fa-solid fa-paper-plane"></i></button>
            </div>
            <div class="sirius-ai-note" data-k="note" style="font-size:.7rem;color:#64748b;text-align:center;padding:4px 10px 8px;background:#fff"></div>`;

        document.body.appendChild(triggerBtn);
        document.body.appendChild(chatWindow);

        const inputField = chatWindow.querySelector('#sirius-ai-input-field');
        const sendBtn = chatWindow.querySelector('#sirius-ai-send-trigger');
        const closeBtn = chatWindow.querySelector('.sirius-ai-close-btn');
        const messages = chatWindow.querySelector('#sirius-ai-messages');
        const chipBox = chatWindow.querySelector('.sirius-ai-quick-options');

        function metinleriYaz() {
            triggerBtn.querySelector('.sirius-ai-badge').textContent = t('badge');
            triggerBtn.setAttribute('aria-label', t('open'));
            closeBtn.setAttribute('aria-label', t('close'));
            sendBtn.setAttribute('aria-label', t('send'));
            inputField.placeholder = t('ph');
            inputField.setAttribute('aria-label', t('ph'));
            chatWindow.querySelectorAll('[data-k]').forEach((el) => { el.innerHTML = t(el.dataset.k); });
            if (chipBox.isConnected) {
                chipBox.innerHTML = '';
                t('chips').forEach((q) => {
                    const b = document.createElement('button');
                    b.className = 'sirius-ai-chip';
                    b.dataset.query = q;
                    b.textContent = q;
                    chipBox.appendChild(b);
                });
            }
        }
        metinleriYaz();
        // Site dili değişince asistan metinleri de değişsin
        new MutationObserver(metinleriYaz).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

        triggerBtn.addEventListener('click', () => chatWindow.classList.toggle('active'));
        closeBtn.addEventListener('click', () => chatWindow.classList.remove('active'));

        if (!sessionStorage.getItem('sirius_ai_popup_seen')) {
            setTimeout(() => {
                chatWindow.classList.add('active');
                sessionStorage.setItem('sirius_ai_popup_seen', 'true');
            }, 3500);
        }

        function balon(sinif, html) {
            const d = document.createElement('div');
            d.className = 'sirius-ai-msg ' + sinif;
            d.setAttribute('dir', 'auto');
            d.innerHTML = html;
            messages.appendChild(d);
            messages.scrollTop = messages.scrollHeight;
            return d;
        }

        let bekliyor = false;
        async function sendMessage(queryText) {
            const text = (queryText || inputField.value).trim().slice(0, 1000);
            if (!text || bekliyor) return;
            if (chipBox.isConnected) chipBox.remove();
            const u = balon('user', '');
            u.textContent = text;
            inputField.value = '';
            gecmis.push({ role: 'user', content: text });

            bekliyor = true;
            sendBtn.disabled = true;
            const yaziyor = balon('bot', '<span class="sirius-ai-typing">•••</span>');
            let html;
            try {
                if (!ASISTAN_URL) throw new Error('adres yok');
                const r = await fetch(ASISTAN_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ mesajlar: gecmis, dil: dil(), sayfa: location.pathname.split('/').pop() || 'index.html' })
                });
                const veri = await r.json().catch(() => ({}));
                if (r.status === 429) html = t('busy');
                else if (veri.yanit) {
                    gecmis.push({ role: 'assistant', content: veri.yanit });
                    html = bicimle(veri.yanit);
                } else html = t('err');
            } catch (e) {
                html = t('err');
            }
            // Cevapsız kalan soruyu geçmişten çıkar (sıra user/assistant olarak kalsın)
            if (gecmis.length && gecmis[gecmis.length - 1].role === 'user') gecmis.pop();
            yaziyor.innerHTML = html;
            messages.scrollTop = messages.scrollHeight;
            bekliyor = false;
            sendBtn.disabled = false;
            inputField.focus();
        }

        sendBtn.addEventListener('click', () => sendMessage());
        inputField.addEventListener('keydown', (e) => { if (e.key === 'Enter') sendMessage(); });
        messages.addEventListener('click', (e) => {
            if (e.target.classList.contains('sirius-ai-chip')) sendMessage(e.target.dataset.query);
        });
    }

    // Worker adresi girilmeden asistan gösterilmez (cevap veremeyen bir pencere çıkmasın)
    if (ASISTAN_URL) document.addEventListener('DOMContentLoaded', createChatbotUI);
})();
