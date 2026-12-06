/* Hammurabi Pastanesi — ön yüz betiği: veriyi okuyup sayfaları doldurur. */
(function () {
    'use strict';

    var $ = function (s, r) { return (r || document).querySelector(s); };
    var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

    function esc(s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }
    function money(n) { return '₺' + Number(n).toLocaleString('tr-TR'); }
    function dateParts(d) {
        var dt = new Date(d + 'T00:00:00');
        return {
            day: dt.getDate(),
            short: dt.toLocaleDateString('tr-TR', { month: 'short', year: 'numeric' }),
            long: dt.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
        };
    }
    function paragraphs(text) {
        return String(text || '').split(/\n+/).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
    }
    function param(name) { return new URLSearchParams(window.location.search).get(name); }
    function catName(id) {
        var c = KFP.get('categories').filter(function (x) { return x.id === id; })[0];
        return c ? c.ad : id;
    }
    function getProduct(id) { return KFP.get('products').filter(function (p) { return p.id === id; })[0]; }
    function setTitle(t) { document.title = t + ' | Hammurabi Pastanesi'; }

    // ---- Metin bağlama (yönetim panelinden düzenlenebilir içerikler)
    $$('[data-bind]').forEach(function (el) {
        var v = KFP.path(el.getAttribute('data-bind'));
        if (typeof v === 'string' && v) { el.textContent = v; }
    });

    // ---- "Şu an açık / kapalı" rozeti
    (function () {
        var badge = $('#openBadge');
        if (!badge) { return; }
        var s = KFP.get('site');
        var now = new Date();
        var cur = now.getHours() * 60 + now.getMinutes();
        function mins(t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; }
        var open = cur >= mins(s.acilis) && cur < mins(s.kapanis);
        badge.classList.add(open ? 'is-open' : 'is-closed');
        badge.querySelector('span').textContent = (open ? 'Şu an açığız' : 'Şu an kapalıyız') + ' · ' + s.saat;
    })();

    // ---- Ürün kartı
    function productCard(p, delay) {
        return '<div class="col-lg-4 col-md-6"><article class="product-item position-relative d-flex flex-column bg-white rounded overflow-hidden h-100">' +
            '<div class="text-center p-4">' +
            '<div class="d-inline-block border border-primary rounded-pill px-3 mb-3">' + money(p.fiyat) + ' <small>/ ' + esc(p.birim || 'adet') + '</small></div>' +
            '<h3 class="mb-3 h4"><a class="stretched-link text-reset text-decoration-none" href="urun-detay.html?id=' + encodeURIComponent(p.id) + '">' + esc(p.ad) + '</a></h3>' +
            '<span>' + esc(p.ozet) + '</span></div>' +
            '<div class="position-relative mt-auto"><img class="img-fluid w-100 product-thumb" src="' + esc(p.gorseller[0]) + '" alt="' + esc(p.ad) + '" loading="lazy">' +
            '<div class="product-overlay" aria-hidden="true"><span class="btn btn-lg-square btn-outline-light rounded-circle"><i class="fa fa-eye text-primary"></i></span></div></div>' +
            '</article></div>';
    }

    // ---- Ana sayfa: ürün slider'ı (en az 3 ürün, tıklanınca detay sayfası)
    var hero = $('#heroSlider');
    if (hero) {
        var products = KFP.get('products');
        var slides = products.filter(function (p) { return p.slider; });
        if (slides.length < 3) { slides = products.slice(0, 3); }
        hero.innerHTML = slides.map(function (p) {
            return '<div class="hero-slide position-relative" style="--bg:url(\'' + esc(p.gorseller[0]) + '\')">' +
                '<div class="container"><div class="row align-items-center g-5">' +
                '<div class="col-lg-6 order-2 order-lg-1">' +
                '<p class="text-primary text-uppercase fw-bold mb-2">// ' + esc(catName(p.kategori)) + '</p>' +
                '<h2 class="display-3 text-light mb-3 animated slideInDown">' + esc(p.ad) + '</h2>' +
                '<p class="text-light fs-5 mb-3">' + esc(p.slogan || p.ozet) + '</p>' +
                '<p class="fs-3 text-primary fw-bold mb-4">' + money(p.fiyat) + ' <small class="fs-6 text-light fw-normal">/ ' + esc(p.birim || 'adet') + '</small></p>' +
                '<a class="btn btn-primary rounded-pill py-3 px-5 stretched-link" href="urun-detay.html?id=' + encodeURIComponent(p.id) + '">Ürünü İncele <span class="visually-hidden">: ' + esc(p.ad) + '</span></a>' +
                '</div><div class="col-lg-6 order-1 order-lg-2 text-center"><img class="hero-img" src="' + esc(p.gorseller[0]) + '" alt="' + esc(p.ad) + '"></div>' +
                '</div></div></div>';
        }).join('');
        var wrap = hero.parentNode;
        wrap.insertAdjacentHTML('afterbegin', '<h1 class="visually-hidden">Hammurabi Pastanesi</h1>');
    }

    // ---- Sayaçlar (ana sayfada 4, istatistik sayfasında tümü)
    var facts = $('#factsRow');
    if (facts) {
        var all = KFP.get('stats').sayac;
        var onStatsPage = !!$('.stats-hero');
        var list = onStatsPage ? all : all.slice(0, 4);
        facts.innerHTML = list.map(function (f) {
            var col = onStatsPage ? 'col-lg-2 col-md-4 col-6' : 'col-lg-3 col-md-6';
            return '<div class="' + col + '"><div class="fact-item ' + (onStatsPage ? 'fact-dark' : 'bg-light') + ' rounded text-center h-100 p-4">' +
                '<i class="fa ' + esc(f.ikon) + ' fa-3x text-primary mb-3" aria-hidden="true"></i>' +
                '<p class="mb-2">' + esc(f.k) + '</p>' +
                '<p class="display-6 fw-bold mb-0"><span data-toggle="counter-up">' + esc(f.v) + '</span>' + esc(f.ek) + '</p></div></div>';
        }).join('');
    }

    // ---- Kategori ürün sayıları
    $$('[data-cat-count]').forEach(function (el) {
        var id = el.getAttribute('data-cat-count');
        var n = KFP.get('products').filter(function (p) { return p.kategori === id; }).length;
        el.textContent = n + ' çeşit';
    });

    // ---- Yorumlar
    var tst = $('#testimonialSlider');
    if (tst) {
        tst.innerHTML = KFP.get('testimonials').map(function (t) {
            return '<div class="testimonial-item bg-white rounded p-4"><div class="d-flex align-items-center mb-4">' +
                '<img class="flex-shrink-0 rounded-circle border p-1" src="' + esc(t.gorsel) + '" alt="' + esc(t.ad) + '"><div class="ms-4"><h3 class="h5 mb-1">' + esc(t.ad) + '</h3><span>' + esc(t.meslek) + '</span></div></div>' +
                '<p class="mb-0">' + esc(t.metin) + '</p></div>';
        }).join('');
    }

    // ---- Duyurular (liste + modal)
    function sortedAnn() {
        return KFP.get('announcements').slice().sort(function (a, b) { return b.tarih.localeCompare(a.tarih); });
    }
    var TYPE_CLASS = { 'Kampanya': 'bg-primary', 'Fırsat': 'bg-success', 'Duyuru': 'bg-dark' };
    function annItem(a) {
        var d = dateParts(a.tarih);
        var snippet = String(a.icerik).split(/\n/)[0];
        if (snippet.length > 130) { snippet = snippet.slice(0, 127) + '…'; }
        var clip = a.dosyalar && a.dosyalar.length ? '<i class="fa fa-paperclip me-2" title="' + a.dosyalar.length + ' ek" aria-hidden="true"></i><span class="visually-hidden">' + a.dosyalar.length + ' ek dosya var</span>' : '';
        return '<li><button type="button" class="announce-item" data-id="' + esc(a.id) + '" aria-haspopup="dialog">' +
            '<span class="announce-date"><b>' + d.day + '</b><small>' + esc(d.short) + '</small></span>' +
            '<span class="announce-body"><span class="badge ' + (TYPE_CLASS[a.tur] || 'bg-dark') + ' mb-1">' + esc(a.tur) + '</span>' +
            '<strong class="d-block">' + esc(a.baslik) + '</strong><span class="text-secondary">' + esc(snippet) + '</span></span>' +
            '<span class="announce-end">' + clip + '<i class="fa fa-chevron-right" aria-hidden="true"></i></span></button></li>';
    }
    var annList = $('#announceList');
    if (annList) {
        var limit = +annList.getAttribute('data-limit') || 0;
        var filter = 'Tümü';
        var draw = function () {
            var items = sortedAnn().filter(function (a) { return filter === 'Tümü' || a.tur === filter; });
            if (limit) { items = items.slice(0, limit); }
            annList.innerHTML = items.length ? items.map(annItem).join('') : '<li class="text-center py-4">Bu türde duyuru bulunmuyor.</li>';
            var c = $('#annCount'); if (c) { c.textContent = items.length + ' duyuru'; }
        };
        draw();
        var af = $('#annFilters');
        if (af) {
            af.innerHTML = ['Tümü', 'Duyuru', 'Kampanya', 'Fırsat'].map(function (t, i) {
                return '<button type="button" class="btn btn-sm rounded-pill ' + (i ? 'btn-outline-primary' : 'btn-primary') + '" data-t="' + t + '" aria-pressed="' + (i ? 'false' : 'true') + '">' + t + '</button>';
            }).join('');
            af.addEventListener('click', function (e) {
                var b = e.target.closest('button'); if (!b) { return; }
                filter = b.getAttribute('data-t');
                $$('button', af).forEach(function (x) {
                    var on = x === b;
                    x.className = 'btn btn-sm rounded-pill ' + (on ? 'btn-primary' : 'btn-outline-primary');
                    x.setAttribute('aria-pressed', on ? 'true' : 'false');
                });
                draw();
            });
        }
    }
    var modalEl = $('#announceModal');
    if (modalEl) {
        var bsModal = new bootstrap.Modal(modalEl);
        document.addEventListener('click', function (e) {
            var btn = e.target.closest('.announce-item'); if (!btn) { return; }
            var a = KFP.get('announcements').filter(function (x) { return x.id === btn.getAttribute('data-id'); })[0];
            if (!a) { return; }
            $('#announceModalType').textContent = a.tur;
            $('#announceModalTitle').textContent = a.baslik;
            $('#announceModalDate').textContent = dateParts(a.tarih).long;
            var body = paragraphs(a.icerik);
            var files = a.dosyalar || [];
            files.filter(function (f) { return f.tip === 'resim'; }).forEach(function (f) {
                body += '<img class="img-fluid rounded mt-2" src="' + esc(f.url) + '" alt="' + esc(f.ad) + '">';
            });
            $('#announceModalBody').innerHTML = body;
            var ICON = { pdf: 'fa-file-pdf', word: 'fa-file-word', resim: 'fa-file-image' };
            $('#announceModalFiles').innerHTML = files.map(function (f) {
                return '<a class="btn btn-outline-primary btn-sm rounded-pill" href="' + esc(f.url) + '" download="' + esc(f.ad) + '" target="_blank" rel="noopener"><i class="fa ' + (ICON[f.tip] || 'fa-file') + ' me-2" aria-hidden="true"></i>' + esc(f.ad) + '</a>';
            }).join('');
            bsModal.show();
        });
    }

    // ---- Ürünler sayfası (kategori filtresi + arama)
    var grid = $('#productGrid');
    if (grid) {
        var cats = KFP.get('categories');
        var active = param('k') || 'hepsi';
        var q = '';
        var pills = $('#catFilters');
        var drawProducts = function () {
            var items = KFP.get('products').filter(function (p) {
                return (active === 'hepsi' || p.kategori === active) &&
                    (!q || (p.ad + ' ' + p.ozet).toLocaleLowerCase('tr').indexOf(q) > -1);
            });
            grid.innerHTML = items.length ? items.map(productCard).join('') : '<p class="text-center">Aramanıza uygun ürün bulunamadı.</p>';
            var c = cats.filter(function (x) { return x.id === active; })[0];
            $('#catDesc').textContent = c ? c.aciklama : 'Tüm ürünlerimiz her gün taze hazırlanır.';
            var h = c ? c.ad : 'Ürünlerimiz';
            var ph = $('#pageTitle'); if (ph) { ph.textContent = h; }
            var bc = $('.breadcrumb-item.active'); if (bc) { bc.textContent = h; }
            setTitle(h);
            $$('button', pills).forEach(function (b) {
                var on = b.getAttribute('data-k') === active;
                b.className = 'btn rounded-pill ' + (on ? 'btn-primary' : 'btn-outline-primary');
                b.setAttribute('aria-pressed', on ? 'true' : 'false');
            });
        };
        pills.innerHTML = [{ id: 'hepsi', ad: 'Tümü' }].concat(cats).map(function (c) {
            return '<button type="button" class="btn rounded-pill btn-outline-primary" data-k="' + c.id + '" aria-pressed="false">' + esc(c.ad) + '</button>';
        }).join('');
        pills.addEventListener('click', function (e) {
            var b = e.target.closest('button'); if (!b) { return; }
            active = b.getAttribute('data-k');
            history.replaceState(null, '', active === 'hepsi' ? 'urunler.html' : 'urunler.html?k=' + active);
            drawProducts();
        });
        $('#productSearch').addEventListener('input', function () { q = this.value.trim().toLocaleLowerCase('tr'); drawProducts(); });
        drawProducts();
    }

    // ---- Ürün detay sayfası
    var pd = $('#productDetail');
    if (pd) {
        var p = getProduct(param('id'));
        if (!p) {
            pd.innerHTML = '<div class="container text-center"><h2 class="mb-3">Ürün bulunamadı</h2><a class="btn btn-primary rounded-pill px-5" href="urunler.html">Tüm ürünlere dön</a></div>';
        } else {
            var s = KFP.get('site');
            setTitle(p.ad);
            var ph2 = $('#pageTitle'); if (ph2) { ph2.textContent = p.ad; }
            var bc2 = $('.breadcrumb-item.active'); if (bc2) { bc2.textContent = p.ad; }
            var related = KFP.get('products').filter(function (x) { return x.kategori === p.kategori && x.id !== p.id; }).slice(0, 3);
            var msg = encodeURIComponent('Merhaba, "' + p.ad + '" için sipariş vermek istiyorum.');
            pd.innerHTML = '<div class="container"><div class="row g-5">' +
                '<div class="col-lg-6"><div class="gallery-main rounded overflow-hidden mb-3"><img id="galleryMain" class="w-100" src="' + esc(p.gorseller[0]) + '" alt="' + esc(p.ad) + '"></div>' +
                '<div class="d-flex gap-2 flex-wrap" role="group" aria-label="Ürün görselleri">' + p.gorseller.map(function (g, i) {
                    return '<button type="button" class="gallery-thumb' + (i === 0 ? ' active' : '') + '" data-src="' + esc(g) + '" aria-label="' + (i + 1) + '. görseli göster"><img src="' + esc(g) + '" alt=""></button>';
                }).join('') + '</div></div>' +
                '<div class="col-lg-6"><a class="badge bg-primary text-decoration-none mb-3" href="urunler.html?k=' + esc(p.kategori) + '">' + esc(catName(p.kategori)) + '</a>' +
                '<h2 class="display-6 mb-2">' + esc(p.ad) + '</h2>' +
                '<p class="display-5 text-primary fw-bold mb-3">' + money(p.fiyat) + ' <small class="fs-6 text-secondary fw-normal">/ ' + esc(p.birim || 'adet') + '</small></p>' +
                '<p class="lead">' + esc(p.ozet) + '</p>' + paragraphs(p.aciklama) +
                '<h3 class="h5 mt-4">Ürün Özellikleri</h3><ul class="list-unstyled feature-list">' + (p.ozellikler || []).map(function (o) {
                    return '<li><i class="fa fa-check text-primary me-2" aria-hidden="true"></i>' + esc(o) + '</li>';
                }).join('') + '</ul>' +
                '<div class="d-flex flex-wrap gap-2 mt-4"><a class="btn btn-primary rounded-pill py-3 px-4" href="tel:' + esc(s.telefon_href) + '"><i class="fa fa-phone-alt me-2" aria-hidden="true"></i>Telefonla Sipariş</a>' +
                '<a class="btn btn-success rounded-pill py-3 px-4" href="https://wa.me/' + esc(s.whatsapp) + '?text=' + msg + '" target="_blank" rel="noopener"><i class="fab fa-whatsapp me-2" aria-hidden="true"></i>WhatsApp</a>' +
                '<a class="btn btn-outline-dark rounded-pill py-3 px-4" href="urunler.html">Tüm Ürünler</a></div></div></div>' +
                (related.length ? '<div class="mt-6"><h3 class="h3 mb-4 text-center">Bunlara da göz atın</h3><div class="row g-4">' + related.map(productCard).join('') + '</div></div>' : '') + '</div>';
            pd.addEventListener('click', function (e) {
                var t = e.target.closest('.gallery-thumb'); if (!t) { return; }
                $('#galleryMain').src = t.getAttribute('data-src');
                $$('.gallery-thumb', pd).forEach(function (x) { x.classList.toggle('active', x === t); });
            });
        }
    }

    // ---- Birim sayfası
    var ud = $('#unitDetail');
    if (ud) {
        var units = KFP.get('units');
        var u = units.filter(function (x) { return x.id === param('id'); })[0] || units[0];
        setTitle(u.ad);
        var ph3 = $('#pageTitle'); if (ph3) { ph3.textContent = u.ad; }
        var bc3 = $('.breadcrumb-item.active'); if (bc3) { bc3.textContent = u.ad; }
        ud.innerHTML = '<div class="container"><div class="row g-5 align-items-center">' +
            '<div class="col-lg-6"><img class="img-fluid rounded w-100 unit-img" src="' + esc(u.gorsel) + '" alt="' + esc(u.ad) + '"></div>' +
            '<div class="col-lg-6"><div class="btn-lg-square bg-primary rounded-circle mb-3"><i class="fa ' + esc(u.ikon) + ' text-white" aria-hidden="true"></i></div>' +
            '<h2 class="display-6 mb-3">' + esc(u.ad) + '</h2><p class="lead">' + esc(u.ozet) + '</p><p>' + esc(u.aciklama) + '</p>' +
            '<ul class="list-unstyled">' + u.maddeler.map(function (m) { return '<li class="mb-1"><i class="fa fa-check text-primary me-2" aria-hidden="true"></i>' + esc(m) + '</li>'; }).join('') + '</ul></div></div>' +
            '<div class="row g-3 mt-5">' + u.bilgiler.map(function (b) {
                return '<div class="col-6 col-lg-3"><div class="bg-light rounded p-4 h-100 text-center"><p class="text-primary text-uppercase small fw-bold mb-1">' + esc(b[0]) + '</p><p class="mb-0 fw-bold">' + esc(b[1]) + '</p></div></div>';
            }).join('') + '</div>' +
            '<h3 class="h4 text-center mt-6 mb-4">Diğer Birimlerimiz</h3><div class="row g-4">' + units.filter(function (x) { return x.id !== u.id; }).map(function (x) {
                return '<div class="col-md-6"><a class="unit-card d-block bg-light rounded p-4 h-100 text-decoration-none" href="birim.html?id=' + esc(x.id) + '"><div class="btn-lg-square bg-primary rounded-circle mb-3"><i class="fa ' + esc(x.ikon) + ' text-white" aria-hidden="true"></i></div><h4 class="h5 text-dark">' + esc(x.ad) + '</h4><p class="mb-0 text-secondary">' + esc(x.ozet) + '</p></a></div>';
            }).join('') + '</div></div>';
    }

    // ---- İletişim formu: doğrulama, e-posta taslağı (mailto) ve yönetim paneline kayıt
    var form = $('#contactForm');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            form.classList.add('was-validated');
            if (!form.checkValidity()) { var bad = form.querySelector(':invalid'); if (bad) { bad.focus(); } return; }
            var s = KFP.get('site');
            var m = {
                id: 'm' + Date.now(), tarih: new Date().toISOString(),
                ad: $('#cfAd').value.trim(), eposta: $('#cfEposta').value.trim(), tur: $('#cfTur').value,
                baslik: $('#cfBaslik').value.trim(), icerik: $('#cfIcerik').value.trim()
            };
            var list = KFP.get('messages'); list.push(m); KFP.set('messages', list);
            // Sunucu kodu yazılmadığı için e-posta istemcisinde müşteri ilişkileri temsilcisine hazır taslak açılır.
            var body = 'Gönderen: ' + m.ad + ' <' + m.eposta + '>\nTür: ' + m.tur + '\n\n' + m.icerik;
            var href = 'mailto:' + s.crm_eposta + '?subject=' + encodeURIComponent('[' + m.tur + '] ' + m.baslik) + '&body=' + encodeURIComponent(body);
            $('#formAlert').innerHTML = '<div class="alert alert-success" role="alert"><strong>Teşekkürler ' + esc(m.ad) + '!</strong> Mesajınız müşteri ilişkileri temsilcimize (' + esc(s.crm_eposta) + ') iletilmek üzere hazırlandı. E-posta uygulamanız açılmadıysa <a class="alert-link" href="' + href + '">buraya tıklayın</a>.</div>';
            form.reset(); form.classList.remove('was-validated');
            window.location.href = href;
        });
    }
})();
