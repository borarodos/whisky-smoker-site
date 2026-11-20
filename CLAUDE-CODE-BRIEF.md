# Whisky Smoker: Web Sitesi Brief'i (Claude Code için)

## Proje
"Whisky Smoker · Premium Edition" için tek ürünlü, karanlık temalı, sade ve "cool" bir tanıtım ve sipariş sitesi. Ürün el yapımı, kişiye özel hazırlanabiliyor ve fiyatı premium (≈30.000 TL).
Sitenin hissi: loş bir bar, ceviz ve duman. Sakin ve kendinden emin. Bağırmayan bir lüks, gösteriş yok. Görüntüler anlatır, metin az ve kısa kalır.

**Site dili: sadece İngilizce.** Bütün metinler İngilizce yazılacak.

## Ürün bilgileri (doğrulanmış, metinleri bunlardan yaz)
- **Ahşap:** masif, yıllanmış kök ceviz. Şimdilik İngilizcede "aged solid walnut" yaz. <!-- TODO: burl (damarlı kök) olup olmadığı Bora'dan teyit edilecek; teyit gelirse "solid burl walnut" -->
- **Ölçüler:**
  - Smoker gövdesi: 28 × 40 × 7 cm, yaklaşık 2 kg
  - Taşıma kutusu: 63 × 33 × 13 cm, toplam 6–7 kg
- **Mekanizma:** Talaş haznede torch ile yakılıyor. İçerideki bir **fan**, dumanı **bakır boru** üzerinden cam fanusun (dome) altındaki bardağa taşıyor.
- **Enerji:** dahili **3700 mAh batarya**, **USB-C** ile şarj, uzun kullanım.
- **Ritüel:** viskiyi bardağa koy → bardağı tahtaya yerleştir, fanusu kapat → hazneye talaş koy, torch ile yak → **4–9 saniye** duman ver → fanus bardağın üstünde **3 dakika** beklesin → fanusu kaldır, servis et.
- **Kutuda:** mekanizmalı ceviz gövde, **cam fanus**, **torch/çakmak**, **3 çeşit talaş**. Talaşları müşteri **5 aroma** arasından seçiyor:
  1. Cherry Wood & Cinnamon
  2. Cherry Wood & Orange
  3. Apple Wood & Orange
  4. Oak Wood & Orange
  5. Almond Wood (mild flavor)

  Talaş kutuları siyah, yuvarlak ve altın etiketli ("WHISKY SMOKER · WOOD CHIPS"). Görselleri sonra AI ile düzenlenecek, şimdilik _B063579/_B063580'i placeholder olarak kullan.
- **T şeklindeki metal saplar:** mekanizmayı ahşap kutudan çıkarmak için kullanılıyor.
- **Taşıma kutusu:** siyah, kapağında logo lazer gravürlü, içi süngerli.
- **Kişiselleştirme:** isme özel hazırlanabiliyor. Kutunun içinde imzalı/isimli bir ahşap plaka var. <!-- TODO: ek ücret, gravür alanları -->
- **Sipariş modeli:** Siteden doğrudan satın alma yok, sepet ve ödeme olmayacak. Sipariş bir **başvuru formu** ile yapılıyor. Form gönderildikten sonra Bora kişiyle iletişime geçiyor. Premium hissin bir parçası olarak bu bir "başvuru / sıra" deneyimi gibi hissettirmeli.
- **Teslim süresi:** 10–15 gün. Opsiyonel, ek ücretli bir **hızlı sipariş (express)** seçeneği var. <!-- TODO: express ücreti ve süresi -->
- <!-- TODO: fiyat sitede gösterilecek mi, garanti, kargo bölgesi -->

