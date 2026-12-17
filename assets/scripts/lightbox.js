// Click any image in page content to view it full screen; click anywhere (or press Esc) to close.
// Applies automatically to every image in .md-content. Opt out with <img data-no-lightbox>.
// Images that are links (inside <a>), emoji/icons and tiny images are skipped.
(function () {
    var STYLE =
        '.lightbox-zoomable{cursor:zoom-in}' +
        '#lightbox-overlay{position:fixed;inset:0;z-index:10000;display:flex;align-items:center;' +
        'justify-content:center;background:rgba(0,0,0,.92);cursor:zoom-out;padding:0}' +
        '#lightbox-overlay img{max-width:100vw;max-height:100vh;width:auto;height:auto;' +
        'object-fit:contain;margin:0;box-shadow:none;border-radius:0}';

    var style = document.createElement('style');
    style.textContent = STYLE;
    document.head.appendChild(style);

    function eligible(img) {
        if (!img.closest('.md-content')) return false;
        if (img.closest('a') || img.hasAttribute('data-no-lightbox')) return false;
        if (img.classList.contains('twemoji') || img.closest('.twemoji')) return false;
        var w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
        return !(w && h && (w < 80 || h < 80));
    }

    function mark() {
        document.querySelectorAll('.md-content img').forEach(function (img) {
            if (eligible(img)) img.classList.add('lightbox-zoomable');
        });
    }

    function close() {
        var el = document.getElementById('lightbox-overlay');
        if (el) el.remove();
        document.removeEventListener('keydown', onKey);
        document.documentElement.style.overflow = '';
    }

    function onKey(e) { if (e.key === 'Escape') close(); }

    function open(img) {
        close();
        var overlay = document.createElement('div');
        overlay.id = 'lightbox-overlay';
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-label', img.alt || 'Image');
        var big = document.createElement('img');
        big.src = img.currentSrc || img.src;
        big.alt = img.alt || '';
        overlay.appendChild(big);
        overlay.addEventListener('click', close);
        document.body.appendChild(overlay);
        document.documentElement.style.overflow = 'hidden';
        document.addEventListener('keydown', onKey);
    }

    document.addEventListener('click', function (e) {
        var img = e.target;
        if (img && img.tagName === 'IMG' && eligible(img)) {
            e.preventDefault();
            open(img);
        }
    });

    // Mark after load so natural sizes are known; also covers late-loading images.
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mark);
    else mark();
    window.addEventListener('load', mark);
})();
