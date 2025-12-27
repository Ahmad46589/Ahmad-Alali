const cursor = document.getElementById('custom-cursor');

if (cursor) {
    window.addEventListener('mousemove', (e) => {
        cursor.style.transform = `translate(${e.clientX - 9}px, ${e.clientY - 9}px)`;
    });
}




//كود الاسم
const text = "Ahmad Al-Ali...";
const speed = 150;
const eraseSpeed = 100;
const delay = 1000;
let i = 0;
let isDeleting = false;
const target = document.getElementById("typed-name");

function typeLoop() {
    if (!isDeleting) {
        target.textContent = text.substring(0, i + 1);
        i++;
        if (i === text.length) {
            isDeleting = true;
            setTimeout(typeLoop, delay);
            return;
        }
    } else {
        target.textContent = text.substring(0, i - 1);
        i--;
        if (i === 0) {
            isDeleting = false;
        }
    }
    setTimeout(typeLoop, isDeleting ? eraseSpeed : speed);
}

if (target) {
    typeLoop();
}
// ##################################################
window.addEventListener('scroll', () => {
    const heroHeight = document.getElementById('heroSection').offsetHeight;
    const scrollTop = window.scrollY;
    const scrollProgress = document.querySelector('.scroll-progress');
    const scrollFill = document.querySelector('.scroll-fill');

    // نقطة بداية الظهور: آخر ربع من الهيرو
    const showPoint = heroHeight * 0.80;

    if (scrollTop < showPoint) {
        scrollFill.style.height = '0%';
        scrollProgress.classList.remove('visible');
        return;
    }

    scrollProgress.classList.add('visible');

    // بعد ما نعدي الهيرو كله نبدأ نملأ الشريط
    const docHeight = document.documentElement.scrollHeight - window.innerHeight - heroHeight;
    const progress = ((scrollTop - heroHeight) / docHeight) * 100;

    scrollFill.style.height = `${Math.min(progress, 100)}%`;
});
// ############################################################

const skillCards = document.querySelectorAll('.skill-card');

if (skillCards.length) {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const revealSkillCard = (card) => {
        card.classList.add('is-visible');
        const fill = card.querySelector('.skill-fill');
        if (fill) {
            const percent = fill.getAttribute('data-percent') || '0%';
            fill.style.width = percent;
        }
    };

    if (reduceMotion.matches) {
        skillCards.forEach(revealSkillCard);
    } else {
        const skillObserver = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        revealSkillCard(entry.target);
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.22, rootMargin: '0px 0px -12% 0px' }
        );

        skillCards.forEach((card) => skillObserver.observe(card));
    }
}

// -----------------------------------
const texta = "Study Software Engineering.";
let ii = 0;
const typingElement = document.getElementById("typing");
let typingStarted = false;

function typeEffect() {
    if (!typingElement) return;
    if (ii < texta.length) {
        typingElement.textContent += texta.charAt(ii);
        ii++;
        setTimeout(typeEffect, 60);
    }
}

const aboutCard = document.querySelector('.about-card');

if (aboutCard) {
    const aboutReduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const revealAbout = (instant) => {
        aboutCard.classList.add('is-visible');
        if (typingElement) {
            if (instant) {
                typingElement.textContent = texta;
                typingStarted = true;
            } else if (!typingStarted) {
                typingElement.textContent = '';
                ii = 0;
                typeEffect();
                typingStarted = true;
            }
        }
    };

    if (aboutReduceMotion.matches) {
        revealAbout(true);
    } else {
        const aboutObserver = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        revealAbout(false);
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.22, rootMargin: '0px 0px -12% 0px' }
        );

        aboutObserver.observe(aboutCard);
    }
}

const projectCards = document.querySelectorAll('.project-card');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (projectCards.length) {
    if (reduceMotion.matches) {
        projectCards.forEach((card) => card.classList.add('is-visible'));
    } else {
        const projectObserver = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.18, rootMargin: '0px 0px -10% 0px' }
        );

        projectCards.forEach((card) => projectObserver.observe(card));
    }
}

const contactCard = document.querySelector('.contact-card');
const contactForm = document.getElementById('contact-form');

if (contactCard) {
    const contactReduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const revealContact = () => {
        contactCard.classList.add('is-visible');
    };

    if (contactReduceMotion.matches) {
        revealContact();
    } else {
        const contactObserver = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        revealContact();
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.18, rootMargin: '0px 0px -10% 0px' }
        );

        contactObserver.observe(contactCard);
    }
}

if (contactCard && contactForm) {
    const statusEl = contactForm.querySelector('.contact-status');
    const submitBtn = contactForm.querySelector('.contact-submit');
    const successOverlay = contactCard.querySelector('.contact-success');
    const backBtn = contactCard.querySelector('.contact-back');

    const setStatus = (message, isError) => {
        if (!statusEl) return;
        statusEl.textContent = message || '';
        statusEl.classList.toggle('is-error', Boolean(isError));
    };

    const setSuccessState = (isSuccess) => {
        contactCard.classList.toggle('is-success', isSuccess);
        if (successOverlay) successOverlay.setAttribute('aria-hidden', String(!isSuccess));
        if (contactForm) contactForm.setAttribute('aria-hidden', String(isSuccess));
    };

    const setLoading = (isLoading) => {
        if (submitBtn) submitBtn.disabled = isLoading;
    };

    setSuccessState(false);

    contactForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        setStatus('');
        setLoading(true);

        try {
            if (!contactForm.reportValidity()) {
                setLoading(false);
                return;
            }

            const response = await fetch(contactForm.action, {
                method: 'POST',
                headers: { Accept: 'application/json' },
                body: new FormData(contactForm),
            });

            const data = await response.json().catch(() => null);

            if (!response.ok || (data && data.success === false)) {
                throw new Error((data && data.message) || 'Submission failed.');
            }

            contactForm.reset();
            setSuccessState(true);
            if (backBtn) backBtn.focus();
        } catch (error) {
            setStatus('Something went wrong. Please try again.', true);
        } finally {
            setLoading(false);
        }
    });

    if (backBtn) {
        backBtn.addEventListener('click', () => {
            setSuccessState(false);
            setStatus('');
            const firstField = contactForm.querySelector('input[name="name"]');
            if (firstField) firstField.focus();
        });
    }
}
