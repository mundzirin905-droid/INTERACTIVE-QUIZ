// Dynamic visual enhancement for the quiz app

(function() {
    const dynamicCss = `
        :root {
            --quiz-accent: #0ea5e9;
            --quiz-accent-soft: rgba(14, 165, 233, 0.1);
            --quiz-border: rgba(255, 255, 255, 0.6);
            --quiz-card: rgba(255, 255, 255, 0.9);
            --quiz-shadow: 0 24px 60px rgba(15, 23, 42, 0.12);
        }

        .subject-card {
            border: 1px solid rgba(255, 255, 255, 0.4);
            background: rgba(255, 255, 255, 0.16);
            backdrop-filter: blur(14px);
            box-shadow: var(--quiz-shadow);
        }

        .subject-card:hover {
            transform: translateY(-10px) scale(1.02);
            border-color: rgba(255, 255, 255, 0.85);
            background: rgba(255, 255, 255, 0.28);
        }

        .option-button {
            border: 2px solid rgba(148, 163, 184, 0.35);
            background: rgba(255, 255, 255, 0.9);
            box-shadow: 0 10px 24px rgba(15, 23, 42, 0.08);
        }

        .option-button:hover {
            transform: translateY(-2px);
            border-color: rgba(14, 165, 233, 0.75);
            background: rgba(14, 165, 233, 0.08);
        }

        .option-button.selected {
            border-color: var(--quiz-accent);
            background: rgba(14, 165, 233, 0.12);
        }

        .option-button.correct {
            border-color: #16a34a !important;
            background: rgba(16, 163, 127, 0.14) !important;
        }

        .option-button.incorrect {
            border-color: #ef4444 !important;
            background: rgba(239, 68, 68, 0.12) !important;
        }

        .btn-glow {
            transition: box-shadow 0.3s ease, transform 0.25s ease;
        }

        .btn-glow:hover {
            box-shadow: 0 0 28px rgba(59, 130, 246, 0.25);
            transform: translateY(-2px);
        }

        .decorative-panel {
            border: 1px solid rgba(255, 255, 255, 0.55);
            background: rgba(255, 255, 255, 0.16);
            backdrop-filter: blur(16px);
            box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.35), var(--quiz-shadow);
        }

        .theme-accent {
            color: var(--quiz-accent) !important;
        }

        .floating-element {
            position: absolute;
            font-size: 1.8rem;
            opacity: 0.18;
            filter: drop-shadow(0 4px 12px rgba(15, 23, 42, 0.15));
            pointer-events: none;
            animation: floatMotion 8s ease-in-out infinite;
            z-index: 1;
        }

        .floating-element.small {
            font-size: 1.4rem;
            opacity: 0.12;
        }

        .floating-element.large {
            font-size: 3rem;
            opacity: 0.22;
        }

        @keyframes floatMotion {
            0%, 100% { transform: translateY(0) translateX(0); }
            25% { transform: translateY(-18px) translateX(12px); }
            50% { transform: translateY(-8px) translateX(-12px); }
            75% { transform: translateY(-22px) translateX(8px); }
        }

        .shiny-label {
            position: relative;
            overflow: hidden;
        }

        .shiny-label::after {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(120deg, rgba(255,255,255,0), rgba(255,255,255,0.45), rgba(255,255,255,0));
            transform: skewX(-20deg);
            animation: shine 2.5s ease-in-out infinite;
        }

        @keyframes shine {
            0% { left: -100%; }
            100% { left: 200%; }
        }

        .background-glow {
            position: absolute;
            width: 22rem;
            height: 22rem;
            border-radius: 50%;
            filter: blur(70px);
            opacity: 0.45;
            pointer-events: none;
            z-index: 0;
        }

        .glow-blue { background: radial-gradient(circle, rgba(59,130,246,0.45), transparent 55%); }
        .glow-green { background: radial-gradient(circle, rgba(16,185,129,0.35), transparent 55%); }
        .glow-pink { background: radial-gradient(circle, rgba(236,72,153,0.35), transparent 55%); }

        .page-transition-active {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;

    const styleTag = document.createElement('style');
    styleTag.id = 'quiz-dynamic-styles';
    styleTag.textContent = dynamicCss;
    document.head.appendChild(styleTag);

    function createFloatingDecoration(icon, top, left, sizeClass, animationDelay) {
        const span = document.createElement('span');
        span.className = `floating-element ${sizeClass}`;
        span.textContent = icon;
        span.style.top = top;
        span.style.left = left;
        span.style.animationDelay = animationDelay;
        document.body.appendChild(span);
    }

    function createBackgroundGlow(colorClass, top, left) {
        const glow = document.createElement('div');
        glow.className = `background-glow ${colorClass}`;
        glow.style.top = top;
        glow.style.left = left;
        document.body.appendChild(glow);
    }

    function createBackgroundDecorations() {
        createBackgroundGlow('glow-blue', '10%', '5%');
        createBackgroundGlow('glow-green', '65%', '75%');
        createBackgroundGlow('glow-pink', '40%', '15%');

        createFloatingDecoration('🧪', '16%', '82%', 'large', '0s');
        createFloatingDecoration('✏️', '8%', '10%', 'small', '1.3s');
        createFloatingDecoration('🔬', '20%', '50%', 'small', '0.8s');
        createFloatingDecoration('🌿', '72%', '18%', 'large', '1.8s');
        createFloatingDecoration('📚', '60%', '88%', 'small', '2.4s');
        createFloatingDecoration('🌟', '36%', '22%', 'small', '1.1s');
        createFloatingDecoration('🧠', '78%', '50%', 'small', '2.0s');
    }

    function applySubjectThemeFromTitle() {
        const subjectTitle = document.getElementById('subjectTitle');
        if (!subjectTitle) return;

        const mapping = {
            'Matematika': '#8b5cf6',
            'IPAS (Ilmu Pengetahuan Alam dan Sosial)': '#22c55e',
            'Bahasa Indonesia': '#f97316',
            'Pendidikan Pancasila': '#3b82f6'
        };

        const accent = mapping[subjectTitle.textContent.trim()] || '#0ea5e9';
        document.documentElement.style.setProperty('--quiz-accent', accent);
        document.documentElement.style.setProperty('--quiz-accent-soft', `${accent}33`);

        const borderColor = accent.replace('#', '');
        const glow = document.querySelectorAll('.background-glow');
        glow.forEach((el, index) => {
            if (index === 0) el.style.background = `radial-gradient(circle, ${accent}55, transparent 60%)`;
        });
    }

    function observeSubjectTitleChanges() {
        const subjectTitle = document.getElementById('subjectTitle');
        if (!subjectTitle) return;

        const observer = new MutationObserver(applySubjectThemeFromTitle);
        observer.observe(subjectTitle, { characterData: true, childList: true, subtree: true });
        applySubjectThemeFromTitle();
    }

    function addInteractiveButtonEffects() {
        const buttons = document.querySelectorAll('button, .option-button');
        buttons.forEach(button => {
            button.classList.add('btn-glow');
        });
    }

    function addPageTransitionClasses() {
        const pages = document.querySelectorAll('.page');
        pages.forEach(page => {
            page.classList.add('page-transition-active');
        });
    }

    function initialize() {
        createBackgroundDecorations();
        observeSubjectTitleChanges();
        addInteractiveButtonEffects();
        addPageTransitionClasses();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initialize);
    } else {
        initialize();
    }
})();