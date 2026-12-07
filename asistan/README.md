# Sirius AI Asistanı

Sitedeki sohbet penceresi (`v4/chatbot.js`) soruları bu klasördeki **Cloudflare Worker**'a gönderir.
Worker soruyu Sirius bilgi dosyasıyla birlikte bir yapay zekâ modeline sorar ve cevabı döndürür.
Cevap, ziyaretçi hangi dilde yazdıysa o dilde gelir.

**Varsayılan: Cloudflare Workers AI** (`@cf/google/gemma-4-26b-a4b-it`), ücretsiz kota günde 10.000 Neuron, ayrı anahtar gerekmez.
Her soruda önce ilgili 1–3 sayfa seçilir, sadece onlar okunur (kotayı korur). Kota dolunca o gün asistan
"şu an yanıt veremiyorum" der ve iletişim bilgilerini verir; sayaç her gün 00:00 UTC'de sıfırlanır.

**İsteğe bağlı: Claude.** `npx wrangler secret put ANTHROPIC_API_KEY` ile anahtar eklenirse otomatik olarak Claude kullanılır
(tüm bilgi dosyası okunur, daha isabetli; ücretli).

## Dosyalar
- `sabit_bilgiler.md` – Sirius'un onayladığı temel bilgiler (iletişim, ücret politikası). **Bilgi değişince burayı düzenleyin.**
- `bilgi_uret.py` – `sabit_bilgiler.md` + v4 sayfa metinlerinden `src/bilgi.js` dosyasını üretir (yasal sayfalar hariç).
- `src/index.js` – Worker kodu (talimatlar, izinli siteler, sınırlar).
- `wrangler.toml` – Cloudflare ayarı (IP başına dakikada 15 soru sınırı).

## İlk kurulum (bir kez)
1. Ücretsiz bir Cloudflare hesabı açın.
2. Bu klasörde:
   ```bash
   npm install
   npx wrangler login
   npm run deploy
   ```
4. Çıkan `https://sirius-asistan.<hesap>.workers.dev` adresini `v4/chatbot.js` içindeki `ASISTAN_URL`'e yazın. Adres boşken asistan sitede görünmez.

## Bilgi güncelleme
Site metni veya `sabit_bilgiler.md` değişince: `npm run deploy` (bilgi dosyasını yeniden üretip yayınlar).

## Notlar
- Claude modu: `claude-opus-5-5`, düşük düşünme seviyesi; bilgi dosyası önbelleğe alınır.
- Site IONOS'a taşınınca `src/index.js` içindeki `IZINLI_KAYNAKLAR` listesini kontrol edin.
- Datenschutz'a yapay zekâ asistanı paragrafı eklenmeli (mesajlar Cloudflare'e, Claude modunda Anthropic'e iletilir).
