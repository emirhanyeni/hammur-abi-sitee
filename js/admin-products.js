(function () {
    'use strict';
    var A = ADM, $ = A.$;
    var STATIC_IMGS = ['img/product-1.jpg', 'img/product-2.jpg', 'img/product-3.jpg', 'img/about-1.jpg', 'img/about-2.jpg', 'img/service-1.jpg', 'img/service-2.jpg', 'img/carousel-1.jpg', 'img/carousel-2.jpg'];
    var cats = KFP.get('categories');
    var products = KFP.get('products');
    var editingId = null, imgs = [];
    var modal = new bootstrap.Modal($('#productModal'));

    $('#pKategori').innerHTML = cats.map(function (c) { return '<option value="' + c.id + '">' + A.esc(c.ad) + '</option>'; }).join('');
    $('#pImgSelect').innerHTML = STATIC_IMGS.map(function (i) { return '<option value="' + i + '">' + i.replace('img/', '') + '</option>'; }).join('');

    function catName(id) { var c = cats.filter(function (x) { return x.id === id; })[0]; return c ? c.ad : id; }

    function renderRows() {
        $('#productRows').innerHTML = products.map(function (p) {
            return '<tr><td><img class="admin-thumb" src="' + A.esc(A.src(p.gorseller[0])) + '" alt=""></td>' +
                '<td><strong>' + A.esc(p.ad) + '</strong><br><small class="text-secondary">' + A.esc(p.ozet) + '</small></td>' +
                '<td>' + A.esc(catName(p.kategori)) + '</td><td>' + A.money(p.fiyat) + '</td>' +
                '<td>' + (p.slider ? '<span class="badge bg-success">Evet</span>' : '<span class="badge bg-secondary">Hayır</span>') + '</td>' +
                '<td class="text-end text-nowrap"><a class="btn btn-sm btn-outline-secondary rounded-pill me-1" target="_blank" href="../urun-detay.html?id=' + encodeURIComponent(p.id) + '" aria-label="' + A.esc(p.ad) + ' sayfasını gör"><i class="fa fa-eye"></i></a>' +
                '<button type="button" class="btn btn-sm btn-outline-primary rounded-pill me-1" data-edit="' + A.esc(p.id) + '" aria-label="' + A.esc(p.ad) + ' düzenle"><i class="fa fa-edit"></i></button>' +
                '<button type="button" class="btn btn-sm btn-outline-danger rounded-pill" data-del="' + A.esc(p.id) + '" aria-label="' + A.esc(p.ad) + ' sil"><i class="fa fa-trash"></i></button></td></tr>';
        }).join('') || '<tr><td colspan="6" class="text-center py-4">Henüz ürün yok.</td></tr>';
    }

    function renderImgs() {
        $('#pImgs').innerHTML = imgs.map(function (u, i) {
            return '<div class="img-chip"><img src="' + A.esc(A.src(u)) + '" alt="' + (i + 1) + '. görsel">' + (i === 0 ? '<span class="badge bg-primary">Ana</span>' : '') +
                '<button type="button" class="btn-close" data-rm="' + i + '" aria-label="' + (i + 1) + '. görseli kaldır"></button></div>';
        }).join('') || '<small class="text-danger">En az bir görsel ekleyin.</small>';
    }

    function open(p) {
        editingId = p ? p.id : null;
        $('#productModalTitle').textContent = p ? 'Ürünü Düzenle' : 'Yeni Ürün';
        $('#pAd').value = p ? p.ad : '';
        $('#pKategori').value = p ? p.kategori : cats[0].id;
        $('#pOzet').value = p ? p.ozet : '';
        $('#pAciklama').value = p ? p.aciklama : '';
        $('#pFiyat').value = p ? p.fiyat : '';
        $('#pBirim').value = p ? p.birim : '';
        $('#pOzellikler').value = p ? (p.ozellikler || []).join('\n') : '';
        $('#pSlider').checked = p ? !!p.slider : false;
        $('#pSlogan').value = p ? p.slogan || '' : '';
        imgs = p ? p.gorseller.slice() : [];
        $('#productForm').classList.remove('was-validated');
        renderImgs(); modal.show();
    }

    $('#addProduct').addEventListener('click', function () { open(null); });
    $('#productRows').addEventListener('click', function (e) {
        var ed = e.target.closest('[data-edit]'), del = e.target.closest('[data-del]');
        if (ed) { open(products.filter(function (p) { return p.id === ed.getAttribute('data-edit'); })[0]); }
        if (del && window.confirm('Bu ürün silinsin mi?')) {
            products = products.filter(function (p) { return p.id !== del.getAttribute('data-del'); });
            if (A.save('products', products)) { renderRows(); A.toast('Ürün silindi.'); }
        }
    });
    $('#pImgs').addEventListener('click', function (e) {
        var rm = e.target.closest('[data-rm]'); if (!rm) { return; }
        imgs.splice(+rm.getAttribute('data-rm'), 1); renderImgs();
    });
    $('#pImgAdd').addEventListener('click', function () { imgs.push($('#pImgSelect').value); renderImgs(); });
    $('#pImgFile').addEventListener('change', function () {
        var files = Array.prototype.slice.call(this.files), self = this;
        Promise.all(files.map(function (f) { return A.readImage(f, 900); })).then(function (urls) {
            imgs = imgs.concat(urls); renderImgs(); self.value = '';
        }).catch(function () { A.toast('Görsel okunamadı.'); });
    });

    $('#productForm').addEventListener('submit', function (e) {
        e.preventDefault();
        var form = this; form.classList.add('was-validated');
        if (!form.checkValidity() || !imgs.length) { if (!imgs.length) { A.toast('En az bir görsel ekleyin.'); } return; }
        var obj = {
            id: editingId, kategori: $('#pKategori').value, ad: $('#pAd').value.trim(), ozet: $('#pOzet').value.trim(),
            aciklama: $('#pAciklama').value.trim(), fiyat: parseFloat($('#pFiyat').value), birim: $('#pBirim').value.trim() || 'adet',
            gorseller: imgs.slice(), slider: $('#pSlider').checked, slogan: $('#pSlogan').value.trim(),
            ozellikler: $('#pOzellikler').value.split('\n').map(function (x) { return x.trim(); }).filter(Boolean)
        };
        if (editingId) {
            products = products.map(function (p) { return p.id === editingId ? obj : p; });
        } else {
            var base = A.slug(obj.ad), id = base, n = 2;
            while (products.some(function (p) { return p.id === id; })) { id = base + '-' + (n++); }
            obj.id = id; products.push(obj);
        }
        if (A.save('products', products)) { renderRows(); modal.hide(); A.toast('Ürün kaydedildi.'); }
    });
    renderRows();
})();
