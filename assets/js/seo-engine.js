/**
 * Legacy SEO helper — intentionally conservative.
 *
 * Static per-page title, description, canonical, Open Graph and JSON-LD
 * metadata in the HTML source are authoritative. Do not overwrite them with
 * generic site-wide values, query-string URLs, or duplicate schema nodes.
 *
 * Retained as a compatibility stub for any older page that may still refer
 * to this asset. It only supplies a clean canonical URL when a page has none.
 */
(function () {
    'use strict';

    if (document.querySelector('link[rel="canonical"]')) return;

    const { origin, pathname } = window.location;
    const cleanPath = pathname.endsWith('/') ? pathname : pathname + '/';
    const canonical = document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = new URL(cleanPath, origin).href;
    document.head.appendChild(canonical);
})();
