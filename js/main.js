// ── CURSOR ──
    const cursor = document.getElementById('cursor');
    const cursorRing = document.getElementById('cursorRing');
    let mx = 0, my = 0, rx = 0, ry = 0;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
    function animCursor() {
    if (cursor) { cursor.style.left = mx + 'px'; cursor.style.top = my + 'px'; }
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    if (cursorRing) { cursorRing.style.left = rx + 'px'; cursorRing.style.top = ry + 'px'; }
    requestAnimationFrame(animCursor);
    }
    animCursor();

    // ── THEME ──
    function toggleTheme() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    document.documentElement.setAttribute('data-theme', isLight ? '' : 'light');
    document.getElementById('themeToggle').setAttribute('aria-checked', !isLight);
    }

    // ── LANGUAGE ──
    let currentLang = 'uk';
    function setLang(lang) {
    currentLang = lang;
    document.getElementById('langUk').classList.toggle('active', lang === 'uk');
    document.getElementById('langEn').classList.toggle('active', lang === 'en');

    // Switch text content
    document.querySelectorAll('[data-uk]').forEach(el => {
        const key = 'data-' + lang;
        if (el.getAttribute(key)) el.textContent = el.getAttribute(key);
    });

    // Switch placeholders
    document.querySelectorAll('[data-ph-' + lang + ']').forEach(el => {
        el.placeholder = el.getAttribute('data-ph-' + lang);
    });

    // Switch select options
    document.querySelectorAll('select option[data-' + lang + ']').forEach(opt => {
        opt.textContent = opt.getAttribute('data-' + lang);
    });
    }

    // ── MOBILE NAV ──
    function openMobileNav() { document.getElementById('mobileNav').classList.add('open'); document.body.style.overflow = 'hidden'; }
    function closeMobileNav() { document.getElementById('mobileNav').classList.remove('open'); document.body.style.overflow = ''; }
    document.getElementById('hamburger').addEventListener('click', openMobileNav);

    // ── SCROLL REVEAL ──
    const reveals = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); }
    });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    reveals.forEach(r => obs.observe(r));

    // ── FAQ ──
    function toggleFaq(btn) {
    const item = btn.closest('.faq-item');
    const answer = item.querySelector('.faq-answer');
    const isOpen = item.classList.contains('open');
    // Close all
    document.querySelectorAll('.faq-item.open').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-answer').style.maxHeight = '0';
    });
    if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 32 + 'px';
    }
    }

    // ── SMOOTH SCROLL ──
    document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const t = document.querySelector(a.getAttribute('href'));
        if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
    });

    // ── PARALLAX MESH ──
    document.addEventListener('mousemove', e => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    document.querySelector('.mesh-bg').style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });