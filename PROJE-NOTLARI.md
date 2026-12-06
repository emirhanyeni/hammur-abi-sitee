# Hammurabi Pastanesi — Proje Notları

Şablon: **Baker – Bakery Website Template** (HTML Codex / ThemeWagon) — https://htmlcodex.com/bakery-website-template
(Excel listesine eklemeden önce başka bir öğrenci tarafından seçilmediğini kontrol edin.)

## Teslimden önce değiştirmeniz gerekenler
1. Alt bilgideki **"Emirhan Yeni • 241307028"** metni (tüm .html dosyalarında arayıp değiştirin).
2. Telefon, adres, e-posta ve harita koordinatları örnek veridir (`js/data.js` → `site`, ayrıca HTML dosyalarında).
3. Gerçek görselleriniz varsa `img/` klasörüne koyup yönetim panelinden ürünlere atayabilirsiniz.

## Sayfalar
index, hakkimizda, misyon-vizyon, urunler (?k=ekmek|unlu|tatli), urun-detay (?id=), birim (?id=uretim|butik|kafe),
duyurular, sayilarla-hammurabi, iletisim, 404 — Yönetim paneli: `admin/index.html`

## İsterlerin karşılığı
- Menü + alt menüler (Ürünlerimiz, Birimlerimiz), tek tıkla sayfalar, tüm sayfalarda aynı header/footer
- Otomatik değişen, tıklanabilir ürün slider'ı (5 ürün) → ürün detay sayfası (özellik, açıklama, ücret, görseller)
- 5+ duyuru (7 adet), modal pencere, "Daha Fazla" → en yeniden en eskiye sıralı liste; PDF / Word / resim eki mantığı
- İletişim: Google Haritalar + şikayet/öneri formu (müşteri ilişkileri e-postasına mailto taslağı + panelde "Gelen Mesajlar")
- "Sayılarla Hammurabi": Chart.js ile çizgi, halka, çubuk, radar grafikleri ve sayaçlar
- Yönetim paneli (sunucu kodu yok): ürün, duyuru, sayfa içeriği, grafik verisi, mesajlar — veriler localStorage'da tutulur
- Erişilebilirlik: içeriğe geç bağlantısı, klavye ile gezinme, odak çerçevesi, kontrast, alt metinler, ARIA, slider durdur/başlat, hareketi azalt desteği

## Sunumda belirtebileceğiniz ek yenilikler
"Şu an açık/kapalı" rozeti, ürün arama ve kategori filtreleri, WhatsApp ile sipariş bağlantısı, çalışan yönetim paneli (localStorage), görsel yükleme (otomatik küçültme), duyuru türü filtresi.

## Çalıştırma
Herhangi bir statik web sunucusuna (veya hosting'e) klasörü olduğu gibi yükleyin. jQuery, Bootstrap JS, Font Awesome, Google Fonts ve Chart.js CDN'den yüklenir; internet bağlantısı gerekir.
