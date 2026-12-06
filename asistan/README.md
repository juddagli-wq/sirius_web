# Sirius AI Asistanı

Sitedeki sohbet penceresi (`v4/chatbot.js`) soruları bu klasördeki **Cloudflare Worker**'a gönderir.
Worker, soruyu Sirius bilgi dosyasıyla birlikte Claude'a (Anthropic) sorar ve cevabı döndürür.
Cevap, ziyaretçi hangi dilde yazdıysa o dilde gelir. API anahtarı yalnızca Cloudflare'de saklanır.

## Dosyalar
- `sabit_bilgiler.md` – Sirius'un onayladığı temel bilgiler (iletişim, ücret politikası). **Bilgi değişince burayı düzenleyin.**
- `bilgi_uret.py` – `sabit_bilgiler.md` + v4 sayfa metinlerinden `src/bilgi.js` dosyasını üretir (yasal sayfalar hariç).
- `src/index.js` – Worker kodu (talimatlar, izinli siteler, sınırlar).
- `wrangler.toml` – Cloudflare ayarı (IP başına dakikada 15 soru sınırı).

## İlk kurulum (bir kez)
1. Anthropic Console'da hesap açın, ödeme yöntemi ekleyin ve bir API anahtarı oluşturun (console.anthropic.com). Aylık harcama limiti koymanız önerilir.
2. Ücretsiz bir Cloudflare hesabı açın.
3. Bu klasörde:
   ```bash
   npm install
   npx wrangler login
   npx wrangler secret put ANTHROPIC_API_KEY   # anahtarı burada yapıştırın
   npm run deploy
   ```
4. Çıkan `https://sirius-asistan.<hesap>.workers.dev` adresini `v4/chatbot.js` içindeki `ASISTAN_URL`'e yazın. Adres boşken asistan sitede görünmez.

## Bilgi güncelleme
Site metni veya `sabit_bilgiler.md` değişince: `npm run deploy` (bilgi dosyasını yeniden üretip yayınlar).

## Notlar
- Model: `claude-opus-5-5`, düşük düşünme seviyesi; bilgi dosyası önbelleğe alınır, soru başına maliyet yaklaşık 1 sent.
- Site IONOS'a taşınınca `src/index.js` içindeki `IZINLI_KAYNAKLAR` listesini kontrol edin.
- Datenschutz'a yapay zekâ asistanı paragrafı eklenmeli (mesajlar Anthropic'e iletilir).
