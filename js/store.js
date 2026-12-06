/* Basit veri deposu: varsayılan veriler data.js'te, yönetim panelinde yapılan değişiklikler localStorage'da saklanır.
   (Sunucu tarafı kod yoktur; içerik yönetimi mantığı tarayıcıda simüle edilir.) */
(function () {
    'use strict';
    var PREFIX = 'kfp_v1_';
    var D = window.KFP_DEFAULTS || {};

    function clone(x) { return JSON.parse(JSON.stringify(x)); }

    window.KFP = {
        defaults: D,
        get: function (name) {
            try {
                var raw = window.localStorage.getItem(PREFIX + name);
                if (raw) { return JSON.parse(raw); }
            } catch (e) { /* depolama kapalıysa varsayılana düş */ }
            return clone(D[name]);
        },
        set: function (name, value) {
            try { window.localStorage.setItem(PREFIX + name, JSON.stringify(value)); return true; }
            catch (e) { return false; }
        },
        reset: function (name) {
            try { window.localStorage.removeItem(PREFIX + name); } catch (e) { /* yoksay */ }
        },
        resetAll: function () {
            Object.keys(D).forEach(function (k) { window.KFP.reset(k); });
        },
        path: function (p) {
            var parts = p.split('.');
            var v = this.get(parts.shift());
            while (v != null && parts.length) { v = v[parts.shift()]; }
            return v;
        }
    };
})();
