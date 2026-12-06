(function () {
    'use strict';
    var A = ADM, $ = A.$;
    var msgs = KFP.get('messages');
    var modal = new bootstrap.Modal($('#msgModal'));
    function render() {
        var sorted = msgs.slice().sort(function (a, b) { return b.tarih.localeCompare(a.tarih); });
        $('#msgRows').innerHTML = sorted.map(function (m) {
            return '<tr><td class="text-nowrap">' + new Date(m.tarih).toLocaleString('tr-TR', { dateStyle: 'medium', timeStyle: 'short' }) + '</td><td>' + A.esc(m.ad) + '<br><small class="text-secondary">' + A.esc(m.eposta) + '</small></td>' +
                '<td><span class="badge bg-dark">' + A.esc(m.tur) + '</span></td><td>' + A.esc(m.baslik) + '</td>' +
                '<td class="text-end text-nowrap"><button type="button" class="btn btn-sm btn-outline-primary rounded-pill me-1" data-view="' + A.esc(m.id) + '" aria-label="Mesajı oku"><i class="fa fa-eye"></i></button>' +
                '<button type="button" class="btn btn-sm btn-outline-danger rounded-pill" data-del="' + A.esc(m.id) + '" aria-label="Mesajı sil"><i class="fa fa-trash"></i></button></td></tr>';
        }).join('') || '<tr><td colspan="5" class="text-center py-4">Henüz mesaj yok. İletişim sayfasındaki formu doldurarak deneyebilirsiniz.</td></tr>';
    }
    $('#msgRows').addEventListener('click', function (e) {
        var v = e.target.closest('[data-view]'), d = e.target.closest('[data-del]');
        if (v) {
            var m = msgs.filter(function (x) { return x.id === v.getAttribute('data-view'); })[0];
            $('#msgModalTitle').textContent = m.baslik;
            $('#msgModalBody').innerHTML = '<p class="mb-1"><strong>' + A.esc(m.ad) + '</strong> &lt;' + A.esc(m.eposta) + '&gt;</p><p class="text-secondary small">' + A.esc(m.tur) + '</p>' +
                m.icerik.split(/\n+/).map(function (p) { return '<p>' + A.esc(p) + '</p>'; }).join('');
            modal.show();
        }
        if (d && window.confirm('Mesaj silinsin mi?')) {
            msgs = msgs.filter(function (x) { return x.id !== d.getAttribute('data-del'); });
            if (A.save('messages', msgs)) { render(); }
        }
    });
    render();
})();
