// Sitedeki bütün içerik bu dosyada. Metinleri ve fotoğrafları buradan değiştir; üç demo da güncellenir.
export const SITE = {
  ad: 'Ad Soyad',
  unvan: 'Fotoğrafçı · Ankara',
  slogan: 'Işığın peşinde, yolun üstünde.',
  eposta: 'merhaba@adsoyad.com',
  whatsapp: '',          // ör. '905xxxxxxxxx' yazılırsa WhatsApp düğmeleri görünür
  instagram: 'adsoyad',
};

export const HAKKIMDA = {
  portre: '1534528741775-53994a69daeb',
  baslik: 'Bakmayı seviyorum, beklemeyi de.',
  paragraflar: [
    'Fotoğrafa Ankara’da, kalabalığın içinde tanımadığım yüzlere bakarak başladım. Sonra yol uzadı: kıyılar, zirveler, sisli yaylalar.',
    'Bir kareyi çoğu zaman uzun süre bekleyerek çekiyorum. Işığın değiştiği o kısa an için saatlerce aynı yerde durmak bana iyi geliyor.',
    'Bu sitede serilerimi, onların hikâyelerini ve yolda tuttuğum notları paylaşıyorum. Bazı kareleri baskı olarak evinize de gönderebilirim.',
  ],
  zaman: [['2022', 'İlk portre denemeleri'], ['2024', 'İzlanda ve Kuzey Amerika yolculukları'], ['2025', '“Sisli Sabahlar” serisi'], ['2026', 'İlk baskı koleksiyonu']],
};

// Dünyadaki duraklar (tarih sırasıyla). Seriler bu duraklardaki "serie" alanından oluşur.
export const DURAKLAR=[
 {city:'Ankara',country:'Türkiye',cc:'TR',tz:'Europe/Istanbul',lat:39.93,lon:32.86,date:'Mart 2022',serie:'Yüzler',note:'Her şeyin başladığı şehir. İlk portre denemelerim Kızılay’ın kalabalığında, tanımadığım insanlarla.',img:['1507003211169-0a1dd7228f2d','1531746020798-e6953c6e8e04','1544005313-94ddf0286df2']},
 {city:'İstanbul',country:'Türkiye',cc:'TR',tz:'Europe/Istanbul',lat:41.01,lon:28.98,date:'Haziran 2022',serie:'Şehir Işıkları',note:'Gece vapurları, Galata’dan uzun pozlamalar ve ilk tripodum.',img:['1514565131-fce0801e5785','1449824913935-59a10b8d2000']},
 {city:'İzmir',country:'Türkiye',cc:'TR',tz:'Europe/Istanbul',lat:38.42,lon:27.14,date:'Ağustos 2022',serie:'Kıyı Çizgisi',note:'Ege’de gün batımı kovaladığım bir hafta. ND filtreyle ilk tanışma.',img:['1500534314209-a25ddb2bd429','1495954484750-af469f2f9be5','1475924156734-496f6cac6ec1']},
 {city:'Kapadokya',country:'Türkiye',cc:'TR',tz:'Europe/Istanbul',lat:38.64,lon:34.83,date:'Ekim 2022',serie:'Yolda',note:'Çadırda geçen üç gece. Sabahları balonlardan önce kalkıp vadinin ışığını bekledim.',img:['1504280390367-361c6d9f38f4','1469474968028-56623f02e42e','1465146344425-f00d5f5c8f07']},
 {city:'Paris',country:'Fransa',cc:'FR',tz:'Europe/Paris',lat:48.86,lon:2.35,date:'Nisan 2023',serie:'Yolda',note:'Klişelerden kaçmaya çalışıp yine de Eyfel’i çektiğim şehir.',img:['1502602898657-3e91760cbb34','1534528741775-53994a69daeb']},
 {city:'Londra',country:'Birleşik Krallık',cc:'GB',tz:'Europe/London',lat:51.51,lon:-0.13,date:'Nisan 2023',serie:'Şehir Işıkları',note:'Yağmur, ıslak asfalt ve yansımalar. Sokak fotoğrafçılığına ısındığım yer.',img:['1513635269975-59663e0ac1ad','1517841905240-472988babdf9']},
 {city:'Stokksnes',country:'İzlanda',cc:'IS',tz:'Atlantic/Reykjavik',lat:64.25,lon:-14.97,date:'Şubat 2024',serie:'Kıyı Çizgisi',note:'Siyah kum ve Vestrahorn. Rüzgârdan tripodu tutarak çektiğim en sevdiğim kare.',img:['1511300636408-a63a89df3482','1501785888041-af3ef285b470']},
 {city:'New York',country:'ABD',cc:'US',tz:'America/New_York',lat:40.71,lon:-74.01,date:'Mayıs 2024',serie:'Şehir Işıkları',note:'Gökdelenlerin arasında kaybolan ışık. Her köşe ayrı bir kadraj.',img:['1480714378408-67cf0d13bc1b','1529626455594-4ff0802cfb7e']},
 {city:'Chicago',country:'ABD',cc:'US',tz:'America/Chicago',lat:41.88,lon:-87.63,date:'Mayıs 2024',serie:'Şehir Işıkları',note:'Göl kıyısından gece silueti. Mimari fotoğrafa merak sardığım durak.',img:['1477959858617-67f85cf4f1df']},
 {city:'Banff',country:'Kanada',cc:'CA',tz:'America/Edmonton',lat:51.18,lon:-115.57,date:'Ağustos 2024',serie:'Zirveler',note:'Moraine Gölü’nde gün doğumu için gece 3’te kuyruğa girdik. Değdi.',img:['1493246507139-91e8fad9978e','1500530855697-b586d89ba3ee']},
 {city:'Yosemite',country:'ABD',cc:'US',tz:'America/Los_Angeles',lat:37.75,lon:-119.59,date:'Eylül 2024',serie:'Zirveler',note:'El Capitan’ın gölgesinde sabah sisi. Ölçek duygusunu anlatmak en zoru.',img:['1426604966848-d7adac402bff','1441974231531-c6227db76b6e']},
 {city:'Atitlán',country:'Guatemala',cc:'GT',tz:'America/Guatemala',lat:14.69,lon:-91.2,date:'Aralık 2024',serie:'Yolda',note:'Volkanların arasında bir göl. Renklerin en doygun olduğu seyahat.',img:['1532274402911-5a369e4c4bb5','1472214103451-9374bd1c798e']},
 {city:'Zermatt',country:'İsviçre',cc:'CH',tz:'Europe/Zurich',lat:46.02,lon:7.75,date:'Mart 2025',serie:'Zirveler',note:'Bulutların üstünde zirveler ve −15°C’de yıldız fotoğrafı.',img:['1506905925346-21bda4d32df4','1519681393784-d120267933ba','1447752875215-b2761acb3c5d']},
 {city:'Rize',country:'Türkiye',cc:'TR',tz:'Europe/Istanbul',lat:40.95,lon:41.1,date:'Eylül 2025',serie:'Sisli Sabahlar',note:'Ayder’de sisin yaylaya indiği sabahlar. Seri burada doğdu.',img:['1470071459604-3b5ec3a7fe05','1433086966358-54859d0ed716']},
 {city:'Wanaka',country:'Yeni Zelanda',cc:'NZ',tz:'Pacific/Auckland',lat:-44.7,lon:169.13,date:'Şubat 2026',serie:'Kıyı Çizgisi',note:'Dünyanın öbür ucu. Göldeki o yalnız ağaç, sakin bir mavi saat.',img:['1494500764479-0c8f2919a3d8']}
];

