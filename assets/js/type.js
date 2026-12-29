(function () {
    if (!window.ityped) {
        return;
    }

    var first = document.querySelector('.ityped');
    if (first) {
        window.ityped.init(first, {
            strings: ['του Εαυτού σας'],
            typeSpeed: 250,
            backSpeed: 200,
            loop: true
        });
    }

    var second = document.querySelector('.ityped2');
    if (second) {
        window.ityped.init(second, {
            strings: ['που Κρύβετε'],
            typeSpeed: 250,
            backSpeed: 200,
            loop: true
        });
    }
})();
