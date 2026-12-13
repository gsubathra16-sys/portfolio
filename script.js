
document.addEventListener("DOMContentLoaded", () => {

    // MOBILE NAVIGATION
    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    if (menuBtn && navLinks) {
        const icon = menuBtn.querySelector("i");

        menuBtn.addEventListener("click", () => {
            navLinks.classList.toggle("active");

            if (icon) {
                icon.classList.toggle("fa-bars");
                icon.classList.toggle("fa-xmark");
            }
        });

        document.querySelectorAll(".nav-links a").forEach((link) => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");

                if (icon) {
                    icon.classList.add("fa-bars");
                    icon.classList.remove("fa-xmark");
                }
            });
        });
    }

    // DYNAMIC FOOTER YEAR
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // SCROLL REVEAL ANIMATIONS
    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        document.querySelectorAll(".fade-in").forEach((element) => {
            observer.observe(element);
        });

    } else {
        document.querySelectorAll(".fade-in").forEach((element) => {
            element.classList.add("visible");
        });
    }

    // PROJECT FILTER SYSTEM
    const filterBtns = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    if (filterBtns.length && projectCards.length) {

        filterBtns.forEach((btn) => {
            btn.addEventListener("click", () => {

                filterBtns.forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");

                const filter = btn.dataset.filter;

                projectCards.forEach((card) => {
                    const category = card.dataset.category;

                    const matches =
                        filter === "all" ||
                        category === filter;

                    card.classList.toggle("hide", !matches);
                });
            });
        });
    }

    // STATS COUNTER ANIMATION
    const counters = document.querySelectorAll(".counter");
    const statsSection = document.querySelector(".stats-section");

    let animated = false;

    const animateCounters = () => {

        counters.forEach((counter) => {

            const target = Number(counter.getAttribute("data-target"));

            if (!Number.isFinite(target)) return;

            if (!Number.isInteger(target)) {
                counter.textContent = target.toFixed(2);
                return;
            }

            let current = 0;
            const increment = Math.max(1, Math.ceil(target / 45));

            const update = () => {

                current = Math.min(target, current + increment);

                counter.textContent =
                    current + (target === 6 ? "+" : "");

                if (current < target) {
                    setTimeout(update, 25);
                }
            };

            update();
        });
    };

    if (statsSection && counters.length &&
        "IntersectionObserver" in window) {

        const statsObserver = new IntersectionObserver((entries) => {

            if (entries[0].isIntersecting && !animated) {
                animateCounters();
                animated = true;
                statsObserver.disconnect();
            }

        }, { threshold: 0.4 });

        statsObserver.observe(statsSection);

    } else if (counters.length) {
        animateCounters();
    }

});
