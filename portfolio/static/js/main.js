
document.addEventListener("DOMContentLoaded", function () {

    // Mobile Navigation
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.querySelector(".nav-links");
    const navigationItems = document.querySelectorAll(".nav-links a");

    // Open and close mobile menu
    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            navLinks.classList.toggle("active");

            const isOpen = navLinks.classList.contains("active");

            menuToggle.setAttribute("aria-expanded", isOpen);

        });

        // Close menu after clicking a navigation link
        navigationItems.forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");

            });

        });

        // Close menu using Escape key
        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                navLinks.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");

            }

        });

    }

});

/* ========================================
   CONTROLLED SLOW NAVIGATION SCROLL
======================================== */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const targetSection = document.querySelector(targetId);

        if (!targetSection) return;

        event.preventDefault();

        const header = document.querySelector("#header");
        const headerHeight = header ? header.offsetHeight : 0;

        const targetPosition =
            targetSection.getBoundingClientRect().top +
            window.pageYOffset -
            headerHeight;

        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;

        const duration = 1400;
        let startTime = null;

        function animateScroll(currentTime) {

            if (startTime === null) {
                startTime = currentTime;
            }

            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Smooth ease-in-out movement
            const easing =
                progress < 0.5
                    ? 4 * progress * progress * progress
                    : 1 - Math.pow(-2 * progress + 2, 3) / 2;

            window.scrollTo(
                0,
                startPosition + distance * easing
            );

            if (progress < 1) {
                requestAnimationFrame(animateScroll);
            } else {
                history.pushState(null, "", targetId);
            }
        }

        requestAnimationFrame(animateScroll);

    });

});