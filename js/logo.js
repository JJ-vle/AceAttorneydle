// js/logo.js
const rules = [];

// Must stay first: the first matching rule wins (overrides Christmas)
registerLogoRule({
    name: 'next-chapter',
    // 13/12 2026 -> 27/12 2026
    matches: date => date >= new Date(2026, 11, 13) && date < new Date(2026, 11, 27),
    src: 'resources/img/AceAttorneydleLogo_NextChapter.png'
})
registerLogoRule({
    name: 'pride',
    matches: date => date.getMonth() === 5, // June
    src: 'resources/img/AceAttorneydleLogo_pride.png'
})
registerLogoRule({
    name: 'halloween',
    matches: date => date.getMonth() === 9, // October
    src: 'resources/img/AceAttorneydleLogo_halloween.png'
})
registerLogoRule({
    name: 'christmas',
    matches: date => date.getMonth() === 11, // December
    src: 'resources/img/AceAttorneydleLogo_christmas.png'
})

// Public API to add rules dynamically
export function registerLogoRule(rule) {
    // rule: { name, matches: (Date) => boolean, src }
    if (!rule || typeof rule.matches !== 'function' || !rule.src) return;
    rules.push(rule);
    // Re-apply immediately in case page is already loaded
    applyLogoForDate(new Date());
}

export function applyLogoForDate(date = new Date()) {
    const logoElems = document.querySelectorAll('#logo');
    if (!logoElems || logoElems.length === 0) return;
    // find first matching rule
    const match = rules.find(r => {
        try { return r.matches(date); } catch (e) { return false; }
    });

    logoElems.forEach(img => {
        // store default src if not already stored
        if (!img.dataset.defaultSrc) {
            img.dataset.defaultSrc = img.getAttribute('src') || '';
        }

        const newSrc = match ? match.src : img.dataset.defaultSrc;
        if (newSrc && newSrc !== img.getAttribute('src')) {
            img.setAttribute('src', newSrc);
        }
    });
}

// Apply on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => applyLogoForDate(new Date()));
} else {
    // already ready
    applyLogoForDate(new Date());
}

// Example usage for future dynamic rules (kept as comments):
// registerLogoRule({ name: 'christmas', matches: date => date.getMonth() === 11, src: 'resources/img/AceAttorneydleLogo_xmas.png' });
