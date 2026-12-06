(function () {
    'use strict';
    var A = ADM, $ = A.$;
    var pages = KFP.get('pages');
    $('#hBaslik').value = pages.hakkimizda.baslik;
    $('#hP1').value = pages.hakkimizda.p1;
    $('#hP2').value = pages.hakkimizda.p2;
    $('#hP3').value = pages.hakkimizda.p3;
    $('#mMisyon').value = pages.misyon.metin;
    $('#mVizyon').value = pages.vizyon.metin;
    $('#pagesForm').addEventListener('submit', function (e) {
        e.preventDefault();
        pages.hakkimizda = { baslik: $('#hBaslik').value.trim(), p1: $('#hP1').value.trim(), p2: $('#hP2').value.trim(), p3: $('#hP3').value.trim() };
        pages.misyon = { metin: $('#mMisyon').value.trim() };
        pages.vizyon = { metin: $('#mVizyon').value.trim() };
        if (A.save('pages', pages)) { A.toast('Sayfa içerikleri kaydedildi.'); }
    });
})();
