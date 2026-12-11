// ── Reusable subscribe popup ─────────────────────────────────────────────────
// Any link to `#subscribe` (or any element with `data-subscribe`) opens a modal
// with the Kit signup form. Visiting a page with `#subscribe` in the URL opens
// it on load. Markdown usage:   [subscribe](#subscribe)
// Close: × button, Esc, or a click outside the card.
(function() {
    var FORM_ACTION = 'https://app.convertkit.com/forms/7337584/subscriptions';
    var OVERLAY_ID  = 'subscribe-popup-overlay';
    var lastFocus   = null;

    function setCookie(name, value, days) {
        var d = new Date();
        d.setDate(d.getDate() + (days || 30));
        document.cookie = name + '=' + encodeURIComponent(value)
            + ';expires=' + d.toUTCString() + ';path=/;SameSite=Strict';
    }

    function clearHash() {
        if (window.location.hash === '#subscribe' && window.history.replaceState) {
            window.history.replaceState(null, '', window.location.pathname + window.location.search);
        }
    }

    function closePopup() {
        var overlay = document.getElementById(OVERLAY_ID);
        if (!overlay) return;
        overlay.classList.remove('subscribe-popup--visible');
        document.removeEventListener('keydown', onKey);
        document.body.classList.remove('subscribe-popup-open');
        setTimeout(function() { if (overlay.parentNode) overlay.parentNode.removeChild(overlay); }, 250);
        clearHash();
        if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    function onKey(e) {
        if (e.key === 'Escape') closePopup();
    }

    function openPopup() {
        if (document.getElementById(OVERLAY_ID)) return;
        lastFocus = document.activeElement;

        var overlay = document.createElement('div');
        overlay.id = OVERLAY_ID;
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-labelledby', 'subscribe-popup-title');
        overlay.innerHTML =
            '<div class="subscribe-popup__card">' +
            '  <button type="button" class="subscribe-popup__close" aria-label="Close">&times;</button>' +
            '  <img class="subscribe-popup__logo" src="/assets/images/logo.png" alt="Arcturus Labs">' +
            '  <h2 id="subscribe-popup-title">Want to follow along?</h2>' +
            '  <p>Get new posts in your inbox &ndash; practical guides on AI software and agentic application design. No spam, ever.</p>' +
            '  <form class="subscribe-popup__form" action="' + FORM_ACTION + '" method="post" target="_blank" rel="noopener">' +
            '    <label class="subscribe-popup__sr" for="subscribe-popup-email">Your email address</label>' +
            '    <input id="subscribe-popup-email" type="email" name="email_address" placeholder="you@example.com" autocomplete="email" required>' +
            '    <button type="submit">Subscribe</button>' +
            '  </form>' +
            '  <p class="subscribe-popup__msg" role="status" aria-live="polite"></p>' +
            '</div>';
        document.body.appendChild(overlay);
        document.body.classList.add('subscribe-popup-open');

        overlay.addEventListener('click', function(e) {
            if (e.target === overlay) closePopup();
        });
        overlay.querySelector('.subscribe-popup__close').addEventListener('click', closePopup);
        overlay.querySelector('form').addEventListener('submit', function() {
            // Mark as a subscriber so the slide-in bar stays away, then confirm.
            setCookie('sub_bar_dismissed', 'true', 30);
            setCookie('subscription_authorized', 'true', 365);
            overlay.querySelector('.subscribe-popup__msg').textContent =
                'Thanks! Check your inbox to confirm your subscription.';
            setTimeout(closePopup, 2500);
        });
        document.addEventListener('keydown', onKey);

        requestAnimationFrame(function() {
            overlay.classList.add('subscribe-popup--visible');
            var input = document.getElementById('subscribe-popup-email');
            if (input) input.focus();
        });
    }

    // Event delegation so it keeps working with Material's instant navigation.
    document.addEventListener('click', function(e) {
        var el = e.target.closest ? e.target.closest('a[href$="#subscribe"], [data-subscribe]') : null;
        if (!el) return;
        e.preventDefault();
        openPopup();
    });

    function openFromHash() {
        if (window.location.hash === '#subscribe') openPopup();
    }
    window.addEventListener('hashchange', openFromHash);
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', openFromHash);
    } else {
        openFromHash();
    }
})();
