(function ($) {
    "use strict";

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Spinner
    setTimeout(function () { $('#spinner').removeClass('show'); }, 1);

    // WOW (hareketi azaltma tercihi varsa kapalı)
    if (!reduceMotion) { new WOW().init(); }

    // Sabit menü
    $('.fixed-top').css('top', $('.top-bar').height());
    function navState() {
        if ($(window).scrollTop() > 0) {
            $('.fixed-top').addClass('bg-dark').css('top', 0);
        } else {
            $('.fixed-top').removeClass('bg-dark').css('top', $('.top-bar').height());
        }
    }
    $(window).on('scroll resize', navState);
    navState();

    // Yukarı çık
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) { $('.back-to-top').fadeIn('slow'); } else { $('.back-to-top').fadeOut('slow'); }
    });
    $('.back-to-top').click(function (e) {
        e.preventDefault();
        $('html, body').animate({ scrollTop: 0 }, reduceMotion ? 0 : 1200, 'easeInOutExpo');
        return false;
    });

    // Ürün slider'ı: otomatik ilerler, durdurma düğmesi vardır (erişilebilirlik)
    var $hero = $('#heroSlider');
    if ($hero.length) {
        $hero.owlCarousel({
            autoplay: !reduceMotion,
            autoplayTimeout: 5500,
            autoplayHoverPause: true,
            smartSpeed: 1200,
            loop: true,
            nav: true,
            dots: true,
            items: 1,
            navText: ['<i class="bi bi-chevron-left" aria-label="Önceki"></i>', '<i class="bi bi-chevron-right" aria-label="Sonraki"></i>']
        });
        $('#sliderToggle').on('click', function () {
            var paused = $(this).attr('aria-pressed') === 'true';
            if (paused) {
                $hero.trigger('play.owl.autoplay', [5500]);
                $(this).attr({ 'aria-pressed': 'false', 'aria-label': 'Otomatik geçişi durdur' }).html('<i class="fa fa-pause" aria-hidden="true"></i>');
            } else {
                $hero.trigger('stop.owl.autoplay');
                $(this).attr({ 'aria-pressed': 'true', 'aria-label': 'Otomatik geçişi başlat' }).html('<i class="fa fa-play" aria-hidden="true"></i>');
            }
        });
    }

    // Sayaçlar
    $('[data-toggle="counter-up"]').counterUp({ delay: 10, time: 1500 });

    // Yorumlar
    var $t = $('#testimonialSlider');
    if ($t.length) {
        $t.owlCarousel({
            autoplay: !reduceMotion, autoplayTimeout: 6000, autoplayHoverPause: true,
            smartSpeed: 1000, margin: 25, loop: true, center: true, dots: false, nav: true,
            navText: ['<i class="bi bi-chevron-left" aria-label="Önceki yorum"></i>', '<i class="bi bi-chevron-right" aria-label="Sonraki yorum"></i>'],
            responsive: { 0: { items: 1 }, 768: { items: 2 }, 992: { items: 3 } }
        });
    }

})(jQuery);
