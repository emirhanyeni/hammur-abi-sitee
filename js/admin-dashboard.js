(function () {
    'use strict';
    var A = ADM;
    var products = KFP.get('products'), ann = KFP.get('announcements'), msgs = KFP.get('messages'), cats = KFP.get('categories');
    var cards = [
        ['fa-bread-slice', 'Ürün', products.length, 'urunler.html'],
        ['fa-images', 'Slider\'daki ürün', products.filter(function (p) { return p.slider; }).length, 'urunler.html'],
        ['fa-bullhorn', 'Duyuru', ann.length, 'duyurular.html'],
        ['fa-envelope-open-text', 'Gelen mesaj', msgs.length, 'mesajlar.html']
    ];
    A.$('#dashCards').innerHTML = cards.map(function (c) {
        return '<div class="col-6 col-xl-3"><a class="admin-stat text-decoration-none" href="' + c[3] + '"><i class="fa ' + c[0] + '" aria-hidden="true"></i><span class="admin-stat-num">' + c[2] + '</span><span class="admin-stat-label">' + c[1] + '</span></a></div>';
    }).join('');
    A.$('#dashAnn').innerHTML = ann.slice().sort(function (a, b) { return b.tarih.localeCompare(a.tarih); }).slice(0, 5).map(function (a) {
        return '<li class="py-2 border-bottom"><small class="text-secondary d-block">' + A.fmtDate(a.tarih) + '</small>' + A.esc(a.baslik) + '</li>';
    }).join('');
    if (typeof Chart !== 'undefined') {
        new Chart(A.$('#dashChart'), {
            type: 'bar',
            data: { labels: cats.map(function (c) { return c.ad; }), datasets: [{ label: 'Ürün', data: cats.map(function (c) { return products.filter(function (p) { return p.kategori === c.id; }).length; }), backgroundColor: '#A94E18', borderRadius: 6 }] },
            options: { maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { precision: 0 } } } }
        });
    }
})();
