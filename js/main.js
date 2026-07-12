const menuButton = document.getElementById('menuButton');
const nav = document.querySelector('.nav');
const header = document.querySelector('.site-header');
const heroVisual = document.querySelector('.parallax-hero');
const typeTarget = document.querySelector('.type-target');
const cursorDot = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');
const scrollProgress = document.querySelector('.scroll-progress');
const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

requestAnimationFrame(() => {
    requestAnimationFrame(() => document.documentElement.classList.add('motion-ready'));
});

const gemDust = document.getElementById('gemDust');
if (gemDust && !prefersReducedMotion) {
    const colors = ['#ddf486', '#ef7897', '#b999e2', '#f0edf5'];
    const fragment = document.createDocumentFragment();
    for (let index = 0; index < 20; index += 1) {
        const particle = document.createElement('span');
        particle.style.left = `${(index * 37 + 11) % 96}%`;
        particle.style.top = `${22 + ((index * 47) % 72)}%`;
        particle.style.setProperty('--size', `${2 + (index % 3)}px`);
        particle.style.setProperty('--duration', `${6.4 + (index % 6) * .75}s`);
        particle.style.setProperty('--delay', `${-((index * .83) % 7)}s`);
        particle.style.setProperty('--drift', `${(index % 2 ? 1 : -1) * (12 + (index % 5) * 6)}px`);
        particle.style.setProperty('--dust-color', colors[index % colors.length]);
        fragment.appendChild(particle);
    }
    gemDust.appendChild(fragment);
}

if (menuButton && nav) {
    const setMenu = (open) => {
        nav.classList.toggle('is-open', open);
        menuButton.setAttribute('aria-expanded', String(open));
        menuButton.setAttribute('aria-label', open ? '关闭导航' : '打开导航');
    };

    menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('click', (event) => {
        if (nav.classList.contains('is-open') && !nav.contains(event.target) && !menuButton.contains(event.target)) setMenu(false);
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && nav.classList.contains('is-open')) {
            setMenu(false);
            menuButton.focus();
        }
    });
    window.addEventListener('resize', () => {
        if (window.innerWidth > 980) setMenu(false);
    });
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    });
});

const revealElements = document.querySelectorAll('.reveal');
if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((element) => element.classList.add('is-visible'));
} else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealElements.forEach((element) => revealObserver.observe(element));
}

if (typeTarget) {
    const text = typeTarget.dataset.text || '';
    if (prefersReducedMotion) {
        typeTarget.textContent = text;
    } else {
        let index = 0;
        const write = () => {
            typeTarget.textContent = text.slice(0, index);
            index += 1;
            if (index <= text.length) window.setTimeout(write, 38);
        };
        window.setTimeout(write, 360);
    }
}

let framePending = false;
function updateScrollEffects() {
    framePending = false;
    const scrollY = window.scrollY;
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    header?.classList.toggle('is-scrolled', scrollY > 20);
    if (scrollProgress) scrollProgress.style.width = `${Math.min(scrollY / maxScroll * 100, 100)}%`;
    if (heroVisual && !prefersReducedMotion && window.innerWidth > 980) {
        heroVisual.style.transform = `translate3d(0, ${Math.min(scrollY * .045, 22)}px, 0)`;
    }
}
function requestScrollUpdate() {
    if (!framePending) {
        framePending = true;
        requestAnimationFrame(updateScrollEffects);
    }
}
updateScrollEffects();
window.addEventListener('scroll', requestScrollUpdate, { passive: true });
window.addEventListener('resize', requestScrollUpdate);

if (canHover && !prefersReducedMotion && cursorDot && cursorRing) {
    document.documentElement.classList.add('custom-cursor');
    window.addEventListener('pointermove', (event) => {
        cursorDot.style.opacity = '1';
        cursorRing.style.opacity = '1';
        const position = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
        cursorDot.style.transform = position;
        cursorRing.style.transform = position;
    });
    document.documentElement.addEventListener('pointerleave', () => {
        cursorDot.style.opacity = '0';
        cursorRing.style.opacity = '0';
    });
    document.querySelectorAll('a, button, .tilt-card').forEach((item) => {
        item.addEventListener('pointerenter', () => cursorRing.classList.add('is-hovering'));
        item.addEventListener('pointerleave', () => cursorRing.classList.remove('is-hovering'));
    });
}

if (canHover && !prefersReducedMotion) {
    document.querySelectorAll('.project-card, .link-list > a, .link-grid > a').forEach((item) => {
        item.addEventListener('pointermove', (event) => {
            const rect = item.getBoundingClientRect();
            item.style.setProperty('--pointer-x', `${event.clientX - rect.left}px`);
            item.style.setProperty('--pointer-y', `${event.clientY - rect.top}px`);
        });
    });

    document.querySelectorAll('.tilt-card').forEach((card) => {
        card.addEventListener('pointermove', (event) => {
            const rect = card.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - .5;
            const y = (event.clientY - rect.top) / rect.height - .5;
            card.style.transform = `perspective(1000px) rotateX(${y * -3}deg) rotateY(${x * 3}deg) translateY(-4px)`;
        });
        card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
}

if (!prefersReducedMotion) {
    document.querySelectorAll('.primary-action, .secondary-action, .header-actions a, .focus-button').forEach((item) => {
        item.addEventListener('pointerdown', (event) => {
            const rect = item.getBoundingClientRect();
            const ripple = document.createElement('span');
            ripple.className = 'motion-ripple';
            ripple.style.left = `${event.clientX - rect.left}px`;
            ripple.style.top = `${event.clientY - rect.top}px`;
            item.appendChild(ripple);
            ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
        });
    });
}

document.addEventListener('visibilitychange', () => {
    document.documentElement.classList.toggle('motion-paused', document.hidden);
});

const sections = [...document.querySelectorAll('main section[id]')];
const navAnchors = [...document.querySelectorAll('.nav a[href^="#"]')];
if (sections.length && navAnchors.length && 'IntersectionObserver' in window) {
    const visibleSections = new Map();
    const updateActiveLink = () => {
        const visible = sections
            .map((section) => visibleSections.get(section))
            .filter((entry) => entry?.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        navAnchors.forEach((anchor) => {
            const active = anchor.getAttribute('href') === `#${visible.target.id}`;
            anchor.classList.toggle('active', active);
            if (active) anchor.setAttribute('aria-current', 'location');
            else anchor.removeAttribute('aria-current');
        });
    };
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => visibleSections.set(entry.target, entry));
        updateActiveLink();
    }, { rootMargin: '-28% 0px -56% 0px', threshold: [0, .15, .5] });
    sections.forEach((section) => sectionObserver.observe(section));
}
