/* Yönetim paneli ortak yardımcıları (sunucu kodu yok; veri localStorage'da). */
window.ADM = (function () {
    'use strict';
    var A = {};
    A.$ = function (s, r) { return (r || document).querySelector(s); };
    A.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
    A.esc = function (s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    };
    A.src = function (u) { return /^(data:|https?:|\/)/.test(u) ? u : '../' + u; };   // admin/ klasöründen görsel yolu
    A.money = function (n) { return '₺' + Number(n).toLocaleString('tr-TR'); };
    A.fmtDate = function (d) { return new Date(d.length === 10 ? d + 'T00:00:00' : d).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }); };
    A.slug = function (t) {
        var map = { 'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u', 'İ': 'i', 'Ç': 'c', 'Ğ': 'g', 'Ö': 'o', 'Ş': 's', 'Ü': 'u' };
        return String(t).replace(/[çğıöşüİÇĞÖŞÜ]/g, function (c) { return map[c]; }).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'kayit';
    };
    A.toast = function (msg) {
        var t = A.$('#adminToast'); A.$('#adminToastMsg').textContent = msg;
        new bootstrap.Toast(t, { delay: 2800 }).show();
    };
    A.save = function (name, data) {
        if (!KFP.set(name, data)) { A.toast('Kayıt başarısız: tarayıcı depolama alanı dolu olabilir.'); return false; }
        return true;
    };
    // Resmi küçültüp dataURL'e çevirir (localStorage sınırı için)
    A.readImage = function (file, max) {
        return new Promise(function (resolve, reject) {
            var fr = new FileReader();
            fr.onerror = reject;
            fr.onload = function () {
                var img = new Image();
                img.onerror = reject;
                img.onload = function () {
                    var r = Math.min(1, (max || 900) / Math.max(img.width, img.height));
                    var c = document.createElement('canvas');
                    c.width = Math.round(img.width * r); c.height = Math.round(img.height * r);
                    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
                    resolve(c.toDataURL('image/jpeg', 0.8));
                };
                img.src = fr.result;
            };
            fr.readAsDataURL(file);
        });
    };
    A.readFile = function (file) {
        return new Promise(function (resolve, reject) {
            var fr = new FileReader(); fr.onerror = reject; fr.onload = function () { resolve(fr.result); }; fr.readAsDataURL(file);
        });
    };
    var reset = A.$('#resetAll');
    if (reset) {
        reset.addEventListener('click', function () {
            if (window.confirm('Tüm içerik varsayılan örnek verilere döndürülecek. Emin misiniz?')) {
                KFP.resetAll(); window.location.reload();
            }
        });
    }
    return A;
})();
