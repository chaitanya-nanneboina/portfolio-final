document.addEventListener('DOMContentLoaded', () => {
    // --- Mobile Menu Toggle ---
    const menuToggle = document.getElementById('menuToggle');
    const mobileNav = document.getElementById('mobileNav');
    const mobileNavLinks = mobileNav.querySelectorAll('.nav-link');

    if (menuToggle && mobileNav) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('open');
            mobileNav.classList.toggle('open');
        });

        // Close mobile menu when a link is clicked
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('open');
                mobileNav.classList.remove('open');
            });
        });
    }


    // --- SPA Navigation Logic ---
    const allNavLinks = document.querySelectorAll('.nav-link, .btn-see-all, .footer-link, .project-card');
    const viewSections = document.querySelectorAll('.view-section');
    const knownSections = ['home', 'projects', 'about', 'motherly-detail', 'lead101-detail', 'axle-detail'];

    // Helper: update sidebar elements based on active section
    function updateSidebar(targetSection) {
        const mainTagline = document.getElementById('main-tagline');
        const projectsTagline = document.getElementById('projects-tagline');
        const sidebarAvatar = document.getElementById('sidebar-avatar');
        const sidebarInfo = document.getElementById('sidebar-info');
        const sidebarStats = document.getElementById('sidebar-stats');

        if (targetSection === 'projects') {
            if (mainTagline) mainTagline.style.display = 'none';
            if (projectsTagline) projectsTagline.style.display = 'block';
            if (sidebarAvatar) sidebarAvatar.style.display = 'none';
            if (sidebarInfo) sidebarInfo.style.display = 'none';
            if (sidebarStats) sidebarStats.style.display = 'grid';
        } else {
            if (mainTagline) mainTagline.style.display = 'block';
            if (projectsTagline) projectsTagline.style.display = 'none';
            if (sidebarAvatar) sidebarAvatar.style.display = 'block';
            if (sidebarInfo) sidebarInfo.style.display = 'block';
            if (sidebarStats) sidebarStats.style.display = 'none';
        }
    }

    // Helper: switch to a view, update hash, and set scroll position
    function activateView(targetSection, scrollY, pushState) {
        // Hide all views
        viewSections.forEach(section => section.classList.remove('active'));

        // Show target view
        const viewToShow = document.getElementById(`${targetSection}-view`);
        if (viewToShow) viewToShow.classList.add('active');

        // Update active state on nav links
        document.querySelectorAll('.nav-link').forEach(navLink => {
            navLink.classList.remove('active');
            if (navLink.getAttribute('data-section') === targetSection) {
                navLink.classList.add('active');
            }
        });

        // Update sidebar
        updateSidebar(targetSection);

        // Manage history state & URL hash
        const hash = `#${targetSection}`;
        if (pushState) {
            history.pushState({ section: targetSection }, '', hash);
        } else {
            history.replaceState({ section: targetSection }, '', hash);
        }

        // Restore or reset scroll position
        if (scrollY != null && scrollY > 0) {
            // Use requestAnimationFrame to ensure the view is painted before scrolling
            requestAnimationFrame(() => window.scrollTo({ top: scrollY, behavior: 'instant' }));
        } else {
            window.scrollTo({ top: 0, behavior: 'instant' });
        }
    }

    // Save scroll position & active section before the page unloads
    window.addEventListener('beforeunload', () => {
        const activeView = document.querySelector('.view-section.active');
        if (activeView) {
            const section = activeView.id.replace('-view', '');
            sessionStorage.setItem('portfolio_section', section);
            sessionStorage.setItem('portfolio_scrollY', String(window.scrollY));
        }
    });

    // Restore section & scroll position on page load
    (function restoreOnLoad() {
        const hashSection = (location.hash || '').replace('#', '').trim();
        const savedSection = sessionStorage.getItem('portfolio_section');
        const savedScrollY = parseInt(sessionStorage.getItem('portfolio_scrollY') || '0', 10);

        // Clear stored values after reading
        sessionStorage.removeItem('portfolio_section');
        sessionStorage.removeItem('portfolio_scrollY');

        let targetSection = 'home';
        let restoreScroll = 0;

        if (hashSection && knownSections.includes(hashSection)) {
            targetSection = hashSection;
            // Restore scroll only when the hash matches what was saved (same-page refresh)
            if (savedSection === hashSection) {
                restoreScroll = savedScrollY;
            }
        } else if (savedSection && knownSections.includes(savedSection)) {
            targetSection = savedSection;
            restoreScroll = savedScrollY;
        }

        activateView(targetSection, restoreScroll, false);
    })();

    // Handle browser Back / Forward buttons
    window.addEventListener('popstate', (e) => {
        const section = (e.state && e.state.section) || 'home';
        activateView(section, null, false);
    });

    // Click navigation
    allNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Ignore external links like Resume
            if (link.classList.contains('external') || link.getAttribute('target') === '_blank') return;

            const targetSection = link.getAttribute('data-section');
            if (targetSection) {
                e.preventDefault();
                activateView(targetSection, null, true);
            }
        });
    });
});


