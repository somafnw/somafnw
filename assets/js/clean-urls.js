(function () {
    var path = window.location.pathname;
    if (path.slice(-5) !== '.html') {
        return;
    }
    var clean = path.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
    if (clean !== path) {
        window.history.replaceState(null, '', clean + window.location.search + window.location.hash);
    }
})();
