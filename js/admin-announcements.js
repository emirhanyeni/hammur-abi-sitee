(function () {
    'use strict';
    var A = ADM, $ = A.$;
    var list = KFP.get('announcements');
    var editingId = null, files = [];
    var modal = new bootstrap.Modal($('#annModal'));
    var MAX = 700 * 1024;

    function typeOf(name, mime) {
        var n = name.toLowerCase();
        if (/\.pdf$/.test(n)) { return 'pdf'; }
        if (/\.(docx?|dotx?)$/.test(n)) { return 'word'; }
        if (/^image\//.test(mime || '')) { return 'resim'; }
        return 'dosya';
    }
    function sorted() { return list.slice().sort(function (a, b) { return b.tarih.localeCompare(a.tarih); }); }
    function render() {
        $('#annRows').innerHTML = sorted().map(function (a) {
            return '<tr><td class="text-nowrap">' + A.fmtDate(a.tarih) + '</td><td><strong>' + A.esc(a.baslik) + '</strong></td>' +
                '<td><span class="badge bg-dark">' + A.esc(a.tur) + '</span></td><td>' + ((a.dosyalar || []).length ? '<i class="fa fa-paperclip me-1" aria-hidden="true"></i>' + a.dosyalar.length : '—') + '</td>' +
                '<td class="text-end text-nowrap"><button type="button" class="btn btn-sm btn-outline-primary rounded-pill me-1" data-edit="' + A.esc(a.id) + '" aria-label="' + A.esc(a.baslik) + ' düzenle"><i class="fa fa-edit"></i></button>' +
                '<button type="button" class="btn btn-sm btn-outline-danger rounded-pill" data-del="' + A.esc(a.id) + '" aria-label="' + A.esc(a.baslik) + ' sil"><i class="fa fa-trash"></i></button></td></tr>';
        }).join('') || '<tr><td colspan="5" class="text-center py-4">Henüz duyuru yok.</td></tr>';
    }
    function renderFiles() {
        var ICON = { pdf: 'fa-file-pdf', word: 'fa-file-word', resim: 'fa-file-image' };
        $('#aFiles').innerHTML = files.map(function (f, i) {
            return '<li class="d-flex align-items-center justify-content-between border rounded px-3 py-2 mb-1"><span><i class="fa ' + (ICON[f.tip] || 'fa-file') + ' me-2 text-primary" aria-hidden="true"></i>' + A.esc(f.ad) + '</span>' +
                '<button type="button" class="btn-close" data-rm="' + i + '" aria-label="' + A.esc(f.ad) + ' dosyasını kaldır"></button></li>';
        }).join('');
    }
    function open(a) {
        editingId = a ? a.id : null;
        $('#annModalTitle').textContent = a ? 'Duyuruyu Düzenle' : 'Yeni Duyuru';
        $('#aBaslik').value = a ? a.baslik : '';
        $('#aTur').value = a ? a.tur : 'Duyuru';
        $('#aTarih').value = a ? a.tarih : new Date().toISOString().slice(0, 10);
        $('#aIcerik').value = a ? a.icerik : '';
        files = a ? (a.dosyalar || []).slice() : [];
        $('#annForm').classList.remove('was-validated');
        renderFiles(); modal.show();
    }
    $('#addAnn').addEventListener('click', function () { open(null); });
    $('#annRows').addEventListener('click', function (e) {
        var ed = e.target.closest('[data-edit]'), del = e.target.closest('[data-del]');
        if (ed) { open(list.filter(function (a) { return a.id === ed.getAttribute('data-edit'); })[0]); }
        if (del && window.confirm('Bu duyuru silinsin mi?')) {
            list = list.filter(function (a) { return a.id !== del.getAttribute('data-del'); });
            if (A.save('announcements', list)) { render(); A.toast('Duyuru silindi.'); }
        }
    });
    $('#aFiles').addEventListener('click', function (e) {
        var rm = e.target.closest('[data-rm]'); if (!rm) { return; }
        files.splice(+rm.getAttribute('data-rm'), 1); renderFiles();
    });
    $('#aDosya').addEventListener('change', function () {
        var self = this, picked = Array.prototype.slice.call(this.files);
        picked.forEach(function (f) {
            var tip = typeOf(f.name, f.type);
            if (tip === 'dosya') { A.toast(f.name + ': yalnızca PDF, Word veya resim eklenebilir.'); return; }
            if (f.size > MAX) { A.toast(f.name + ' 700 KB sınırını aşıyor.'); return; }
            A.readFile(f).then(function (url) { files.push({ ad: f.name, tip: tip, url: url }); renderFiles(); });
        });
        self.value = '';
    });
    $('#annForm').addEventListener('submit', function (e) {
        e.preventDefault();
        this.classList.add('was-validated');
        if (!this.checkValidity()) { return; }
        var obj = { id: editingId, baslik: $('#aBaslik').value.trim(), tur: $('#aTur').value, tarih: $('#aTarih').value, icerik: $('#aIcerik').value.trim(), dosyalar: files.slice() };
        if (editingId) { list = list.map(function (a) { return a.id === editingId ? obj : a; }); }
        else { obj.id = 'd' + Date.now(); list.push(obj); }
        if (A.save('announcements', list)) { render(); modal.hide(); A.toast('Duyuru kaydedildi.'); }
    });
    render();
})();
