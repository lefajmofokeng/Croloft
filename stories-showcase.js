// File: stories-showcase.js

class CronosStoriesShowcase extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this._activeIndex = 0;
    }

    get SECTION_HEADER() {
        return {
            mutedTitle: 'How industry leaders',
            boldTitle: 'are building with Supabase',
            ctaLabel: 'More customer stories',
            ctaHref: '#customer-stories'
        };
    }

    get STORIES() {
        return [
            {
                id: 'lovable',
                name: 'Lovable',
                subtitle: 'Powering millions of AI-generated apps with a complete Supabase backend.',
                quote: 'Lovable is about unlocking creativity for anyone.\nOnly 1% of the population knows how to code.\nLovable has unlocked that ability for the other 99%.',
                author: 'Bryan Byrne, Product Manager, Lovable',
                avatar: 'data:image/svg+xml;utf8,' + encodeURIComponent(`
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
                        <defs>
                            <linearGradient id="av1" x1="0" y1="0" x2="1" y2="1">
                                <stop offset="0%" stop-color="#334155"/>
                                <stop offset="100%" stop-color="#0f172a"/>
                            </linearGradient>
                        </defs>
                        <rect width="64" height="64" fill="url(#av1)"/>
                        <circle cx="32" cy="24" r="11" fill="#cbd5e1"/>
                        <path d="M12 58c2-11 10-16 20-16s18 5 20 16" fill="#94a3b8"/>
                    </svg>
                `),
                href: '#story-lovable',
                background: 'linear-gradient(180deg, #ff2192 0%, #ff4742 52%, #ff9b0a 100%)',
                logoSvg: `
                    <svg width="34" height="34" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6 12.2C6 8.77583 8.77583 6 12.2 6C15.6242 6 18.4 8.77583 18.4 12.2V17.6H23.8C27.2242 17.6 30 20.3758 30 23.8C30 27.2242 27.2242 30 23.8 30H12.2C8.77583 30 6 27.2242 6 23.8V12.2Z" fill="#FFFFFF"/>
                    </svg>
                `
            },
            {
                id: 'exp-realty',
                name: 'eXp Realty',
                subtitle: 'Scaling real-time agent collaboration and transaction workflows globally.',
                quote: 'With a unified Postgres and realtime foundation, our engineering teams ship agent tools in days instead of quarters.',
                author: 'Engineering Leadership, eXp Realty',
                avatar: 'data:image/svg+xml;utf8,' + encodeURIComponent(`
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
                        <rect width="64" height="64" fill="#1e293b"/>
                        <circle cx="32" cy="24" r="11" fill="#e2e8f0"/>
                        <path d="M12 58c2-11 10-16 20-16s18 5 20 16" fill="#94a3b8"/>
                    </svg>
                `),
                href: '#story-exp',
                background: 'linear-gradient(180deg, #070917 0%, #0b1026 100%)',
                logoSvg: `
                    <svg width="46" height="28" viewBox="0 0 72 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <text x="36" y="23" text-anchor="middle" fill="#FFFFFF" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="25" letter-spacing="-1.2">exp</text>
                        <circle cx="63" cy="11" r="2.2" fill="#38bdf8"/>
                        <text x="36" y="34" text-anchor="middle" fill="#CBD5E1" font-family="system-ui, -apple-system, sans-serif" font-weight="700" font-size="7.5" letter-spacing="2.2">REALTY</text>
                    </svg>
                `
            },
            {
                id: 'phoenix',
                name: 'Phoenix Labs',
                subtitle: 'Powering low-latency player telemetry, matchmaking, and live events.',
                quote: 'Zero-downtime scaling during peak launches gave our live-ops team complete confidence from day one.',
                author: 'Principal Platform Architect, Phoenix',
                avatar: 'data:image/svg+xml;utf8,' + encodeURIComponent(`
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
                        <rect width="64" height="64" fill="#0f2933"/>
                        <circle cx="32" cy="24" r="11" fill="#cbd5e1"/>
                        <path d="M12 58c2-11 10-16 20-16s18 5 20 16" fill="#64748b"/>
                    </svg>
                `),
                href: '#story-phoenix',
                background: 'linear-gradient(180deg, #021c27 0%, #042530 100%)',
                logoSvg: `
                    <svg width="36" height="36" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20 7L17.5 14L9 9.5L13.5 18L7 19L14.5 22.5L11 28L18 25.5L20 34L22 25.5L29 28L25.5 22.5L33 19L26.5 18L31 9.5L22.5 14L20 7Z" fill="#FFFFFF"/>
                    </svg>
                `
            },
            {
                id: 'block-build',
                name: 'Blockbuild',
                subtitle: 'Automating multi-tenant infrastructure and developer sandboxes at scale.',
                quote: 'Row-level security and instant branching eliminated months of custom multi-tenant boilerplate.',
                author: 'Head of Infrastructure, Blockbuild',
                avatar: 'data:image/svg+xml;utf8,' + encodeURIComponent(`
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
                        <rect width="64" height="64" fill="#18181b"/>
                        <circle cx="32" cy="24" r="11" fill="#e4e4e7"/>
                        <path d="M12 58c2-11 10-16 20-16s18 5 20 16" fill="#71717a"/>
                    </svg>
                `),
                href: '#story-blockbuild',
                background: 'linear-gradient(180deg, #000000 0%, #09090b 100%)',
                logoSvg: `
                    <svg width="32" height="32" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9 7H24L28 11V16.5L25.5 18L28 19.5V25L24 29H9V7ZM15.5 12.5V15.5H21.5V12.5H15.5ZM15.5 20.5V23.5H21.5V20.5H15.5Z" fill="#FFFFFF"/>
                    </svg>
                `
            },
            {
                id: 'raycast',
                name: 'Raycast',
                subtitle: 'Syncing extensions, cloud preferences, and team workflows across devices.',
                quote: 'Fast, reliable sync and authentication let us focus on crafting a keyboard-first experience users love.',
                author: 'Core Engineering Team, Raycast',
                avatar: 'data:image/svg+xml;utf8,' + encodeURIComponent(`
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
                        <rect width="64" height="64" fill="#1e3a8a"/>
                        <circle cx="32" cy="24" r="11" fill="#dbeafe"/>
                        <path d="M12 58c2-11 10-16 20-16s18 5 20 16" fill="#93c5fd"/>
                    </svg>
                `),
                href: '#story-raycast',
                background: 'linear-gradient(180deg, #3861fb 0%, #1d36c7 100%)',
                logoSvg: `
                    <svg width="32" height="32" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7 18.5L28 8L21.5 29L17.8 21.5L24.5 12.5L15.5 19.2L7 18.5Z" fill="#FFFFFF"/>
                    </svg>
                `
            }
        ];
    }

    connectedCallback() {
        this.render();
        this._bindEvents();
    }

    _formatQuote(text) {
        return text
            .split('\n')
            .map(line => `<span class="cronos-cs-quote-line">${line}</span>`)
            .join('');
    }

    render() {
        const header = this.SECTION_HEADER;
        const cardsHtml = this.STORIES.map((story, idx) => {
            const isExpanded = idx === this._activeIndex;
            return `
                <div
                    class="cronos-cs-card ${isExpanded ? 'is-expanded' : ''}"
                    data-cronos-cs-index="${idx}"
                    role="button"
                    tabindex="0"
                    aria-expanded="${isExpanded ? 'true' : 'false'}"
                    aria-label="${story.name} customer story"
                    style="background: ${story.background};"
                >
                    <div class="cronos-cs-card-inner">
                        <div class="cronos-cs-card-top">
                            <div class="cronos-cs-brand-logo">${story.logoSvg}</div>
                            <span class="cronos-cs-mobile-pill-name">${story.name}</span>
                            <span class="cronos-cs-mobile-chevron" aria-hidden="true">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                                    <polyline points="6 9 12 15 18 9"></polyline>
                                </svg>
                            </span>
                        </div>

                        <div class="cronos-cs-collapse-wrap">
                            <div class="cronos-cs-collapse-inner">
                                <div class="cronos-cs-expanded-content">
                                    <div class="cronos-cs-meta">
                                        <div class="cronos-cs-brand-title">${story.name}</div>
                                        <p class="cronos-cs-brand-subtitle">${story.subtitle}</p>
                                    </div>

                                    <div class="cronos-cs-bottom">
                                        <blockquote class="cronos-cs-quote">
                                            ${this._formatQuote(story.quote)}
                                        </blockquote>

                                        <div class="cronos-cs-author-row">
                                            <img class="cronos-cs-avatar" src="${story.avatar}" alt="${story.author}">
                                            <span class="cronos-cs-author-text">${story.author}</span>
                                        </div>

                                        <a class="cronos-cs-story-link" href="${story.href}">
                                            Read the story <span class="cronos-cs-arrow" aria-hidden="true">→</span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        this.shadowRoot.innerHTML = `
        <style>
            @font-face { font-family:'Circular Std'; src:url('fonts/CircularStd-Book.woff2') format('woff2'),url('fonts/CircularStd-Book.woff') format('woff'); font-weight:400; font-style:normal; font-display:swap; }
            @font-face { font-family:'Circular Std'; src:url('fonts/CircularStd-Medium.woff2') format('woff2'),url('fonts/CircularStd-Medium.woff') format('woff'); font-weight:500; font-style:normal; font-display:swap; }
            @font-face { font-family:'Circular Std'; src:url('fonts/CircularStd-Bold.woff2') format('woff2'),url('fonts/CircularStd-Bold.woff') format('woff'); font-weight:600; font-style:normal; font-display:swap; }

            :host {
                display: block;
                width: 100%;
                background-color: #ffffff;
                color: #0b0d12;
                font-family: 'Circular Std', 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
                -webkit-font-smoothing: antialiased;
            }

            .cronos-cs-root,
            .cronos-cs-root * {
                box-sizing: border-box;
            }

            * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
            }

            .cronos-cs-root {
                width: 100%;
               
                background-color: #ffffff;
            }

            .cronos-cs-container {
                max-width: 1200px;
                margin: 0 auto;
                width: 100%;
            }

            /* Top Heading Row */
            .cronos-cs-header-row {
                display: flex;
                align-items: flex-end;
                justify-content: space-between;
                gap: 24px;
                margin-bottom: 42px;
            }

            .cronos-cs-heading {
                margin: 0;
                font-size: clamp(1.85rem, 3.1vw, 2.5rem);
                line-height: 1.15;
                letter-spacing: -0.03em;
                font-weight: 500;
            }

            .cronos-cs-heading-muted {
                display: block;
                color: #7c828d;
                font-weight: 400;
            }

            .cronos-cs-heading-strong {
                display: block;
                color: #090b10;
                font-weight: 500;
            }

            .cronos-cs-more-link {
                color: #17191e;
                font-size: 0.94rem;
                font-weight: 400;
                text-decoration: underline;
                text-underline-offset: 4px;
                text-decoration-thickness: 1px;
                white-space: nowrap;
                padding-bottom: 4px;
                transition: opacity 0.2s ease;
            }

            .cronos-cs-more-link:hover {
                opacity: 0.65;
            }

            /* Accordion Track (Desktop) */
            .cronos-cs-track {
                display: flex;
                flex-direction: row;
                align-items: stretch;
                gap: 10px;
                width: 100%;
                height: 490px;
            }

            .cronos-cs-card {
                position: relative;
                flex: 0 0 84px;
                min-width: 84px;
                border-radius: 12px;
                overflow: hidden;
                cursor: pointer;
                color: #ffffff;
                user-select: none;
                transition:
                    flex-basis 0.6s cubic-bezier(0.25, 0.85, 0.25, 1),
                    min-width 0.6s cubic-bezier(0.25, 0.85, 0.25, 1),
                    filter 0.25s ease;
                outline: none;
                will-change: flex-basis, min-width;
            }

            .cronos-cs-card:focus-visible {
                box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.45);
            }

            .cronos-cs-card:not(.is-expanded):hover {
                filter: brightness(1.06);
            }

            .cronos-cs-card.is-expanded {
                flex: 1 1 0%;
                min-width: 320px;
                cursor: default;
            }

            .cronos-cs-card-inner {
                position: relative;
                width: 100%;
                height: 100%;
                padding: 34px 36px 32px 36px;
                display: flex;
                flex-direction: column;
                justify-content: space-between;
                transition: padding 0.45s cubic-bezier(0.25, 0.85, 0.25, 1);
            }

            .cronos-cs-card:not(.is-expanded) .cronos-cs-card-inner {
                padding: 34px 0;
                align-items: center;
            }

            .cronos-cs-card-top {
                display: flex;
                align-items: center;
                justify-content: flex-start;
                width: 100%;
            }

            .cronos-cs-card:not(.is-expanded) .cronos-cs-card-top {
                justify-content: center;
            }

            .cronos-cs-brand-logo {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                height: 36px;
                flex-shrink: 0;
            }

            .cronos-cs-mobile-pill-name,
            .cronos-cs-mobile-chevron {
                display: none;
            }

            .cronos-cs-collapse-wrap {
                display: flex;
                flex: 1;
                width: 100%;
                min-height: 0;
            }

            .cronos-cs-collapse-inner {
                display: flex;
                width: 100%;
                height: 100%;
            }

            /* Fixed-width inner lock prevents line-wrap jitter during flex transition */
            .cronos-cs-expanded-content {
                display: flex;
                flex-direction: column;
                justify-content: space-between;
                flex: 1;
                width: 640px;
                max-width: 100%;
                margin-top: 28px;
                opacity: 0;
                visibility: hidden;
                pointer-events: none;
                transform: translateY(10px);
                transition:
                    opacity 0.32s ease 0.18s,
                    transform 0.42s cubic-bezier(0.25, 0.85, 0.25, 1) 0.18s,
                    visibility 0s linear 0.18s;
            }

            .cronos-cs-card.is-expanded .cronos-cs-expanded-content {
                opacity: 1;
                visibility: visible;
                pointer-events: auto;
                transform: translateY(0);
            }

            .cronos-cs-card:not(.is-expanded) .cronos-cs-expanded-content {
                transition:
                    opacity 0.14s ease,
                    transform 0.14s ease,
                    visibility 0s linear 0.14s;
            }

            .cronos-cs-brand-title {
                font-size: 1.02rem;
                font-weight: 600;
                letter-spacing: -0.01em;
                color: #ffffff;
                margin-bottom: 6px;
            }

            .cronos-cs-brand-subtitle {
                margin: 0;
                font-size: 0.92rem;
                font-weight: 400;
                line-height: 1.45;
                color: rgba(255, 255, 255, 0.88);
                max-width: 480px;
            }

            .cronos-cs-bottom {
                margin-top: auto;
            }

            .cronos-cs-quote {
                margin: 0 0 22px 0;
                padding: 0;
                font-size: clamp(1.22rem, 1.8vw, 1.5rem);
                font-weight: 500;
                line-height: 1.32;
                letter-spacing: -0.02em;
                color: #ffffff;
            }

            .cronos-cs-quote-line {
                display: block;
            }

            .cronos-cs-author-row {
                display: flex;
                align-items: center;
                gap: 12px;
                margin-bottom: 24px;
            }

            .cronos-cs-avatar {
                width: 30px;
                height: 30px;
                border-radius: 50%;
                object-fit: cover;
                flex-shrink: 0;
                background-color: rgba(255, 255, 255, 0.15);
            }

            .cronos-cs-author-text {
                font-size: 0.84rem;
                font-weight: 400;
                color: rgba(255, 255, 255, 0.88);
            }

            .cronos-cs-story-link {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                color: #ffffff;
                font-size: 0.88rem;
                font-weight: 500;
                text-decoration: underline;
                text-underline-offset: 4px;
                text-decoration-thickness: 1px;
                transition: opacity 0.2s ease;
            }

            .cronos-cs-story-link:hover {
                opacity: 0.82;
            }

            .cronos-cs-arrow {
                display: inline-block;
                transition: transform 0.2s ease;
            }

            .cronos-cs-story-link:hover .cronos-cs-arrow {
                transform: translateX(3px);
            }

            /* Tablet & Mobile Responsive */
            @media (max-width: 960px) {
                .cronos-cs-root {
                    padding: 40px 16px 52px 16px;
                }

                .cronos-cs-header-row {
                    flex-direction: column;
                    align-items: flex-start;
                    gap: 14px;
                    margin-bottom: 28px;
                }

                .cronos-cs-track {
                    flex-direction: column;
                    height: auto;
                    gap: 10px;
                }

                .cronos-cs-card {
                    flex: none;
                    width: 100%;
                    min-width: 0;
                    border-radius: 12px;
                    transition: filter 0.2s ease;
                }

                .cronos-cs-card.is-expanded {
                    min-width: 0;
                }

                .cronos-cs-card-inner,
                .cronos-cs-card:not(.is-expanded) .cronos-cs-card-inner {
                    padding: 18px 20px;
                    align-items: stretch;
                    height: auto;
                    transition: padding 0.35s cubic-bezier(0.25, 0.85, 0.25, 1);
                }

                .cronos-cs-card.is-expanded .cronos-cs-card-inner {
                    padding: 22px 22px 26px 22px;
                }

                .cronos-cs-card-top,
                .cronos-cs-card:not(.is-expanded) .cronos-cs-card-top {
                    justify-content: space-between;
                    gap: 12px;
                }

                .cronos-cs-mobile-pill-name {
                    display: inline-block;
                    margin-right: auto;
                    margin-left: 12px;
                    font-size: 0.98rem;
                    font-weight: 500;
                    color: #ffffff;
                }

                .cronos-cs-card.is-expanded .cronos-cs-mobile-pill-name {
                    display: none;
                }

                .cronos-cs-mobile-chevron {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    width: 28px;
                    height: 28px;
                    border-radius: 50%;
                    background-color: rgba(255, 255, 255, 0.12);
                    color: #ffffff;
                    flex-shrink: 0;
                    transition: transform 0.35s cubic-bezier(0.25, 0.85, 0.25, 1);
                }

                .cronos-cs-card.is-expanded .cronos-cs-mobile-chevron {
                    transform: rotate(180deg);
                }

                .cronos-cs-collapse-wrap {
                    display: grid;
                    flex: none;
                    grid-template-rows: 0fr;
                    transition: grid-template-rows 0.42s cubic-bezier(0.25, 0.85, 0.25, 1);
                }

                .cronos-cs-card.is-expanded .cronos-cs-collapse-wrap {
                    grid-template-rows: 1fr;
                }

                .cronos-cs-collapse-inner {
                    overflow: hidden;
                    height: auto;
                }

                .cronos-cs-expanded-content {
                    width: 100%;
                    margin-top: 18px;
                    opacity: 0;
                    visibility: visible;
                    transform: translateY(6px);
                    transition:
                        opacity 0.25s ease 0.08s,
                        transform 0.35s cubic-bezier(0.25, 0.85, 0.25, 1) 0.08s;
                }

                .cronos-cs-card.is-expanded .cronos-cs-expanded-content {
                    opacity: 1;
                    pointer-events: auto;
                    transform: translateY(0);
                }

                .cronos-cs-quote {
                    margin-top: 28px;
                    font-size: 1.18rem;
                    line-height: 1.36;
                }

                .cronos-cs-quote-line {
                    display: inline;
                }

                .cronos-cs-quote-line::after {
                    content: ' ';
                }
            }
        </style>

        <cronos-cs-section class="cronos-cs-root">
            <cronos-cs-shell class="cronos-cs-container">
                <cronos-cs-topbar class="cronos-cs-header-row">
                    <h2 class="cronos-cs-heading">
                        <span class="cronos-cs-heading-muted">${header.mutedTitle}</span>
                        <span class="cronos-cs-heading-strong">${header.boldTitle}</span>
                    </h2>
                    <a class="cronos-cs-more-link" href="${header.ctaHref}">${header.ctaLabel}</a>
                </cronos-cs-topbar>

                <cronos-cs-accordion class="cronos-cs-track">
                    ${cardsHtml}
                </cronos-cs-accordion>
            </cronos-cs-shell>
        </cronos-cs-section>
        `;
    }

    _setActiveCard(index) {
        if (index === this._activeIndex) return;
        this._activeIndex = index;

        const cards = this.shadowRoot.querySelectorAll('.cronos-cs-card');
        cards.forEach((card, idx) => {
            const active = idx === index;
            card.classList.toggle('is-expanded', active);
            card.setAttribute('aria-expanded', active ? 'true' : 'false');
        });
    }

    _bindEvents() {
        const cards = this.shadowRoot.querySelectorAll('.cronos-cs-card');
        cards.forEach((card) => {
            const index = Number(card.getAttribute('data-cronos-cs-index'));

            card.addEventListener('click', (e) => {
                if (e.target.closest('a')) return;
                this._setActiveCard(index);
            });

            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    if (e.target.closest('a')) return;
                    e.preventDefault();
                    this._setActiveCard(index);
                }
            });
        });
    }
}

if (!customElements.get('cronos-stories-showcase')) {
    customElements.define('cronos-stories-showcase', CronosStoriesShowcase);
}