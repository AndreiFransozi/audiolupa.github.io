/**
 * Áudio Lupa — script.js
 * ─────────────────────────────────────────────
 * Módulos:
 *   1. Acessibilidade (contraste, fonte, anúncios)
 *   2. Scroll reveal (animações ao rolar)
 *   3. Smooth scroll (rolagem suave nos links âncora)
 */

/* ─── 1. ACESSIBILIDADE ──────────────────────────────────── */

let fonteAtual = 100; // percentual atual da fonte (mín: 90, máx: 150)

/**
 * Anuncia uma mensagem para leitores de tela via aria-live.
 * @param {string} msg - Mensagem a ser anunciada.
 */
function anunciar(msg) {
    const el = document.getElementById('aria-live');
    if (!el) return;
    el.textContent = '';
    // Pequeno delay para garantir que o leitor de tela capture a mudança
    setTimeout(() => { el.textContent = msg; }, 50);
}

/**
 * Alterna o modo de alto contraste e salva a preferência no localStorage.
 */
function toggleContraste() {
    const body = document.body;
    const btn  = document.getElementById('btn-contraste');
    const ativo = body.classList.toggle('alto-contraste');

    btn.setAttribute('aria-pressed', ativo ? 'true' : 'false');
    localStorage.setItem('al-contraste', ativo ? '1' : '0');
    anunciar(`Alto contraste ${ativo ? 'ativado' : 'desativado'}.`);
}

/**
 * Aumenta ou diminui o tamanho da fonte do documento.
 * @param {number} delta - Valor positivo (aumentar) ou negativo (diminuir).
 */
function ajustarFonte(delta) {
    fonteAtual = Math.min(Math.max(fonteAtual + delta, 90), 150);
    document.documentElement.style.fontSize = fonteAtual + '%';
    anunciar(`Tamanho do texto: ${fonteAtual}%.`);
}

// Restaurar preferência de contraste salva na sessão anterior
(function restaurarPreferencias() {
    if (localStorage.getItem('al-contraste') === '1') {
        document.body.classList.add('alto-contraste');
        const btn = document.getElementById('btn-contraste');
        if (btn) btn.setAttribute('aria-pressed', 'true');
    }
})();


/* ─── 2. SCROLL REVEAL ────────────────────────────────────── */

/**
 * Observa os elementos com classe .reveal e os torna visíveis
 * conforme entram na viewport. Respeita prefers-reduced-motion.
 */
(function initScrollReveal() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
        // Se o usuário prefere menos movimento, revela tudo de imediato
        document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                // Escalonamento sutil entre elementos do mesmo grupo
                setTimeout(() => entry.target.classList.add('visible'), i * 80);
                observer.unobserve(entry.target); // revela uma única vez
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();


/* ─── 3. MENU MOBILE ─────────────────────────────────────── */

(function initMobileMenu() {
    const button = document.querySelector('.menu-toggle');
    const nav = document.getElementById('menu-principal');
    if (!button || !nav) return;

    function fecharMenu() {
        button.setAttribute('aria-expanded', 'false');
        button.setAttribute('aria-label', 'Abrir menu');
        nav.classList.remove('menu-open');
    }

    button.addEventListener('click', () => {
        const aberto = button.getAttribute('aria-expanded') === 'true';
        button.setAttribute('aria-expanded', aberto ? 'false' : 'true');
        button.setAttribute('aria-label', aberto ? 'Abrir menu' : 'Fechar menu');
        nav.classList.toggle('menu-open', !aberto);
    });

    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', fecharMenu));
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            fecharMenu();
            button.focus();
        }
    });
    window.addEventListener('resize', () => {
        if (window.innerWidth > 860) fecharMenu();
    });
})();


/* ─── 4. SMOOTH SCROLL ────────────────────────────────────── */

/**
 * Rolagem suave para links âncora internos (#section).
 * Move o foco para o elemento alvo para acessibilidade.
 */
(function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.focus({ preventScroll: true });
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
})();