// --- Scroll Reveal ---
document.addEventListener('DOMContentLoaded', () => {

    // Scroll Reveal Animations using Intersection Observer
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Unobserve so animation only triggers once
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    // Observe all elements with .reveal class
    const observeReveals = () => {
        document.querySelectorAll('.reveal').forEach(el => {
            if (!el.classList.contains('visible')) {
                revealObserver.observe(el);
            }
        });
    };
    
    // Initial observation
    observeReveals();
    
    // We need to trigger observation again if SPA view changes
    const viewSections = document.querySelectorAll('.view-section');
    const observerSPA = new MutationObserver(() => {
        observeReveals();
    });
    viewSections.forEach(section => {
        observerSPA.observe(section, { attributes: true, attributeFilter: ['class'] });
    });
});


// --- Contact Form: Validation + Web3Forms Integration ---
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    const submitBtn   = document.getElementById('submitBtn');
    const formMessage = document.getElementById('formMessage');

    const nameInput    = document.getElementById('name');
    const emailInput   = document.getElementById('email');
    const messageInput = document.getElementById('message');

    const nameError    = document.getElementById('nameError');
    const emailError   = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');

    // ── Validators ──────────────────────────────────────────
    const rules = {
        name: {
            validate: v => v.trim().length >= 2,
            message:  'Please enter your name.'
        },
        email: {
            validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
            message:  'Please enter a valid email address.'
        },
        message: {
            validate: v => v.trim().length >= 10,
            message:  'Please enter at least 10 characters.'
        }
    };

    // ── Helpers ──────────────────────────────────────────────
    function setError(input, errorEl, msg) {
        errorEl.textContent = msg;
        errorEl.style.display = 'block';
        input.classList.add('input-error');
    }

    function clearError(input, errorEl) {
        errorEl.textContent = '';
        errorEl.style.display = 'none';
        input.classList.remove('input-error');
    }

    function validateField(input, errorEl, key) {
        const valid = rules[key].validate(input.value);
        if (!valid) {
            setError(input, errorEl, rules[key].message);
        } else {
            clearError(input, errorEl);
        }
        return valid;
    }

    // ── Live clear-on-fix listeners ──────────────────────────
    nameInput.addEventListener('input', () => {
        if (rules.name.validate(nameInput.value)) clearError(nameInput, nameError);
    });
    emailInput.addEventListener('input', () => {
        if (rules.email.validate(emailInput.value)) clearError(emailInput, emailError);
    });
    messageInput.addEventListener('input', () => {
        if (rules.message.validate(messageInput.value)) clearError(messageInput, messageError);
    });

    // ── Show global feedback message ─────────────────────────
    function showMessage(text, type) {
        formMessage.textContent = text;
        formMessage.className = 'form-message form-message--' + type;
        formMessage.style.display = 'block';
        if (type === 'success') {
            setTimeout(() => { formMessage.style.display = 'none'; }, 6000);
        }
    }

    // ── Submit handler ───────────────────────────────────────
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        formMessage.style.display = 'none';

        // Validate all fields
        const nameOk    = validateField(nameInput,    nameError,    'name');
        const emailOk   = validateField(emailInput,   emailError,   'email');
        const messageOk = validateField(messageInput, messageError, 'message');

        // Focus the first invalid field and bail
        if (!nameOk)    { nameInput.focus();    return; }
        if (!emailOk)   { emailInput.focus();   return; }
        if (!messageOk) { messageInput.focus(); return; }

        // Loading state — only disabled while actually sending
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending…';

        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method:  'POST',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body:    JSON.stringify(data)
            });

            const result = await response.json();

            if (response.ok && result.success) {
                // Success: show message, clear form and all errors
                showMessage('Thanks! Your message has been sent successfully.', 'success');
                [nameInput, emailInput, messageInput].forEach(f => {
                    f.value = '';
                    f.classList.remove('input-error');
                });
                [nameError, emailError, messageError].forEach(el => {
                    el.textContent = '';
                    el.style.display = 'none';
                });
            } else {
                showMessage(result.message || 'Something went wrong. Please try again.', 'error');
            }
        } catch {
            showMessage('Network error. Please check your connection and try again.', 'error');
        }

        // Always restore button after request completes
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
    });
});