## Sipariş başvuru formu
- Statik sitede çalışmalı. Bir form servisi kullan (Web3Forms ya da Formspree) veya Cloudflare Pages Function ile e-posta gönder. Gelen başvurular Bora'nın e-postasına düşmeli. <!-- TODO: Bora'nın e-posta adresi -->
- **Alanlar:**
  - Ad soyad, e-posta, telefon, şehir/ülke
  - Kişiselleştirme için isim (kutudaki plakaya yazılacak)
  - **5 aromadan tam 3 seçim** (checkbox kartları, 3'ten fazlası seçilemesin)
  - Express teslim (opsiyonel, "additional fee" notuyla)
  - Not alanı
  - KVKK/gizlilik onayı <!-- TODO: aydınlatma metni -->
- Gönderim sonrası teşekkür ekranı sakin ve premium olsun, örneğin: "Your request has been received. We'll be in touch personally." Spam koruması için honeypot alanı ekle.

Ürün hakkında bilgi uydurma. Yukarıda olmayan bir bilgi gerekirse görünür bir `TODO:` bırak.

## Teknik
- **Astro** (statik çıktı), vanilla CSS ve minimal JS. UI kütüphanesi kullanma.
- Hosting: **Cloudflare Pages**. Domain henüz alınmadı, şimdilik `*.pages.dev` adresi kullanılacak. Domain sonradan bağlanacak.
- Cloudflare Pages'te tek dosya limiti 25 MB, her asset bunun altında kalmalı.
- Görseller `astro:assets` ile AVIF/WebP, responsive `srcset`, lazy load.
- Lighthouse mobil performans ≥ 90. Hero'da önce poster görünsün, video sonra yüklensin.
- `prefers-reduced-motion` açıksa video oynamasın, poster kalsın, efektler kapansın.
- Metinler `src/content/` altında tek dosyada dursun ki kolay düzenlenebilsin.

## Marka
- Logo dosyaları `_site_assets/brand/` klasöründe:
  - `whisky-smoker-logo.svg`: altın renkli, kırpılmış
  - `whisky-smoker-logo-mono.svg`: `currentColor`
  - `whisky-smoker-logo-original.pdf`: orijinal Illustrator çıktısı
- Logoya dokunma, yeniden çizme, renk ya da oranını değiştirme.
- **Vurgu rengi logodaki altın: `#B89B62`.** Az kullan: logo, ince çizgiler, küçük etiketler, CTA.
- Logodaki harfler klasik Roma kapitalleri (Trajan benzeri). Site tipografisi bununla uyumlu olsun:
  - Başlıklarda zarif, ince bir serif.
  - Küçük etiketlerde geniş harf aralıklı büyük harf ("PREMIUM EDITION" gibi).
  - Gövdede sade, okunaklı bir sans.
  - Logonun fontunu başlıklarda taklit etme.

## Tasarım yönü
- Tamamen karanlık. Arka plan sıcak bir neredeyse-siyah (ör. `#0e0c0a`). Metin kırık beyaz/duman rengi.
- Bol boşluk, büyük ve tam genişlik görseller, kısa satırlar.
- Hareket sadece yavaş fade ve opacity geçişleri. Parallax, scroll-jacking ve bounce yok.
- Önce `frontend-design` skill'ini oku, tasarım kararlarını ona göre ver.

## Sayfa yapısı (tek sayfa)
1. **Hero:** tam ekran, loop eden duman videosu. Üzerinde logo (ya da kısa bir başlık), tek cümle ve tek CTA ("Request yours", başvuru formuna kaydırır). Videonun altına koyu bir gradyan koy ki metin okunsun. Metni sol tarafa, takımın koyu alanına yerleştir, fanusun üstüne gelmesin.
2. **Manifesto:** 2–3 cümle, büyük tipografi. Dumanın viskiye kattığını anlatsın.
3. **The ritual:** 6 adım. Her adımda bir fotoğraf ve bir cümle: Pour → Choose your aroma → Light → Smoke (4–9 s) → Rest (3 min) → Lift & serve. "4–9 s" ve "3 min" sayıları tipografik olarak öne çıksın.
4. **Inside the machine:** fan, bakır boru, 3700 mAh batarya, USB-C, kök ceviz. Sade, teknik ama sıcak bir anlatım ve bir detay fotoğrafı.
5. **Süreç filmi:** büyük poster, ortada sade bir play butonu. Tıklayınca self-hosted video sesli oynar (native controls). YouTube kullanma. Film henüz hazır değil, placeholder koy.
6. **In the case:** açık kutunun fotoğrafı ve içerik listesi (gövde, fanus, torch, 3 talaş, kişisel plaka).
7. **Made for one:** kişiselleştirme. İmzalı plaka ve kapak gravürünün yakın çekimleri.
8. **The aromas:** 5 aroma kartı. "Choose three" anlatımı.
9. **Request yours:** başvuru formu, teslim süresi (10–15 gün ve express seçeneği), ölçü ve ağırlık özeti. Fiyat için TODO bırak.
10. **FAQ:** akordeon. Şarj, temizlik, talaş yenileme gibi sorular. Cevabı bilinmeyenlere TODO bırak.
11. **Footer:** logo, Instagram, iletişim.

## Duman etkileşimi (opsiyonel, en son yapılacak)
- **Sadece masaüstünde ve fare olan cihazlarda** (`(hover: hover) and (pointer: fine)`): tek bir bölümde, önerim Manifesto ya da Order, imleç hareket ettikçe hafifçe kıvrılan bir duman efekti.
- WebGL tabanlı, düşük çözünürlüklü bir fluid ya da noise simülasyonu kullan. Çok düşük opaklıkta, sıcak gri/duman tonlarında olsun.
- Bölüm görünürken başlasın, görünmezken dursun. Sayfa performansını bozmasın, lazy import edilsin.
- **Mobilde ve `prefers-reduced-motion` açıkken tamamen kapalı.** Yerine statik bir görsel ya da hiçbir şey olmasın, touch etkileşimi ekleme.
- Bir config flag'i ile tamamen kapatılabilsin. Süs olmalı, oyuncak değil.

## Asset'ler
Ana klasör: `/Volumes/4TB-01/Arsiv-Ham/Whiskey-Smoker-Bora/Cekim/`. Ham dosyaları asla değiştirme, sadece oku.

**Hazır olanlar (`_site_assets/`):**
- **`hero-v2/` klasörünü kullan.** Bu, dumanın fanustan taştığı an: 4 kat yavaşlatılmış, 10 saniyelik loop. Eski `hero/` klasörü yedek, kullanma.
- `hero-v2/hero-desktop.mp4` + `.webm` (1920×1080, 10 sn kusursuz loop, sessiz) ve `hero-desktop-poster.jpg`
- `hero-v2/hero-mobile.mp4` + `.webm` (608×1080 dikey kırpım) ve `hero-mobile-poster.jpg`
- Bu videolar web için encode edildi. **Tekrar encode etme**, olduğu gibi kullan.
- `<video autoplay muted loop playsinline preload="metadata" poster=…>`. Mobil ya da masaüstü kaynağını ekran oranına göre seç.
- `brand/`: logo dosyaları

**Ham çekimler (fotoğraflar sonra grade edilip export edilecek, o zamana kadar placeholder kullan):**
- `Sina-Makina/Foto/*.ARW`: Sony, dikey. Gömülü JPEG önizlemelerini placeholder olarak çıkarabilirsin.
- `Olympus/*.JPG`
- `Telefon/*.JPG`

Önerilen kareler:
- **Ritüel:** _B063538–543 (fanusun kalkışı), DSC01107–1111 (döküm), _B063582 (talaş haznesi)
- **Duman:** DSC01138–1140, DSC01163–1166, DSC01203–1206, DSC01217–1222
- **Kutu:** _B063574 (kapak logosu), _B063590–592 (açık kutu), _B063579 (talaş kutuları)
- **Kişiselleştirme:** _B063588 (plaka)
- **Servis:** _B063546–548

**Süreç filmi** sonra gelecek (`assets-src/film.mp4`). Geldiğinde 1080p H.264 + AAC 128k olarak encode et, ≤ 24 MB, poster karesini de çıkar. Bunun için `scripts/encode-film.sh` yaz.

## Çalışma şekli
- Önce proje iskeletini kur, tüm sayfayı placeholder'larla uçtan uca çıkar. Sonra bölüm bölüm incelt. Duman etkileşimini en sona bırak.
- Localhost'ta çalıştır. Her büyük adımdan sonra masaüstü (1440) ve mobil (390) ekran görüntüsü alıp kendin kontrol et.
- Uydurma metin, sahte yorum ya da sahte rakam yazma. Bilinmeyen her şey için görünür bir `TODO:` bırak.
