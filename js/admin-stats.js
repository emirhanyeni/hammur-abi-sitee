(function () {
    'use strict';
    var A = ADM, $ = A.$;
    var st = KFP.get('stats');

    // Düzenlenebilir tablo şemaları: [anahtar, başlık, tip]
    var SCHEMA = {
        sayac: { title: 'Sayaçlar (ana sayfa ve istatistik sayfası)', cols: [['k', 'Etiket', 'text'], ['v', 'Değer', 'number'], ['ek', 'Sonek (+)', 'text'], ['ikon', 'Font Awesome ikonu', 'text']] },
        kategori: { title: 'Satış dağılımı (%)', cols: [['k', 'Kategori', 'text'], ['v', 'Pay', 'number']] },
        encok: { title: 'En çok satan ürünler', cols: [['k', 'Ürün', 'text'], ['v', 'Adet / ay', 'number']] },
        memnuniyet: { title: 'Müşteri memnuniyeti (0–5)', cols: [['k', 'Ölçüt', 'text'], ['v', 'Puan', 'number']] },
        saatlik: { title: 'Saatlik müşteri yoğunluğu', cols: [['k', 'Saat', 'text'], ['v', 'Müşteri', 'number']] }
    };

    function table(key) {
        var s = SCHEMA[key];
        var head = s.cols.map(function (c) { return '<th scope="col">' + c[1] + '</th>'; }).join('') + '<th scope="col"><span class="visually-hidden">Sil</span></th>';
        var rows = st[key].map(function (r, i) {
            return '<tr>' + s.cols.map(function (c) {
                return '<td><input class="form-control form-control-sm" type="' + c[2] + '"' + (c[2] === 'number' ? ' step="any"' : '') + ' data-k="' + key + '" data-i="' + i + '" data-c="' + c[0] + '" value="' + A.esc(r[c[0]]) + '" aria-label="' + c[1] + ' ' + (i + 1) + '. satır"></td>';
            }).join('') + '<td><button type="button" class="btn btn-sm btn-outline-danger rounded-pill" data-del="' + key + ':' + i + '" aria-label="' + (i + 1) + '. satırı sil"><i class="fa fa-trash"></i></button></td></tr>';
        }).join('');
        return '<div class="admin-card mb-4"><div class="d-flex justify-content-between align-items-center mb-2"><h2 class="h5 mb-0">' + s.title + '</h2><button type="button" class="btn btn-sm btn-outline-primary rounded-pill" data-add="' + key + '"><i class="fa fa-plus me-1"></i>Satır ekle</button></div>' +
            '<div class="table-responsive"><table class="table table-sm align-middle mb-0"><thead><tr>' + head + '</tr></thead><tbody>' + rows + '</tbody></table></div></div>';
    }
    function monthly() {
        var a = st.aylik;
        var rows = a.etiket.map(function (m, i) {
            return '<tr><th scope="row">' + A.esc(m) + '</th><td><input class="form-control form-control-sm" type="number" data-m="seri1" data-i="' + i + '" value="' + a.seri1[i] + '" aria-label="' + m + ' ' + A.esc(a.seri1_ad) + '"></td><td><input class="form-control form-control-sm" type="number" data-m="seri2" data-i="' + i + '" value="' + a.seri2[i] + '" aria-label="' + m + ' ' + A.esc(a.seri2_ad) + '"></td></tr>';
        }).join('');
        return '<div class="admin-card mb-4"><h2 class="h5">Aylık sipariş sayısı</h2><div class="row g-2 mb-2"><div class="col-6"><label class="form-label small" for="s1ad">1. seri adı</label><input class="form-control form-control-sm" id="s1ad" value="' + A.esc(a.seri1_ad) + '"></div><div class="col-6"><label class="form-label small" for="s2ad">2. seri adı</label><input class="form-control form-control-sm" id="s2ad" value="' + A.esc(a.seri2_ad) + '"></div></div>' +
            '<div class="table-responsive"><table class="table table-sm align-middle mb-0"><thead><tr><th scope="col">Ay</th><th scope="col">1. seri</th><th scope="col">2. seri (0 = veri yok)</th></tr></thead><tbody>' + rows + '</tbody></table></div></div>';
    }
    function sync() {
        A.$$('input[data-k]').forEach(function (inp) {
            var r = st[inp.getAttribute('data-k')][+inp.getAttribute('data-i')], c = inp.getAttribute('data-c');
            r[c] = inp.type === 'number' ? Number(inp.value) : inp.value;
        });
        A.$$('input[data-m]').forEach(function (inp) { st.aylik[inp.getAttribute('data-m')][+inp.getAttribute('data-i')] = Number(inp.value); });
        st.aylik.seri1_ad = $('#s1ad').value; st.aylik.seri2_ad = $('#s2ad').value;
    }
    function render() {
        $('#statsEditors').innerHTML = ['sayac', 'kategori', 'encok', 'memnuniyet', 'saatlik'].map(table).join('') + monthly();
    }
    $('#statsEditors').addEventListener('click', function (e) {
        var add = e.target.closest('[data-add]'), del = e.target.closest('[data-del]');
        if (add) { sync(); var k = add.getAttribute('data-add'); var row = {}; SCHEMA[k].cols.forEach(function (c) { row[c[0]] = c[2] === 'number' ? 0 : ''; }); if (k === 'sayac') { row.ikon = 'fa-star'; } st[k].push(row); render(); }
        if (del) { sync(); var p = del.getAttribute('data-del').split(':'); st[p[0]].splice(+p[1], 1); render(); }
    });
    $('#statsForm').addEventListener('submit', function (e) {
        e.preventDefault(); sync();
        if (A.save('stats', st)) { A.toast('Grafik verileri kaydedildi.'); }
    });
    render();
})();
