/* Varsayılan site verisi. Yönetim paneli değişiklikleri tarayıcıda (localStorage) saklar. */
window.KFP_DEFAULTS = {
 "site": {
  "ad": "Hammurabi Pastanesi",
  "kisa": "Hammurabi",
  "slogan": "Her sabah taze, her lokmada emek",
  "telefon": "0538 300 01 00",
  "telefon_href": "+905383000100",
  "eposta": "emirhanyeni63@gmail.com",
  "crm_eposta": "emirhanyeni63@gmail.com",
  "adres": "Kabaoğlu, Prof. Baki Komşuoğlu Blv. Cd. No:518, 41000 İzmit / Kocaeli",
  "saat": "Her gün 06:30 – 22:00",
  "acilis": "06:30",
  "kapanis": "22:00",
  "whatsapp": "905383000100"
 },
 "categories": [
  {
   "id": "ekmek",
   "ad": "Ekmekler",
   "ikon": "fa-bread-slice",
   "aciklama": "Taş fırında, doğal mayayla ve uzun fermantasyonla pişen ekmeklerimiz."
  },
  {
   "id": "unlu",
   "ad": "Unlu Mamuller",
   "ikon": "fa-cookie-bite",
   "aciklama": "Katmanlı hamurlar, tereyağlı kruvasanlar ve sabahın vazgeçilmezi simit."
  },
  {
   "id": "tatli",
   "ad": "Muffin & Tatlılar",
   "ikon": "fa-birthday-cake",
   "aciklama": "Çikolata, fındık ve mevsim meyveleriyle hazırlanan günlük tatlılarımız."
  }
 ],
 "products": [
  {
   "id": "koy-ekmegi",
   "kategori": "ekmek",
   "ad": "Taş Fırın Köy Ekmeği",
   "ozet": "Odun ateşi etkisiyle, kalın kabuklu ve uzun fermantasyonlu klasik köy ekmeği.",
   "aciklama": "Günlük taze öğütülmüş unla yoğrulan köy ekmeğimiz, 18 saat dinlendirilen doğal mayayla hazırlanır. Taş fırında pişirildiği için kabuğu çıtır, içi yumuşak ve uzun süre taze kalır. Çorbaların, peynirin ve zeytinin en iyi eşlikçisidir.",
   "fiyat": 45,
   "birim": "adet (700 g)",
   "gorseller": [
    "img/product-2.jpg",
    "img/service-2.jpg",
    "img/about-2.jpg"
   ],
   "ozellikler": [
    "Doğal maya, katkısız",
    "Gramaj: 700 g",
    "Raf ömrü: 2 gün",
    "İçindekiler: Buğday unu, su, tuz, doğal maya",
    "Alerjen: Gluten"
   ],
   "slider": true,
   "slogan": "Taş fırından, her sabah sıcak sıcak"
  },
  {
   "id": "rustik-baget",
   "kategori": "ekmek",
   "ad": "Dilimli Rustik Baget",
   "ozet": "Dışı çıtır, içi hafif ve havadar; kahvaltı ve sandviç için ideal.",
   "aciklama": "Fransız tekniğiyle hazırlanan baget, kahvaltı sofralarında ve sandviçlerde en çok tercih edilen ürünlerimizden biridir. İsteğe göre dilimlenerek paketlenir.",
   "fiyat": 35,
   "birim": "adet (350 g)",
   "gorseller": [
    "img/about-2.jpg",
    "img/product-2.jpg",
    "img/carousel-1.jpg"
   ],
   "ozellikler": [
    "Gramaj: 350 g",
    "Raf ömrü: 1 gün",
    "İçindekiler: Buğday unu, su, tuz, maya",
    "Alerjen: Gluten",
    "İsteğe bağlı dilimleme"
   ],
   "slider": false,
   "slogan": ""
  },
  {
   "id": "cavdar-ekmegi",
   "kategori": "ekmek",
   "ad": "Ekşi Mayalı Çavdar Ekmeği",
   "ozet": "Lif bakımından zengin, yoğun aromalı ve doyurucu tam tahıllı ekmek.",
   "aciklama": "Çavdar ve tam buğday unlarının ekşi mayayla buluştuğu bu ekmek, hem lezzeti hem de lif içeriğiyle dengeli beslenmeyi sevenlere hitap eder. Kalıpta değil, elde şekillendirilerek pişirilir.",
   "fiyat": 60,
   "birim": "adet (600 g)",
   "gorseller": [
    "img/service-2.jpg",
    "img/product-2.jpg",
    "img/about-2.jpg"
   ],
   "ozellikler": [
    "Ekşi maya (levain)",
    "Gramaj: 600 g",
    "Raf ömrü: 4 gün",
    "İçindekiler: Çavdar unu, tam buğday unu, su, tuz",
    "Alerjen: Gluten"
   ],
   "slider": false,
   "slogan": ""
  },
  {
   "id": "tereyagli-kruvasan",
   "kategori": "unlu",
   "ad": "Tereyağlı Kruvasan",
   "ozet": "Yüzlerce ince katmanıyla çıtır çıtır, saf tereyağıyla yapılan kruvasan.",
   "aciklama": "Üç gün boyunca katlanıp dinlendirilen hamurumuz, gerçek tereyağıyla buluşarak altın rengi bir kruvasana dönüşür. Sıcak servis edildiğinde kat kat açılır; yanında çay ya da kahveyle sabahları güzelleştirir.",
   "fiyat": 55,
   "birim": "adet (90 g)",
   "gorseller": [
    "img/product-3.jpg",
    "img/about-1.jpg",
    "img/carousel-1.jpg"
   ],
   "ozellikler": [
    "%100 tereyağı",
    "Gramaj: 90 g",
    "Raf ömrü: 1 gün",
    "İçindekiler: Buğday unu, tereyağı, süt, şeker, maya, tuz",
    "Alerjen: Gluten, süt"
   ],
   "slider": true,
   "slogan": "Yüzlerce katman, tek bir lokmada"
  },
  {
   "id": "cikolatali-kruvasan",
   "kategori": "unlu",
   "ad": "Çikolatalı Kruvasan",
   "ozet": "İçinde iki çubuk bitter çikolata saklayan klasik pain au chocolat.",
   "aciklama": "Tereyağlı kruvasan hamurunun içine yerleştirilen bitter çikolata çubukları, fırından çıktığında hafifçe erir ve her ısırıkta yoğun bir çikolata tadı bırakır.",
   "fiyat": 65,
   "birim": "adet (100 g)",
   "gorseller": [
    "img/about-1.jpg",
    "img/product-3.jpg",
    "img/product-1.jpg"
   ],
   "ozellikler": [
    "Bitter çikolata dolgulu",
    "Gramaj: 100 g",
    "Raf ömrü: 1 gün",
    "İçindekiler: Buğday unu, tereyağı, bitter çikolata, süt, şeker",
    "Alerjen: Gluten, süt, soya"
   ],
   "slider": false,
   "slogan": ""
  },
  {
   "id": "susamli-simit",
   "kategori": "unlu",
   "ad": "Susamlı Simit",
   "ozet": "Pekmezli suya batırılıp bol susamla kaplanan, odun fırınında pişen klasik simit.",
   "aciklama": "Geleneksel yöntemle pekmez-su karışımına batırılan simitlerimiz bol susamla kaplanır ve kızgın fırında pişirilir. Dışı gevrek, içi yumuşaktır; sabah çayının ve peynirin en sadık dostudur.",
   "fiyat": 20,
   "birim": "adet (130 g)",
   "gorseller": [
    "img/carousel-2.jpg",
    "img/carousel-1.jpg",
    "img/product-3.jpg"
   ],
   "ozellikler": [
    "Bol susamlı",
    "Gramaj: 130 g",
    "Raf ömrü: 1 gün",
    "İçindekiler: Buğday unu, susam, pekmez, maya, tuz",
    "Alerjen: Gluten, susam"
   ],
   "slider": true,
   "slogan": "İzmit'in sabah simidi"
  },
  {
   "id": "cikolatali-muffin",
   "kategori": "tatli",
   "ad": "Bitter Çikolatalı Muffin",
   "ozet": "İçi yumuşacık, dışı hafif çıtır; yoğun bitter çikolata aromalı muffin.",
   "aciklama": "Yüksek kakaolu bitter çikolata parçacıklarıyla hazırlanan muffinimiz, nemli dokusuyla öne çıkar. Kahve molalarının en tatlı eşlikçisidir. Dört adetlik kutu seçeneği de mevcuttur.",
   "fiyat": 50,
   "birim": "adet (110 g)",
   "gorseller": [
    "img/product-1.jpg",
    "img/service-1.jpg",
    "img/product-3.jpg"
   ],
   "ozellikler": [
    "%70 kakaolu çikolata",
    "Gramaj: 110 g",
    "Raf ömrü: 3 gün",
    "İçindekiler: Buğday unu, yumurta, tereyağı, bitter çikolata, şeker",
    "Alerjen: Gluten, yumurta, süt, soya"
   ],
   "slider": true,
   "slogan": "Çikolata sevenlerin vazgeçilmezi"
  },
  {
   "id": "findikli-muffin",
   "kategori": "tatli",
   "ad": "Fındıklı Muffin",
   "ozet": "Kavrulmuş Karadeniz fındığıyla zenginleştirilmiş yumuşak muffin.",
   "aciklama": "Taze kavrulmuş fındık parçacıkları ve hafif karamel notasıyla hazırlanan muffin, üzerindeki fındık serpintisiyle hem görsel hem lezzet açısından cezbedicidir.",
   "fiyat": 55,
   "birim": "adet (110 g)",
   "gorseller": [
    "img/service-1.jpg",
    "img/product-1.jpg",
    "img/about-1.jpg"
   ],
   "ozellikler": [
    "Karadeniz fındığı",
    "Gramaj: 110 g",
    "Raf ömrü: 3 gün",
    "İçindekiler: Buğday unu, fındık, yumurta, tereyağı, şeker",
    "Alerjen: Gluten, yumurta, süt, kuruyemiş"
   ],
   "slider": false,
   "slogan": ""
  },
  {
   "id": "kahvalti-sepeti",
   "kategori": "tatli",
   "ad": "Hammurabi Kahvaltı Sepeti",
   "ozet": "Kruvasan, simit, ekmek ve mini muffinlerden oluşan 2 kişilik taze sepet.",
   "aciklama": "Günün taze ürünlerinden özenle seçilen kahvaltı sepetimiz; iki kişilik sofrayı tamamlayacak çeşitlilikte hazırlanır. Hediye olarak göndermek için de idealdir; isteğe göre kartla birlikte teslim edilir.",
   "fiyat": 280,
   "birim": "sepet (2 kişilik)",
   "gorseller": [
    "img/carousel-1.jpg",
    "img/carousel-2.jpg",
    "img/product-3.jpg"
   ],
   "ozellikler": [
    "2 kişilik",
    "Kruvasan, simit, ekmek, mini muffin",
    "Hediye kartı seçeneği",
    "Ön sipariş: 4 saat önce",
    "Alerjen: Gluten, süt, yumurta, susam"
   ],
   "slider": true,
   "slogan": "Sabah sofranız hazır"
  }
 ],
 "announcements": [
  {
   "id": "d1",
   "baslik": "Kış Menüsü Başladı: Sıcak İçecek + Unlu Mamul İkilileri",
   "tur": "Kampanya",
   "tarih": "2026-11-28",
   "icerik": "Soğuk kış günlerine özel hazırladığımız kış menüsü şubemizde başladı. Sıcak çikolata, salep ve filtre kahvelerimizi tereyağlı kruvasan, simit ve muffinlerimizle ikili menüler hâlinde 85 ₺'den başlayan fiyatlarla sunuyoruz.\nKampanya 31 Aralık 2026 tarihine kadar geçerlidir. Menü detaylarını ekteki PDF dosyasından inceleyebilirsiniz.",
   "dosyalar": [
    {
     "ad": "kis-menusu.pdf",
     "tip": "pdf",
     "url": "files/kis-menusu.pdf"
    }
   ]
  },
  {
   "id": "d2",
   "baslik": "Yılbaşı Kurabiye Kutusu ve Butik Pasta Siparişleri Başladı",
   "tur": "Duyuru",
   "tarih": "2026-11-24",
   "icerik": "Yılbaşı sofralarınız için hazırladığımız kurabiye kutuları ve butik pastalar için ön siparişler bugün itibarıyla alınmaya başlandı.\nSipariş formunu doldurarak e-posta ile iletebilir veya şubemize bırakabilirsiniz. Kontenjan sınırlıdır; erken sipariş verenlere %10 indirim uygulanacaktır.",
   "dosyalar": [
    {
     "ad": "yilbasi-siparis-formu.docx",
     "tip": "word",
     "url": "files/yilbasi-siparis-formu.docx"
    }
   ]
  },
  {
   "id": "d3",
   "baslik": "Okul, Ofis ve Dernekler İçin Toplu Sipariş Fırsatı",
   "tur": "Fırsat",
   "tarih": "2026-11-18",
   "icerik": "20 adet ve üzeri siparişlerde %10, 50 adet ve üzeri siparişlerde %15 indirim uyguluyoruz. Okul, ofis ve dernek siparişlerinde teslimat ücretsizdir.\nSiparişlerin en geç 24 saat önceden verilmesi gerekmektedir. Şartların tamamı ekteki belgede yer almaktadır.",
   "dosyalar": [
    {
     "ad": "toplu-siparis-sartlari.pdf",
     "tip": "pdf",
     "url": "files/toplu-siparis-sartlari.pdf"
    }
   ]
  },
  {
   "id": "d4",
   "baslik": "Yeni Ürün: Ekşi Mayalı Çavdar Ekmeği Rafta",
   "tur": "Duyuru",
   "tarih": "2026-11-10",
   "icerik": "Aylardır test ettiğimiz ekşi mayalı çavdar ekmeğimiz artık her gün satışta. Çavdar ve tam buğday unlarıyla hazırlanan bu ekmek, lif bakımından zengin ve uzun süre taze kalır.\nTanıtım süresince ilk 100 müşterimize ikinci ekmekte %50 indirim yapılacaktır.",
   "dosyalar": [
    {
     "ad": "cavdar-ekmegi.jpg",
     "tip": "resim",
     "url": "img/service-2.jpg"
    }
   ]
  },
  {
   "id": "d5",
   "baslik": "Hafta İçi Kahvaltı Sepetlerinde %15 İndirim",
   "tur": "Kampanya",
   "tarih": "2026-11-02",
   "icerik": "Pazartesi–Cuma günleri verilen Hammurabi Kahvaltı Sepeti siparişlerinde %15 indirim uygulanır. Ön siparişlerinizi en geç 4 saat önceden telefonla veya WhatsApp üzerinden iletebilirsiniz.",
   "dosyalar": []
  },
  {
   "id": "d6",
   "baslik": "Çalışma Saatlerimiz Güncellendi",
   "tur": "Duyuru",
   "tarih": "2026-10-20",
   "icerik": "23 Ekim 2026 itibarıyla şubemiz her gün 06:30 – 22:00 saatleri arasında hizmet vermektedir. Üretim atölyemiz sabah 02:00'de çalışmaya başlamakta olup ilk ürünlerimiz 06:30'da tezgâhta olacaktır.",
   "dosyalar": []
  },
  {
   "id": "d7",
   "baslik": "Cumhuriyet Bayramı'na Özel Kurabiye Kutusu",
   "tur": "Fırsat",
   "tarih": "2026-10-27",
   "icerik": "29 Ekim Cumhuriyet Bayramı'na özel, kırmızı-beyaz temalı kurabiye kutularımız sınırlı sayıda satışa sunuldu. Kutular, ünlü kurabiye çeşitlerimizden oluşan karışık bir seçkiyle hazırlanmaktadır.",
   "dosyalar": []
  }
 ],
 "units": [
  {
   "id": "uretim",
   "ad": "Üretim Atölyesi",
   "ikon": "fa-industry",
   "ozet": "Ekmek ve unlu mamullerin her gün gece yarısından itibaren üretildiği taş fırınlı merkez.",
   "aciklama": "Üretim atölyemiz, Hammurabi'nin kalbidir. Her gece 02:00'de yanan taş fırınlarımızda ekmekler, simitler ve kruvasanlar günün ilk ışıklarıyla birlikte raflara ulaşır. Hijyen, soğuk zincir ve izlenebilirlik süreçlerimiz düzenli olarak denetlenmektedir.",
   "gorsel": "img/about-2.jpg",
   "bilgiler": [
    [
     "Çalışma saatleri",
     "Her gün 02:00 – 14:00"
    ],
    [
     "Kapasite",
     "Günlük 4.000 ekmek, 2.500 unlu mamul"
    ],
    [
     "Sorumlu",
     "Baş Fırın Ustası"
    ],
    [
     "Ekip",
     "18 kişi"
    ]
   ],
   "maddeler": [
    "Taş fırın ve ekşi maya üretimi",
    "18 saate varan fermantasyon",
    "Günlük taze un tedariki",
    "HACCP gıda güvenliği sistemi"
   ]
  },
  {
   "id": "butik",
   "ad": "Butik Pasta & Tatlı Atölyesi",
   "ikon": "fa-birthday-cake",
   "ozet": "Doğum günü, nişan ve kurumsal etkinlikler için kişiye özel pasta ve tatlı tasarımı.",
   "aciklama": "Butik atölyemizde pasta ustalarımız, hayalinizdeki tasarımı ölçüye göre hazırlar. Doğum günü pastalarından yılbaşı kurabiye kutularına kadar tüm özel siparişler burada, el emeğiyle hazırlanır.",
   "gorsel": "img/service-1.jpg",
   "bilgiler": [
    [
     "Çalışma saatleri",
     "Hafta içi 08:00 – 18:00"
    ],
    [
     "Sipariş süresi",
     "En az 48 saat önceden"
    ],
    [
     "Sorumlu",
     "Pasta Şefi"
    ],
    [
     "Ekip",
     "9 kişi"
    ]
   ],
   "maddeler": [
    "Kişiye özel tasarım pastalar",
    "Alerjene duyarlı ve şekersiz seçenekler",
    "Etkinlik ve kurumsal sipariş desteği",
    "Hediye kutusu ve paketleme"
   ]
  },
  {
   "id": "kafe",
   "ad": "Cafe & Satış Noktası",
   "ikon": "fa-coffee",
   "ozet": "Sıcak ürünleri yerinde tüketebileceğiniz, 40 kişilik, kahve ve kahvaltı servisli şubemiz.",
   "aciklama": "Prof. Baki Komşuoğlu Bulvarı'ndaki şubemizde, fırından yeni çıkan ürünleri sıcak içeceklerle birlikte yerinde tüketebilir ya da paket olarak alabilirsiniz. Kahvaltı sepetleri ve ön siparişler de buradan teslim edilir.",
   "gorsel": "img/carousel-1.jpg",
   "bilgiler": [
    [
     "Çalışma saatleri",
     "Her gün 06:30 – 22:00"
    ],
    [
     "Kapasite",
     "40 kişilik oturma alanı"
    ],
    [
     "Sorumlu",
     "Şube Müdürü"
    ],
    [
     "Ekip",
     "15 kişi"
    ]
   ],
   "maddeler": [
    "Yerinde tüketim ve paket servis",
    "Filtre kahve ve demleme çay",
    "Ücretsiz Wi-Fi",
    "Engelli erişimine uygun giriş"
   ]
  }
 ],
 "pages": {
  "hakkimizda": {
   "baslik": "Bir Yurt Mutfağında Başlayan Hikâye",
   "p1": "Hammurabi Pastanesi, 2022 yılında Gazi Öğrenci Yurdu'nda aşçılık eğitimi alan bir grup öğrencinin yurt mutfağında yaptığı ilk ekmeklerle doğdu. Gecenin geç saatlerinde yoğurduğumuz hamurları arkadaşlarımızla paylaştık; \"iyi ekmek sabırla yapılır\" diyen Emir Usta'nın liderliğinde bu paylaşım küçük bir fırına dönüştü.",
   "p2": "Aradan geçen yıllarda aynı sabırla ve giderek genişleyen bir ürün yelpazesiyle çalışmayı sürdürüyoruz. Ekmeklerimizi doğal mayayla, kruvasanlarımızı gerçek tereyağıyla, tatlılarımızı ise günlük ve taze malzemelerle hazırlıyoruz.",
   "p3": "Bugün üç birimimizle Kocaeli'nde her gün yüzlerce müşteriye hizmet veriyoruz. Ama değişmeyen tek şey var: ürünlerimizi sizin sofranıza koyacağımız gibi kendi sofralarımıza da koyabilecek kadar özenle hazırlamak."
  },
  "misyon": {
   "metin": "Geleneksel fırıncılık ustalığını modern hijyen ve kalite standartlarıyla buluşturarak, her gün taze, katkısız ve uygun fiyatlı ürünler sunmak; müşterilerimizin sofralarına sıcaklık ve güven getirmek."
  },
  "vizyon": {
   "metin": "Kocaeli'nin en çok tercih edilen ve en güvenilir fırın-pastane markası olmak; yerel lezzetleri yaşatan, çevreye ve topluma duyarlı bir üretim anlayışını bölgemizin dışına da taşımak."
  }
 },
 "stats": {
  "sayac": [
   {
    "k": "Yıllık Deneyim",
    "v": 4,
    "ikon": "fa-award",
    "ek": ""
   },
   {
    "k": "Çalışan",
    "v": 12,
    "ikon": "fa-users",
    "ek": "+"
   },
   {
    "k": "Ürün Çeşidi",
    "v": 135,
    "ikon": "fa-bread-slice",
    "ek": ""
   },
   {
    "k": "Günlük Müşteri",
    "v": 1250,
    "ikon": "fa-smile",
    "ek": "+"
   },
   {
    "k": "Birim",
    "v": 3,
    "ikon": "fa-store",
    "ek": ""
   },
   {
    "k": "Aylık Sipariş",
    "v": 6400,
    "ikon": "fa-shopping-bag",
    "ek": "+"
   }
  ],
  "aylik": {
   "etiket": [
    "Oca",
    "Şub",
    "Mar",
    "Nis",
    "May",
    "Haz",
    "Tem",
    "Ağu",
    "Eyl",
    "Eki",
    "Kas",
    "Ara"
   ],
   "seri1_ad": "2025",
   "seri1": [
    4200,
    4100,
    4600,
    4800,
    5100,
    5300,
    5600,
    5500,
    5200,
    5400,
    5900,
    6800
   ],
   "seri2_ad": "2026",
   "seri2": [
    4900,
    4700,
    5200,
    5500,
    5800,
    6000,
    6200,
    6100,
    5900,
    6100,
    6400,
    0
   ]
  },
  "kategori": [
   {
    "k": "Ekmekler",
    "v": 46
   },
   {
    "k": "Unlu Mamuller",
    "v": 31
   },
   {
    "k": "Muffin & Tatlılar",
    "v": 15
   },
   {
    "k": "Özel Sipariş",
    "v": 8
   }
  ],
  "encok": [
   {
    "k": "Taş Fırın Köy Ekmeği",
    "v": 9800
   },
   {
    "k": "Susamlı Simit",
    "v": 8600
   },
   {
    "k": "Tereyağlı Kruvasan",
    "v": 5400
   },
   {
    "k": "Bitter Çikolatalı Muffin",
    "v": 3900
   },
   {
    "k": "Rustik Baget",
    "v": 3500
   },
   {
    "k": "Çavdar Ekmeği",
    "v": 2100
   }
  ],
  "memnuniyet": [
   {
    "k": "Lezzet",
    "v": 4.8
   },
   {
    "k": "Tazelik",
    "v": 4.9
   },
   {
    "k": "Hizmet",
    "v": 4.6
   },
   {
    "k": "Fiyat",
    "v": 4.2
   },
   {
    "k": "Temizlik",
    "v": 4.7
   },
   {
    "k": "Hız",
    "v": 4.4
   }
  ],
  "saatlik": [
   {
    "k": "07",
    "v": 180
   },
   {
    "k": "09",
    "v": 240
   },
   {
    "k": "11",
    "v": 120
   },
   {
    "k": "13",
    "v": 150
   },
   {
    "k": "15",
    "v": 130
   },
   {
    "k": "17",
    "v": 260
   },
   {
    "k": "19",
    "v": 190
   },
   {
    "k": "21",
    "v": 60
   }
  ]
 },
 "testimonials": [
  {
   "ad": "Elif Yıldız",
   "meslek": "Öğretmen",
   "gorsel": "img/testimonial-1.jpg",
   "metin": "Her sabah işe gitmeden önce Hammurabi'den kruvasan alıyorum. Hâlâ sıcak oluyor, tereyağı kokusu mahalleye yayılıyor."
  },
  {
   "ad": "Murat Demir",
   "meslek": "Esnaf",
   "gorsel": "img/testimonial-2.jpg",
   "metin": "Köy ekmeğinin tadı çocukluğumu hatırlatıyor. Dükkânımıza toplu sipariş veriyoruz, hiç aksatmadılar."
  },
  {
   "ad": "Kerem Aydın",
   "meslek": "Yazılım Mühendisi",
   "gorsel": "img/testimonial-3.jpg",
   "metin": "Bitter çikolatalı muffinler gerçekten farklı. Ofisteki herkes siparişi bekler hâle geldi."
  },
  {
   "ad": "Ayşe Kaya",
   "meslek": "Doktor",
   "gorsel": "img/testimonial-4.jpg",
   "metin": "Doğum günü pastamız hayal ettiğimizden bile güzel çıktı. Ekibe emekleri için teşekkürler."
  }
 ],
 "team": [
  {
   "ad": "Emir Usta",
   "unvan": "Kurucu & Baş Fırın Ustası",
   "gorsel": "img/team-1.jpg"
  },
  {
   "ad": "Emre Şahin",
   "unvan": "Üretim Sorumlusu",
   "gorsel": "img/team-2.jpg"
  },
  {
   "ad": "Burak Özkan",
   "unvan": "Pasta Şefi",
   "gorsel": "img/team-3.jpg"
  },
  {
   "ad": "Cem Arslan",
   "unvan": "Şube Müdürü",
   "gorsel": "img/team-4.jpg"
  }
 ],
 "messages": []
};
