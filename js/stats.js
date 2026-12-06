/* "Sayılarla Hammurabi" sayfası: Chart.js grafikleri */
(function () {
    'use strict';
    if (typeof Chart === 'undefined') {
        document.querySelectorAll('.chart-box').forEach(function (b) {
            b.innerHTML = '<p class="text-center text-secondary my-5">Grafik kütüphanesi yüklenemedi. İnternet bağlantınızı kontrol edin.</p>';
        });
        return;
    }
    var st = KFP.get('stats');
    var C = ['#A94E18', '#F2B56B', '#5A3825', '#D98E4A', '#3F7D58', '#C9A27A'];
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    Chart.defaults.font.family = "'Nunito', sans-serif";
    Chart.defaults.color = '#4a3a30';
    if (reduce) { Chart.defaults.animation = false; }
    function el(id) { return document.getElementById(id); }
    function labels(a) { return a.map(function (x) { return x.k; }); }
    function vals(a) { return a.map(function (x) { return Number(x.v); }); }

    new Chart(el('chAylik'), {
        type: 'line',
        data: {
            labels: st.aylik.etiket,
            datasets: [
                { label: st.aylik.seri1_ad, data: st.aylik.seri1, borderColor: C[1], backgroundColor: C[1], tension: .35, pointRadius: 3 },
                { label: st.aylik.seri2_ad, data: st.aylik.seri2.map(function (v) { return v === 0 ? null : v; }), borderColor: C[0], backgroundColor: 'rgba(169,78,24,.15)', fill: true, tension: .35, pointRadius: 3 }
            ]
        },
        options: { maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } }, scales: { y: { beginAtZero: false } } }
    });
    new Chart(el('chKategori'), {
        type: 'doughnut',
        data: { labels: labels(st.kategori), datasets: [{ data: vals(st.kategori), backgroundColor: C, borderWidth: 2 }] },
        options: { maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
    });
    new Chart(el('chEnCok'), {
        type: 'bar',
        data: { labels: labels(st.encok), datasets: [{ label: 'Adet / ay', data: vals(st.encok), backgroundColor: C[0], borderRadius: 6 }] },
        options: { indexAxis: 'y', maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });
    new Chart(el('chMemnuniyet'), {
        type: 'radar',
        data: { labels: labels(st.memnuniyet), datasets: [{ label: 'Puan', data: vals(st.memnuniyet), backgroundColor: 'rgba(169,78,24,.25)', borderColor: C[0], pointBackgroundColor: C[0] }] },
        options: { maintainAspectRatio: false, scales: { r: { min: 0, max: 5, ticks: { stepSize: 1 } } }, plugins: { legend: { display: false } } }
    });
    new Chart(el('chSaatlik'), {
        type: 'bar',
        data: { labels: st.saatlik.map(function (x) { return x.k + ':00'; }), datasets: [{ label: 'Müşteri', data: vals(st.saatlik), backgroundColor: C.slice(0, 1).concat(C[3]), borderRadius: 6 }] },
        options: { maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });
})();
