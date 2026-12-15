// Links marked `data-copy-link` copy their URL to the clipboard and show a pop-up instead of navigating.
// In Markdown (attr_list): [https://example.com/demo](https://example.com/demo){ data-copy-link }
// Optional: data-copy-message="..." overrides the pop-up text; data-copy-text overrides the copied URL.
(function () {
    var DEFAULT_MESSAGE =
        'Don’t open this link in a regular browser tab. Paste it into your <strong>ChatGPT desktop app</strong> ' +
        '(or another <strong>WebMCP-capable assistant</strong>) so your assistant can use the demo alongside you.';

    var style = document.createElement('style');
    style.textContent =
        '#copy-link-overlay{position:fixed;inset:0;z-index:10001;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.6)}' +
        '#copy-link-modal{background:#12213a;color:#e4eaf2;border:1px solid #2c4468;border-radius:10px;max-width:400px;width:90%;padding:1.1rem 1.4rem;box-shadow:0 8px 32px rgba(0,0,0,.45);font-size:.72rem;line-height:1.5}' +
        '#copy-link-modal h2{margin:0 0 .45rem;font-size:.9rem;color:#fff}' +
        '#copy-link-modal p{margin:0 0 .7rem;font-size:.72rem}' +
        '#copy-link-url{display:block;width:100%;box-sizing:border-box;padding:.5rem .6rem;border:1px solid #2c4468;border-radius:5px;background:#0b1425;color:#e4eaf2;font:inherit;font-size:.72rem}' +
        '#copy-link-modal .copy-link-row{display:flex;justify-content:flex-end;margin-top:.8rem}' +
        '#copy-link-modal button{padding:.4rem 1rem;border:0;border-radius:5px;background:#f1ce91;color:#0b1425;font:inherit;font-size:.72rem;font-weight:700;cursor:pointer}';
    document.head.appendChild(style);

    function copy(text) {
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return legacyCopy(text); });
        }
        return Promise.resolve(legacyCopy(text));
    }

    function legacyCopy(text) {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) {}
        ta.remove();
        return ok;
    }

    function close() {
        var el = document.getElementById('copy-link-overlay');
        if (el) el.remove();
        document.removeEventListener('keydown', onKey);
    }
    function onKey(e) { if (e.key === 'Escape') close(); }

    function show(url, copied, message) {
        close();
        var overlay = document.createElement('div');
        overlay.id = 'copy-link-overlay';
        overlay.innerHTML =
            '<div id="copy-link-modal" role="dialog" aria-modal="true" aria-labelledby="copy-link-title">' +
            '<h2 id="copy-link-title"></h2>' +
            '<p class="copy-link-body"></p>' +
            '<div class="copy-link-row"><button type="button">Got it</button></div></div>';
        overlay.querySelector('h2').textContent = copied ? 'Copied!' : 'Copy this text';
        overlay.querySelector('.copy-link-body').innerHTML =
            (copied ? '' : 'Your browser blocked automatic copying – select and copy the text below. ') + message;
        var input = null;
        if (!copied) { // only needed as a manual-copy fallback
            input = document.createElement('input');
            input.id = 'copy-link-url';
            input.type = 'text';
            input.readOnly = true;
            input.value = url;
            overlay.querySelector('.copy-link-body').after(input);
        }
        overlay.querySelector('button').addEventListener('click', close);
        overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
        document.body.appendChild(overlay);
        document.addEventListener('keydown', onKey);
        if (input) { input.focus(); input.select(); }
        else overlay.querySelector('button').focus();
    }

    document.addEventListener('click', function (e) {
        var link = e.target.closest && e.target.closest('a[data-copy-link]');
        if (!link) return;
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // let power users open it deliberately
        e.preventDefault();
        var text = link.getAttribute('data-copy-text') || link.href;
        var message = link.getAttribute('data-copy-message') || DEFAULT_MESSAGE;
        Promise.resolve(copy(text)).then(function (ok) { show(text, !!ok, message); });
    });
})();
