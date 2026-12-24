const VISIBILITY_THRESHOLD = 0.2;

const cards = document.querySelectorAll(".content-card");

function initializeScrollAnimation() {
    if (cards.length === 0) {
        return;
    }

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
        return;
    }

    const observerOptions = {
        root: null,
        rootMargin: "0px",
        threshold: VISIBILITY_THRESHOLD
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            const isVisible =
                entry.isIntersecting &&
                entry.intersectionRatio >= VISIBILITY_THRESHOLD;

            entry.target.classList.toggle("is-visible", isVisible);
        });
    }, observerOptions);

    document.body.classList.add("animation-ready");

    cards.forEach((card) => {
        observer.observe(card);
    });
}

initializeScrollAnimation();
