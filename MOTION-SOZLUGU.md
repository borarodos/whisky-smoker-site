# Whisky Smoker: Motion Sözlüğü

Figma'da animasyon notu düşerken bu isimleri kullan. Code her ismi burada tarif edildiği gibi uygular. Bir değeri değiştirmek istersen notta sadece farkı yaz, örneğin: "Clip reveal, süre 1.6s".

## Ortak değerler (token'lar)
| Token | Değer | Ne için |
|---|---|---|
| `ease-out` | `cubic-bezier(.16, 1, .3, 1)` | Neredeyse her şey: hızlı başlar, yavaşça oturur |
| `ease-in-out` | `cubic-bezier(.65, 0, .35, 1)` | Görsel değişimleri, crossfade |
| `dur-s` | 0.4s | Hover, seçim, küçük durum değişiklikleri |
| `dur-m` | 0.9s | Başlıklar, metin girişleri |
| `dur-l` | 1.4s | Fotoğraflar, büyük geçişler |
| `stagger` | 0.12s | Sıralı gelen öğeler arası gecikme |
| `trigger` | Öğenin %15'i ekrana girince | Ekrana giriş animasyonları |

**Kurallar:**
- `prefers-reduced-motion` açıksa tüm hareketler kapanır, içerik doğrudan görünür.
- Her giriş animasyonu bir kez oynar. Geri kaydırınca tekrar oynamaz, scroll'a bağlı olanlar hariç.

**Teknik:** GSAP + ScrollTrigger + SplitText ve Lenis kullanılır. WebGL yalnızca "Sticky stage" geçişi için ve opsiyoneldir.

---

## Efektler

### 1. Smooth scroll
Lenis ile yumuşatılmış kaydırma. Hız ve yön değişmez, sadece hareket pürüzsüzleşir.
- **Masaüstü:** `lerp: 0.1`
- **Mobil:** Kapalı, telefonun kendi kaydırması kullanılır.
- **Erişilebilirlik:** `reduced-motion` açıksa kapalı.

### 2. Intro gate
Site siyah bir ekranla açılır: ortada logo, altında tek cümle, en altta "ENTER". Bu ekran yaş doğrulamasıyla birleşir: "Enter — I am of legal drinking age".
- **ENTER'a basınca:** Siyah perde 1.2s'de (`ease-in-out`) yukarı açılır, hero'daki video zaten oynuyordur.
- **Hatırlama:** Seçim `localStorage`'da tutulur, aynı ziyaretçi tekrar gelirse kapı gösterilmez.
- **Mobil:** Aynı.

### 3. Blur-in
Bulanıktan netleşerek gelir. Hero'daki logo, cümle ve CTA için.
- **Hareket:** opacity 0 → 1, `blur(10px)` → `0`, y 12px → 0
- **Süre ve sıra:** `dur-l`, öğeler arasında `stagger`

### 4. Line rise
Başlık satırları görünmez bir maskenin altından yukarı kayarak çıkar.
- **Uygulama:** SplitText ile satırlara bölünür, her satır `overflow: hidden` içinde.
- **Hareket:** y %105 → 0
- **Süre ve sıra:** `dur-m`, `ease-out`, satır arası 0.08s

### 5. Word light-up
Scroll'a bağlı. Paragraf kaydırdıkça kelime kelime grileşmiş halden kırık beyaza döner. İlerleyen uçtaki 2-3 kelime kısa bir an **altın** (`#B89B62`) olur.
- **Nerede:** Manifesto ve uzun tek cümleli bölümler.
- **Başlangıç ve bitiş:** Öğenin üst kenarı ekranın %80'ine gelince başlar, %30'una gelince biter.
- **Geri kaydırma:** Animasyon geri sarar.
- **Mobil:** Aynı.

### 6. Clip reveal
Fotoğraf alttan yukarı açılır, açılırken hafifçe uzaklaşır.
- **Hareket:** `clip-path: inset(100% 0 0 0)` → `inset(0)`. İçerideki görsel aynı anda `scale 1.08` → `1`.
- **Süre:** `dur-l`, `ease-out`

### 7. Sticky stage
Forge'daki 01/03 bölümünün bizdeki karşılığı. Ritüel için kullanılır.
- **Yerleşim:**
  - Bölüm ekranda sabitlenir. Yüksekliği adım sayısı × 100vh, yani 6 adım için 600vh.
  - Solda kare fotoğraf sabit durur.
  - Arkada aynı fotoğrafın tam ekran, bulanık (`blur 40px`, %35 opak) versiyonu var.
  - Sağda adım başlığı, açıklama ve üstte sayaç ("01 / 06").
- **Adım değişince:**
  - **Fotoğraf:** Masaüstünde WebGL ile yumuşak bir dağılma geçişi yapar. Bu opsiyonel; WebGL yoksa `ease-in-out` ile 0.8s'lik bir crossfade.
  - **Arka plan:** Bulanık arka plan crossfade yapar.
  - **Başlık:** Harf harf belirir, harf arası 0.03s.
  - **Sayaç:** Rakam yukarı kayarak değişir.
- **Mobil:** Fotoğraf üstte tam genişlik, metin altta. Fotoğraflar arası geçiş sadece crossfade, WebGL yok.

### 8. Zoom pass
Hero'dan sonraki bölüme geçerken scroll'a bağlı yakınlaşma.
- **Hareket:** Hero videosu `scale 1` → `1.15` olur ve %60 kararır. Sonraki bölüm üstüne biner.
- **Mobil:** Sadece kararma, scale yok.

### 9. Count-up
Sayılar görünür olunca sayarak gelir: "4–9", "3" ve "10–15".
- **Süre:** 0.8s, `ease-out`
- **Aralık olan sayılarda:** Önce ilk sayı sayar, sonra ikinci.

### 10. Progress line
Ekranın en altında, tüm genişlikte 1px'lik bir çizgi.
- **Renkler:** Arka planı %15 opak beyaz, dolan kısmı altın.
- **Davranış:** Sayfa ilerledikçe dolar.
- **Mobil:** Aynı.

### 11. Hover: fill sweep
Butonların hover'ında altın dolgu soldan sağa süpürür, yazı rengi koyulaşır.
- **Süre:** `dur-s`
- **Mobil:** Yok.

### 12. Hover: lift
Görsellerin hover'ında görsel `scale 1.03` olur, `dur-m`.
- **Mobil:** Yok.

### 13. Select glow
Formdaki aroma kartı seçilince kenar altına döner ve hafif bir iç parlama olur.
- **Süre:** `dur-s`

---

## Figma notu kalıbı
Her bölümün yanına bu formatta yaz:

```
[Bölüm adı] — Efekt: Line rise (başlık), Clip reveal (fotoğraf)
Sıra: başlık → 0.2s sonra fotoğraf
Mobil: aynı
Değişiklik: Clip reveal süresi 1.6s
```

Sözlükte olmayan yeni bir efekt istersen şunları yaz: **ne hareket ediyor**, **ne zaman**, **nereden nereye**, **süre** ve **mobilde ne olacak**.