// Fotoğraf yazıları: kimlik: [başlık, not, satışta mı, sınırlı baskı adedi]
const YAZI = {
  '1506905925346-21bda4d32df4': ['Bulut Denizi', 'Vadi tamamen kapanmıştı; yalnızca zirveler dışarıdaydı.', 1, 25],
  '1519681393784-d120267933ba': ['Gece Nöbeti', '−15 °C. Pil iki kez bitti, üçüncüde yıldızlar geldi.', 1, 15],
  '1493246507139-91e8fad9978e': ['Turkuaz', 'Moraine Gölü için gece üçte kuyruğa girdik.', 1, 0],
  '1511300636408-a63a89df3482': ['Vestrahorn', 'Rüzgârdan tripodu elimle tutarak çektim.', 1, 25],
  '1494500764479-0c8f2919a3d8': ['Yalnız Ağaç', 'Dünyanın öbür ucunda sakin bir mavi saat.', 1, 20],
  '1500534314209-a25ddb2bd429': ['Ege Akşamı', 'ND filtreyle ilk tanışmam.', 1, 0],
  '1470071459604-3b5ec3a7fe05': ['Perde', 'Seri bu kareyle başladı.', 1, 30],
  '1433086966358-54859d0ed716': ['Köprü', 'Şelalenin sesi sisin içinden geliyordu.', 1, 0],
  '1513635269975-59663e0ac1ad': ['Islak Asfalt', 'Sokak fotoğrafçılığına ısındığım akşam.', 1, 20],
  '1514565131-fce0801e5785': ['Mavi Saat', 'İlk uzun pozlamalarımdan.', 1, 0],
  '1469474968028-56623f02e42e': ['Vadi Işığı', 'Balonlardan önceki yarım saat.', 1, 0],
  '1502602898657-3e91760cbb34': ['Klişe', 'Kaçmaya çalışıp yine de çektiğim kare.', 1, 0],
  '1532274402911-5a369e4c4bb5': ['Göl Sabahı', 'Renklerin en doygun olduğu seyahat.', 1, 0],
};
export const kareler = d => d.img.map((id, k) => {
  const [ad, not, baski, adet] = YAZI[id] ?? [`${d.city} ${k + 1}`, 'Bu karenin hikâyesini buraya yaz.', 0, 0];
  return { id, ad, not, exif: `${d.city} · ${d.date}`, baski: !!baski, adet };
});

