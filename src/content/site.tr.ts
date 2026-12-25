/**
 * Turkish copy of the home page (/tr/). Same structure as site.ts; keep the facts in step when a text or price changes.
 * Written as Turkish copy, not a word-for-word translation. The wood chips are called "talaş" throughout.
 */
import { site } from './site';

export const siteTr = {
  ...site,
  meta: {
    ...site.meta,
    title: 'El Yapımı Ceviz Viski Tütsüleme Seti · Whisky Smoker Machine',
    description:
      'Masif cevizden el yapımı viski tütsüleme seti. Cam fanusu, pürmüzü ve aromalı talaşlarıyla tek çantada, adınıza özel hazırlanır.',
  },

  nav: { cta: 'Sipariş' },

  hero: {
    label: 'Premium Edition',
    line: 'Yıllanmış cevizden, el yapımı. Viskinize üç dakikada gerçek ağaç dumanı.',
    cta: 'Sipariş verin',
  },

  manifesto: {
    label: 'Neden duman?',
    lines: [
      'Duman, bilinen en eski baharattır.',
      'Cam fanusun altında viskiye yavaşça siner. Ağacın kokusunu ve sıcaklığını taşır, tadı damakta daha uzun kalır.',
    ],
  },

  ritual: {
    label: 'Ritüel',
    title: 'Altı adım, üç dakika.',
    steps: [
      { n: 'I', title: 'Doldurun', text: 'Viskinizi kadehe koyun.', image: 'ritual-pour' },
      { n: 'II', title: 'Aromanızı seçin', text: 'Kadehi yerine koyun, fanusu kapatın, hazneye talaşı ekleyin.', image: 'ritual-aroma' },
      { n: 'III', title: 'Ateşleyin', text: 'Talaşı pürmüzle yakın, fanı açın.', image: 'ritual-light' },
      { n: 'IV', title: 'Duman dolsun', text: 'Fan, dumanı bakır borudan fanusun içine taşır.', image: 'ritual-smoke' },
      { n: 'V', title: 'Bekleyin', text: 'Duman viskiye sinerken fanusu kapalı tutun.', image: 'ritual-rest' },
      { n: 'VI', title: 'Kaldırın, sunun', text: 'Fanusu kaldırın, kadehi ikram edin.', image: 'ritual-lift' },
    ],
  },

  craft: {
    title: 'Baştan sona el işçiliği',
    text: 'Her gövde yıllanmış masif cevizden, usta ellerde şekillenir.',
  },

  machine: {
    label: 'Cihazın içinde',
    title: 'Dışı ceviz, içi sessiz bir teknoloji.',
    specs: [
      { name: 'Fan', text: 'Dumanı hazneden çeker.' },
      { name: 'Bakır boru', text: 'Dumanı cam fanusa taşır.' },
      { name: '3700 mAh', text: 'Uzun süre kullanabileceğiniz dahili şarjlı pil.' },
      { name: 'USB-C', text: 'Tek kabloyla şarj edilir.' },
      { name: 'Yıllanmış masif ceviz', text: 'Elde işlenmiş gövde.' },
    ],
  },

  film: { ...site.film, label: 'Film', title: 'Ağaçtan dumana.', soon: 'Yakında' },

  case: {
    label: 'Çantada neler var?',
    title: 'Her şey tek çantada.',
    items: ['Ceviz gövde ve mekanizması', 'Cam fanus', 'Pürmüz', 'Üç kavanoz aromalı talaş', 'Adınıza özel plaka'],
    note: 'Siyah taşıma çantasının kapağında lazerle işlenmiş logo, içinde koruyucu sünger var. Mekanizmayı T biçimli metal kollarından tutup ceviz gövdeden çıkarırsınız.',
    gallery: [
      { image: 'case-closed', alt: 'Kapağında Whisky Smoker logosu olan kapalı siyah taşıma çantası' },
      { image: 'case-board-detail', alt: 'T biçimli metal kollarıyla ceviz gövde ve kapakta baş harfler işlenmiş ceviz plaka' },
      { image: 'case-open-full', alt: 'Ceviz cihaz, cam fanus, talaş kavanozları ve imzalı ceviz plakayla açık çanta' },
    ],
  },

  personal: {
    label: 'Kişiye özel',
    title: 'Üzerinde sizin adınız.',
    text: 'Adınızı çantanın dışına ve içindeki imzalı plakaya işliyoruz. Bunun için ek ücret almıyoruz.',
    more: 'Aklınızda farklı bir tasarım varsa bize anlatın, size özel çalışalım. Ek ücreti tasarıma göre birlikte belirleriz.',
    captions: ['Kapak', 'Plaka'],
  },

  aromas: {
    label: 'Aromalar',
    title: 'Üç aroma seçin.',
    text: 'Her çantada üç kavanoz aromalı talaş var. Beş aromadan hangilerini istediğinize siz karar verirsiniz.',
    list: [
      { n: 'I', wood: 'Kiraz ağacı', image: 'aroma-cherry-cinnamon', note: '& tarçın', text: 'Sıcak, hafif tatlı, hafif baharatlı. İçkinize derinlik katar.' },
      { n: 'II', wood: 'Kiraz ağacı', image: 'aroma-cherry-orange', note: '& portakal', text: 'Yumuşak ve meyvemsi, hafif narenciyeli. Damakta ferah bir tat bırakır.' },
      { n: 'III', wood: 'Elma ağacı', image: 'aroma-apple-orange', note: '& portakal', text: 'Hafif, zarif ve ferah. Yumuşak meyve notaları portakalın canlılığıyla buluşur.' },
      { n: 'IV', wood: 'Meşe ağacı', image: 'aroma-oak-orange', note: '& portakal', text: 'Yoğun, derin ve odunsu. Portakalın ferahlığı meşenin güçlü karakterini dengeler.' },
      { n: 'V', wood: 'Badem ağacı', image: 'aroma-almond', note: 'Yumuşak aroma', text: 'Yumuşak ve zarif. Duman geri planda kalır, içkinizin kendi tadı öne çıkar.' },
    ],
    source: {
      label: 'Talaşın hikâyesi',
      title: 'Doğadan gelir, özenle işlenir.',
      paragraphs: [
        'Talaşlarımızı Türkiye’de, gıdayla temasa uygunluğu gözeterek, kontrollü bir süreçle üretiyoruz.',
        'Bunun için ağaç kesmiyoruz. Mevsimlik budamadan çıkan ve normalde değerlendirilmeyecek kalın dalları kullanıyoruz. Dallar yaklaşık iki yıl boyunca açık havada, kendiliğinden kuruyor.',
        'Kuruyan dalları, kaliteyi bozabilecek kabuk ve budaklarından arındırıyoruz. Sonra özenle talaş hâline getirip ozonla işliyoruz.',
        'Son olarak seçilmiş doğal meyve içerikleriyle aromalandırıyor, el değmeden paketliyoruz.',
      ],
      close: 'Boşuna kesilen ağaç yok, yapay kurutma yok. Zamanla olgunlaşan ağaç ve özenli işçilik var.',
    },
  },

  order: {
    label: 'Sipariş',
    title: 'Sizin için üretiyoruz.',
    text: 'Formu doldurun, siparişinizi tamamlamak için size bizzat dönelim.',
    // The amount comes from site.ts, so a price change there shows in both languages.
    price: { from: 'Başlangıç fiyatı', value: site.order.price.value, note: site.order.price.note },
    delivery: { figure: '10–15', unit: 'gün', text: 'Üretim ve teslimat süresi.' },
    express: 'Aceleniz varsa ekspres hizmeti seçebilirsiniz. Fiyata %10 eklenir, cihazınız 2 iş günü içinde kargoya hazır olur.',
    shipping: [
      'Türkiye içinde kargo fiyata dahil.',
      'Yurt dışına UPS Express ile gönderiyoruz. Üretim süresine 3–5 iş günü eklenir, kargo ücreti ülkeye göre ayrıca hesaplanır.',
    ],
    specs: [
      { name: 'Cihaz', value: '28 × 40 × 6 cm', sub: 'yaklaşık 2 kg' },
      { name: 'Çanta', value: '63 × 33 × 13 cm', sub: 'toplam 6–7 kg' },
    ],
    form: {
      accessKey: site.order.form.accessKey,
      subject: 'Yeni Whisky Smoker talebi (Türkçe sayfa)',
      fields: {
        name: 'Ad soyad',
        email: 'E-posta',
        phone: 'Telefon',
        location: 'Şehir / Ülke',
        plate: 'Plakaya yazılacak isim',
        plateHint: 'Çantanın içindeki plakada nasıl görünmesini istiyorsanız öyle yazın.',
        aromas: 'Üç aroma seçin',
        aromasHint: 'Devam etmek için üç aroma seçmeniz gerekiyor.',
        express: 'Ekspres hizmet istiyorum.',
        expressHint: 'Fiyata %10 eklenir, 2 iş gününde kargoya hazır olur.',
        notes: 'Notunuz',
        notesOptional: 'İsteğe bağlı',
        notesHint: 'Özel istekleriniz, tasarım fikriniz ya da sormak istedikleriniz.',
        consent: 'Bilgilerimin, talebimin karşılanması için şu metinde anlatıldığı şekilde kullanılmasını kabul ediyorum:',
        consentLink: 'KVKK aydınlatma metni (İngilizce)',
      },
      submit: 'Talebi gönder',
      sending: 'Gönderiliyor…',
      error: 'Talebiniz gönderilemedi. Tekrar deneyin ya da contact@whiskysmokermachine.com adresine yazın.',
      thanks: { title: 'Teşekkür ederiz.', text: 'Talebiniz bize ulaştı. Size bizzat döneceğiz.' },
    },
  },

  faq: {
    label: 'Sorular',
    title: 'Merak edilenler.',
    items: [
      { q: 'Nasıl şarj ediliyor?', a: ['İçinde şarjlı pil var, USB-C kabloyla şarj ediliyor.', 'Pilin performansını koruması için her 50 kullanımda bir, 3 saat şarj edin.'] },
      { q: 'Şarjı ne kadar gidiyor?', a: ['3700 mAh’lik dahili pili uzun süreli kullanım için tasarlandı.', 'Pili iyi durumda tutmak için her 50 kullanımda bir, 3 saat şarj etmeniz yeterli.'] },
      {
        q: 'Nasıl temizlerim?',
        a: [
          'Her kullanımdan sonra yakma filtresini kül toplama aparatıyla çıkarıp külünü boşaltın.',
          'Ardından bakır boruda kalan esansın temizlenmesi için fanı 5 saniye boşta çalıştırın.',
          'Her 20 kullanımda bir cam fanusu havalandırın.',
        ],
      },
      { q: 'Talaşım bitince ne yapacağım?', a: ['Bir kavanoz, kullanım yoğunluğunuza göre yaklaşık 30 kullanım yeter.', 'Yedek talaşlar üçlü set olarak satılıyor. Sipariş için contact@whiskysmokermachine.com adresine yazabilirsiniz.'] },
      { q: 'Ne zaman elime ulaşır?', a: ['Üretim ve teslimat 10–15 gün sürüyor.', 'Ekspres hizmette fiyata %10 eklenir, cihazınız 2 iş günü içinde kargoya hazır olur.'] },
      { q: 'Yurt dışına gönderiyor musunuz?', a: ['Evet, UPS Express ile dünyanın her yerine gönderiyoruz. Teslimat, üretim süresine ek olarak 3–5 iş günü sürer.', 'Kargo ücreti ülkeye göre hesaplanır. Türkiye içinde kargo fiyata dahil.'] },
      { q: 'İsim dışında özel tasarım yapıyor musunuz?', a: ['Evet. Adınızın çantaya ve plakaya işlenmesi zaten fiyata dahil.', 'Bunun ötesinde bir tasarım isterseniz size özel çalışabiliriz. Ek ücreti tasarıma göre birlikte belirleriz.'] },
      { q: 'Garantisi var mı?', a: ['Evet, cihazınız 6 ay mekanik garantili.'] },
      { q: 'Kullanırken nelere dikkat etmeliyim?', a: ['Cihaz açık alevle çalışır, dikkatli kullanın.', 'Yalnızca 18 yaş ve üzeri yetişkinler kullanabilir.', 'Kullanım sırasında cihazı sıvılardan uzak tutun.'] },
    ],
  },

  legal: {
    ...site.legal,
    address: 'Harbiye Caddesi No: 60, Urla, İzmir',
    privacyLabel: 'Gizlilik ve KVKK (İngilizce)',
    safety: 'Açık alevle çalışır. Yalnızca 18 yaş ve üzeri yetişkinler içindir.',
  },

  footer: {
    ...site.footer,
    email: { ...site.footer.email, label: 'E-posta' },
    line: 'Siparişe özel, el yapımı.',
    handbook: { href: '/handbook/', text: 'Kullanım kılavuzu (İngilizce)' },
  },
};
