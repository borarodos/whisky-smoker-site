# Revizyon 1: tek seferde uygula

Aşağıdaki maddelerin hepsini **tek bir geçişte** uygula. Hepsi bitince bir kez build al. Sonra masaüstü (1440) ve mobil (390) ekran görüntüsüyle kontrol et. Ara adımlarda tekrar tekrar ekran görüntüsü alma. Bitince neyi değiştirdiğini kısa bir listeyle özetle.

## 1. Duman efektini tamamen kaldır
- Fareyle çalışan duman efektini (`smoke` script'i ve ilgili component kodu) sil. Sadece flag ile kapatma, kodu tamamen kaldır.
- `config.smokeEffect` ayarını ve ilgili importları da temizle.
- Manifesto bölümü efektsiz de dengeli dursun.

## 2. Hero
- **Masaüstü:** Video alanı tam ekran kaplamalı (`height: 100svh`, `object-fit: cover`, `inset: 0`). Şu an sağda ve altta boş koyu bant kalıyor. Alttaki koyu gradyanı kısalt, sadece metnin okunmasına yetecek kadar olsun.
- **Mobil:** Video tüm ekranı kaplasın, dikey kaynak kullanılsın. Logo, cümle ve CTA alt kısımda videonun üstünde dursun. Altına okunabilirlik için gradyan koy. Şu an video ekranın üst çeyreğinde kalıyor, metin altta düz siyahın üstünde.

## 3. Fotoğraf düzeltmeleri
- **"Choose your aroma" adımı ve "The aromas" bölümü:** Şu anki fotoğraflarda öndeki kapakta "ASH COLLECTOR" yazıyor. Bu bir talaş kutusu değil, kül kabı. Bu iki yerde sadece "WOOD CHIPS" etiketli kutuların göründüğü bir kare kullan. Olympus `_B063579` ile `_B063581` arasındaki karelere bak, gerekirse kırp. Kareyi gözle kontrol et.
- **"Light" adımı:** Şu anki fotoğraf boş metal hazneyi gösteriyor. Torch alevinin göründüğü bir kare kullan: Sony `DSC01131`–`DSC01136` (ARW içindeki gömülü JPEG) ya da `C0191.MP4` videosundan alevin net olduğu bir kare.
- Fotoğraf dosya adlarını değiştirme. Serdar daha sonra aynı adlarla düzenlenmiş versiyonlarını koyacak.

## 3b. Ash collector'ı ekle
Sete bir **ash collector** dahil. Mıknatıslı bir mekanizması var: talaş yakıldıktan sonra hazne içindeki tel süzgeci dışarı çekmeye ve onu içinde saklamaya yarıyor.
- **"In the case" listesi:** Ash collector'ı ekle. İngilizce metin kısa olsun, örneğin "Ash collector: magnetic, lifts the mesh out of the chamber and keeps it".
- **FAQ:** "How do I clean it?" sorusunun cevabında ash collector'ın rolünü anlat. Bilinmeyen kısımlar için TODO bırak.
- **Fotoğraf:** Şimdilik ash collector'ın göründüğü mevcut kareyi (`_B063579`/`_B063580`) placeholder olarak kullan. Dosya adı `ash-collector.jpg` olsun, Serdar sonra aynı adla değiştirecek.

## 4. Tipografi ve okunabilirlik
- Gövde metinleri (adım açıklamaları, "Inside the machine" açıklamaları, form yardım metinleri, bölüm alt metinleri) şu an yaklaşık 11px ve çok soluk.
- Masaüstünde en az 16px, mobilde 15px yap. Rengi kırık beyaz tonuna yaklaştır (ör. `rgba(236,230,220,.72)`) ki zemin üzerinde rahat okunsun.
- Küçük büyük harf etiketler ("THE RITUAL" gibi) aynı kalabilir, en az 11px olsun.

## 5. Yerleşim
- **Ritüel ızgarası (masaüstü):** Kartların yukarı aşağı kaydırması rastgele görünüyor. Ya hepsini aynı hizaya al ya da belirgin bir ritim kur (ör. çift sıradakiler sabit bir miktar aşağıda). Kararı sen ver ama tutarlı olsun.
- **"Everything, in one case" ve "Made for one":** Sol kolonda büyük boşluk kalıyor. Kolonları dengele: başlık ve metni liste ya da görsellerle aynı yükseklikte ortala veya yapışkan (sticky) yap.
- **Mobil ritüel yatay kaydırması:** Kaydırılabildiğini belli et. Altına "01 / 06" gibi bir sayaç ya da ince bir ilerleme çizgisi koy. Kartlar scroll-snap ile otursun.

## 6. Animasyonlar (sakin, az ve tutarlı)
Hepsi `prefers-reduced-motion` açıkken kapalı olsun. Tek bir IntersectionObserver yardımcısıyla yap, kütüphane ekleme.
- **Hero açılışı:** Logo, cümle ve CTA sırayla bulanıktan netleşerek gelsin. Süre yaklaşık 1,2 sn, `filter: blur(10px)` → `0`, opacity 0 → 1, aralarında 150 ms gecikme.
- **Başlıklar:** Satır satır maske içinden yukarı kayarak gelsin (overflow hidden + translateY %100 → 0). Süre 0,9 sn, yumuşak bir ease-out.
- **Fotoğraflar:** `clip-path: inset(100% 0 0 0)` → `inset(0)` ile alttan yukarı açılsın. Aynı anda görsel 1.06 → 1 ölçeklensin. Süre 1,2 sn.
- **Sayılar:** "4–9", "3" ve "10–15" görünür olunca kısa bir sayaçla gelsin (0,8 sn).
- **Aroma kartları (form):** Seçildiğinde kenar altın renge geçsin, yumuşak bir iç parlama olsun (0,3 sn).
- Bunların dışında yeni hareket ekleme.

## 7. Serdar'ın tasarım notları
<!-- Buraya kendi tasarım değişikliklerini ekle -->