// Seri başlıkları ve yazıları
const SERI = {
  'Yüzler': ['yuzler', 'Tanımadığım insanlar', '#f3a6a0', 'İlk portrelerim. Bir yüze bakmak için önce izin istemeyi, sonra beklemeyi öğrendim.'],
  'Şehir Işıkları': ['sehir-isiklari', 'Gece uyumayanlar', '#ffb86b', 'Yağmur, ıslak asfalt, vapur ışıkları. Şehri gündüz tanıdığımı sanıyordum; gece başka biri.'],
  'Kıyı Çizgisi': ['kiyi-cizgisi', 'Karanın bittiği yer', '#7fd6c9', 'Siyah kum, rüzgâr ve sürekli değişen bir ufuk. Kıyı, aynı noktadan iki kez aynı fotoğrafı vermiyor.'],
  'Yolda': ['yolda', 'Varmaktan çok gitmek', '#e8c27a', 'Çadırlar, otobüs camları, yanlış sokaklar. En sevdiğim karelerin çoğu planda yoktu.'],
  'Zirveler': ['zirveler', 'Bulutların üstünde sessizlik', '#8fb7ff', 'Yükseğe çıktıkça sesler azalıyor. Dağın karşısında ne kadar küçük kaldığımı anlatmaya çalıştım.'],
  'Sisli Sabahlar': ['sisli-sabahlar', 'Görünmeyenin fotoğrafı', '#c5d3b0', 'Sis yaylaya indiğinde her şey sadeleşiyor. Geriye bir ağaç, bir çatı, bir yol kalıyor.'],
};
export const SERILER = Object.entries(SERI).map(([baslik, [slug, alt, renk, yazi]]) => {
  const d = DURAKLAR.filter(x => x.serie === baslik);
  const yil = [...new Set(d.map(x => x.date.split(' ')[1]))];
  return { slug, baslik, alt, renk, yazi: [yazi, ...d.map(x => x.note)], yer: d.map(x => x.city).join(', '), yil: yil.length > 1 ? `${yil[0]}–${yil.at(-1)}` : yil[0], foto: d.flatMap(kareler) };
}).filter(s => s.foto.length);
export const YAZILAR = [
  { slug: 'beklemek', baslik: 'Beklemek de çekimin bir parçası', tarih: '12 Aralık 2026', sure: '3 dk', kapak: '1470071459604-3b5ec3a7fe05',
    ozet: 'Sisin açılmasını üç saat beklediğim bir sabahtan notlar.',
    govde: ['Saat beşte yaylaya vardığımda hiçbir şey görünmüyordu. Makineyi çantadan çıkarmadan oturdum.', 'Beklerken insan bakmayı öğreniyor: sisin hangi yönden geldiğini, ışığın hangi sırtı önce bulduğunu.', 'Üçüncü saatin sonunda perde iki dakikalığına aralandı. O iki dakika için oradaydım.'] },
  { slug: 'tek-lens', baslik: 'Bir ay tek lensle gezmek', tarih: '3 Kasım 2026', sure: '4 dk', kapak: '1513635269975-59663e0ac1ad',
    ozet: 'Seçenek azalınca göz çalışmaya başlıyor.',
    govde: ['Yanıma yalnızca 35 mm aldım. İlk hafta sürekli bir şeyleri kaçırdığımı düşündüm.', 'İkinci haftadan sonra kadrajı lensle değil adımlarımla kurmaya başladım.'] },
  { slug: 'baskinin-agirligi', baslik: 'Baskının ağırlığı', tarih: '18 Eylül 2026', sure: '2 dk', kapak: '1511300636408-a63a89df3482',
    ozet: 'Ekranda gördüğün fotoğraf ile elinde tuttuğun aynı şey değil.',
    govde: ['Bir kareyi ilk kez 70 cm basılı gördüğümde, ekranda fark etmediğim bir kuşu gördüm.', 'Baskı, fotoğrafa yavaş bakmanın en güzel yolu.'] },
];

export const BOYUTLAR = [ { ad: '30 × 45 cm', en: 45, boy: 30, fiyat: 1800 }, { ad: '50 × 75 cm', en: 75, boy: 50, fiyat: 3400 }, { ad: '70 × 105 cm', en: 105, boy: 70, fiyat: 6200 } ];
export const CERCEVELER = [ { ad: 'Çerçevesiz', renk: null, ek: 0 }, { ad: 'Siyah ahşap', renk: '#151412', ek: 900 }, { ad: 'Beyaz ahşap', renk: '#f4f1ea', ek: 900 }, { ad: 'Meşe', renk: '#b98d5a', ek: 1200 } ];

export const SSS = [
  ['Baskılar hangi kâğıda yapılıyor?', 'Pamuk bazlı, mat, arşiv kalitesinde fine art kâğıda (örnek metin).'],
  ['Teslimat ne kadar sürer?', 'Siparişe özel hazırlandığı için 7–12 iş günü (örnek metin).'],
  ['İmzalı ve numaralı mı?', 'Sınırlı baskılar imzalı, numaralı ve sertifikalı gönderilir (örnek metin).'],
  ['İade edebilir miyim?', 'Koşullar, satışa başlamadan önce mesafeli satış mevzuatına göre yazılacak.'],
];

export const U = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
