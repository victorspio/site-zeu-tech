(function () {
    const STORAGE_KEY = 'zeu_cookie_consent';
    const CONSENT_VERSION = 1;
    const GA_MEASUREMENT_ID = 'G-QX06DPXSXC';
    let gaLoaded = false;

    function getStoredConsent() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return null;
            const parsed = JSON.parse(raw);
            if (parsed && parsed.version === CONSENT_VERSION) {
                return parsed;
            }
        } catch (_) {}
        return null;
    }

    function clearAnalyticsCookies() {
        try {
            const cookies = document.cookie ? document.cookie.split(';') : [];
            const hostname = window.location.hostname;
            const domainParts = hostname ? hostname.split('.') : [];
            const domains = [''];
            if (hostname) {
                domains.push(hostname, '.' + hostname);
                if (domainParts.length >= 2) {
                    const rootDomain = domainParts.slice(-2).join('.');
                    domains.push(rootDomain, '.' + rootDomain);
                }
            }
            cookies.forEach((rawCookie) => {
                const name = rawCookie.split('=')[0].trim();
                if (!name || (!name.startsWith('_ga') && name !== '_gid' && !name.startsWith('_gat'))) return;
                domains.forEach((dom) => {
                    const domainAttr = dom ? `; domain=${dom}` : '';
                    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domainAttr}; SameSite=Lax`;
                });
            });
        } catch (_) {}
    }

    function loadGoogleAnalytics() {
        window['ga-disable-' + GA_MEASUREMENT_ID] = false;

        if (!gaLoaded) {
            gaLoaded = true;
            window.dataLayer = window.dataLayer || [];
            window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
            window.gtag('consent', 'default', {
                analytics_storage: 'granted',
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied'
            });
            window.gtag('js', new Date());
            window.gtag('config', GA_MEASUREMENT_ID, {
                anonymize_ip: true
            });

            const script = document.createElement('script');
            script.async = true;
            script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
            document.head.appendChild(script);
        } else if (typeof window.gtag === 'function') {
            window.gtag('consent', 'update', {
                analytics_storage: 'granted'
            });
        }
    }

    function disableGoogleAnalytics() {
        window['ga-disable-' + GA_MEASUREMENT_ID] = true;
        if (typeof window.gtag === 'function') {
            window.gtag('consent', 'update', {
                analytics_storage: 'denied'
            });
        }
        clearAnalyticsCookies();
    }

    function applyAnalyticsConsent(record) {
        if (record && record.analytics) {
            loadGoogleAnalytics();
        } else {
            disableGoogleAnalytics();
        }
    }

    function saveConsent(prefs) {
        const record = {
            version: CONSENT_VERSION,
            essential: true,
            preferences: Boolean(prefs.preferences),
            analytics: Boolean(prefs.analytics),
            updatedAt: new Date().toISOString()
        };
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
        } catch (_) {}
        applyAnalyticsConsent(record);
        window.dispatchEvent(new CustomEvent('zeu:consent-updated', { detail: record }));
        return record;
    }

    window.ZeuConsent = {
        get: getStoredConsent,
        has: (category) => {
            if (category === 'essential') return true;
            const c = getStoredConsent();
            return Boolean(c && c[category]);
        }
    };

    window.ZeuAnalytics = {
        id: GA_MEASUREMENT_ID,
        track: (eventName, params) => {
            if (!eventName || !window.ZeuConsent.has('analytics')) return;
            if (typeof window.gtag === 'function') {
                window.gtag('event', eventName, params || {});
            }
        }
    };

    // Aplica consentimento previamente salvo (só carrega o GA4 se o usuário já aceitou)
    applyAnalyticsConsent(getStoredConsent());

    // Rastreamento automático de cliques nos botões/links do WhatsApp (somente se analytics estiver autorizado)
    function detectWhatsAppLocation(link) {
        if (link.closest('#mobile-menu')) return 'menu_mobile';
        if (link.closest('header')) return 'header';
        if (link.closest('#inicio')) return 'hero';
        if (link.closest('#valores')) return 'card_valores';
        if (link.closest('#avaliacoes')) return 'avaliacoes';
        if (link.closest('#contato')) return 'contato';
        if (link.closest('footer')) return 'rodape';
        if (link.classList.contains('fixed')) return 'botao_flutuante';
        return 'geral';
    }

    document.addEventListener('click', (event) => {
        const link = event.target && event.target.closest ? event.target.closest('a[href*="wa.me/"]') : null;
        if (!link || link.id === 'sim-whatsapp-btn') return;
        const location = detectWhatsAppLocation(link);
        const linkText = (link.textContent || link.getAttribute('aria-label') || 'WhatsApp').replace(/\s+/g, ' ').trim().slice(0, 80);
        window.ZeuAnalytics.track('whatsapp_click', {
            location,
            link_text: linkText,
            page_path: window.location.pathname
        });
        window.ZeuAnalytics.track('generate_lead', {
            method: 'whatsapp',
            lead_source: location
        });
    });

    function buildUI() {
        const wrapper = document.createElement('div');
        wrapper.innerHTML = `
            <!-- Banner de Cookies -->
            <div id="zeu-cookie-banner" role="dialog" aria-modal="false" aria-labelledby="zeu-cookie-title"
                 class="hidden fixed bottom-4 left-4 right-4 sm:right-24 z-50 max-w-4xl mx-auto">
                <div class="glass-card rounded-2xl p-5 sm:p-6 shadow-neon border-zeu-cyan/40 bg-zeu-navy/95">
                    <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div class="space-y-1.5">
                            <h2 id="zeu-cookie-title" class="text-sm sm:text-base font-bold text-white">Privacidade e Preferências de Cookies</h2>
                            <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
                                Utilizamos apenas armazenamento local essencial para lembrar suas preferências. Não ativamos cookies de estatísticas ou marketing sem o seu consentimento. Saiba mais em nossa
                                <a href="cookies.html" class="text-zeu-cyan underline hover:text-white">Política de Cookies</a> e
                                <a href="privacidade.html" class="text-zeu-cyan underline hover:text-white">Política de Privacidade</a>.
                            </p>
                        </div>
                        <div class="flex flex-wrap items-center gap-2.5 shrink-0">
                            <button id="zeu-cookie-customize" type="button"
                                    class="px-4 py-2.5 rounded-xl glass-card border-white/20 text-xs font-semibold text-slate-200 hover:text-white hover:border-zeu-cyan/50 transition-all">
                                Personalizar
                            </button>
                            <button id="zeu-cookie-reject" type="button"
                                    class="px-4 py-2.5 rounded-xl bg-zeu-dark border border-white/20 text-xs font-bold text-white hover:border-zeu-cyan transition-all">
                                Rejeitar não essenciais
                            </button>
                            <button id="zeu-cookie-accept" type="button"
                                    class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-zeu-cyan to-zeu-blue text-zeu-dark font-extrabold text-xs shadow-neon hover:shadow-neon-strong transition-all">
                                Aceitar todos
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Modal de Personalização -->
            <div id="zeu-cookie-modal" role="dialog" aria-modal="true" aria-labelledby="zeu-modal-title"
                 class="hidden fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
                <div class="glass-card rounded-3xl p-6 sm:p-8 max-w-lg w-full bg-zeu-navy border-zeu-cyan/40 shadow-neon space-y-5">
                    <div class="flex items-start justify-between gap-4">
                        <div>
                            <h2 id="zeu-modal-title" class="text-lg sm:text-xl font-black text-white">Preferências de Cookies</h2>
                            <p class="text-xs text-slate-300 mt-1">Escolha quais categorias você autoriza. Categorias opcionais vêm desmarcadas por padrão.</p>
                        </div>
                        <button id="zeu-modal-close" type="button" aria-label="Fechar janela de preferências de cookies"
                                class="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors">
                            ✕
                        </button>
                    </div>

                    <div class="space-y-3">
                        <div class="p-4 rounded-2xl bg-zeu-dark/80 border border-white/10 flex items-start justify-between gap-4">
                            <div>
                                <p class="text-sm font-bold text-white">Essenciais</p>
                                <p class="text-xs text-slate-300 mt-0.5">Necessários para registrar sua escolha de consentimento e manter a segurança básica.</p>
                            </div>
                            <span class="text-[11px] font-bold text-zeu-cyan uppercase shrink-0 mt-0.5">Sempre ativo</span>
                        </div>

                        <label class="p-4 rounded-2xl bg-zeu-dark/80 border border-white/10 flex items-start justify-between gap-4 cursor-pointer">
                            <div>
                                <span class="block text-sm font-bold text-white">Preferências / Funcionais</span>
                                <span class="block text-xs text-slate-300 mt-0.5">Permite lembrar ajustes opcionais de experiência caso venham a ser utilizados.</span>
                            </div>
                            <input id="zeu-pref-functional" type="checkbox" class="mt-1 w-4 h-4 accent-zeu-cyan shrink-0">
                        </label>

                        <label class="p-4 rounded-2xl bg-zeu-dark/80 border border-white/10 flex items-start justify-between gap-4 cursor-pointer">
                            <div>
                                <span class="block text-sm font-bold text-white">Estatísticas / Analytics</span>
                                <span class="block text-xs text-slate-300 mt-0.5">Google Analytics 4 (GA4) para medir acessos e uso do simulador. Só carrega após a sua autorização.</span>
                            </div>
                            <input id="zeu-pref-analytics" type="checkbox" class="mt-1 w-4 h-4 accent-zeu-cyan shrink-0">
                        </label>
                    </div>

                    <div class="flex flex-wrap justify-end gap-2.5 pt-2">
                        <button id="zeu-modal-reject" type="button"
                                class="px-4 py-2.5 rounded-xl bg-zeu-dark border border-white/20 text-xs font-bold text-white hover:border-zeu-cyan transition-all">
                            Rejeitar não essenciais
                        </button>
                        <button id="zeu-modal-save" type="button"
                                class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-zeu-cyan to-zeu-blue text-zeu-dark font-extrabold text-xs shadow-neon hover:shadow-neon-strong transition-all">
                            Salvar preferências
                        </button>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(wrapper);

        const banner = document.getElementById('zeu-cookie-banner');
        const modal = document.getElementById('zeu-cookie-modal');
        const chkFunctional = document.getElementById('zeu-pref-functional');
        const chkAnalytics = document.getElementById('zeu-pref-analytics');
        let lastFocused = null;

        function openModal() {
            lastFocused = document.activeElement;
            const current = getStoredConsent();
            chkFunctional.checked = Boolean(current && current.preferences);
            chkAnalytics.checked = Boolean(current && current.analytics);
            modal.classList.remove('hidden');
            document.getElementById('zeu-modal-close').focus();
        }

        function closeModal() {
            modal.classList.add('hidden');
            if (lastFocused && typeof lastFocused.focus === 'function') {
                lastFocused.focus();
            }
        }

        function hideAll() {
            banner.classList.add('hidden');
            closeModal();
        }

        document.getElementById('zeu-cookie-accept').addEventListener('click', () => {
            saveConsent({ preferences: true, analytics: true });
            hideAll();
        });

        document.getElementById('zeu-cookie-reject').addEventListener('click', () => {
            saveConsent({ preferences: false, analytics: false });
            hideAll();
        });

        document.getElementById('zeu-cookie-customize').addEventListener('click', openModal);
        document.getElementById('zeu-modal-close').addEventListener('click', closeModal);

        document.getElementById('zeu-modal-reject').addEventListener('click', () => {
            saveConsent({ preferences: false, analytics: false });
            hideAll();
        });

        document.getElementById('zeu-modal-save').addEventListener('click', () => {
            saveConsent({
                preferences: chkFunctional.checked,
                analytics: chkAnalytics.checked
            });
            hideAll();
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
                closeModal();
            }
        });

        window.openCookiePreferences = openModal;

        document.querySelectorAll('[data-open-cookie-prefs]').forEach(btn => {
            btn.addEventListener('click', openModal);
        });

        if (!getStoredConsent()) {
            banner.classList.remove('hidden');
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', buildUI);
    } else {
        buildUI();
    }
})();
