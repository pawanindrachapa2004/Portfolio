// =================================
// PAWAN INDRACHAPA PORTFOLIO
// MAIN INTERACTIONS
// =================================

const body = document.body;

// THEME SWITCHER

const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector("iconify-icon");

let savedTheme = null;
try { savedTheme = localStorage.getItem("pawan-portfolio-theme"); } catch (error) { /* Storage unavailable. */ }

if (savedTheme) {
    body.classList.toggle("light", savedTheme === "light");
} else {
    body.classList.toggle(
        "light",
        window.matchMedia("(prefers-color-scheme: light)").matches
    );
}

function updateThemeIcon() {
    themeIcon.setAttribute(
        "icon",
        body.classList.contains("light")
            ? "solar:moon-bold"
            : "solar:sun-bold"
    );
}

updateThemeIcon();

themeToggle.addEventListener("click", () => {

    body.classList.toggle("light");

    localStorage.setItem(
        "km-theme",
        body.classList.contains("light") ? "light" : "dark"
    );

    updateThemeIcon();

});


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const menuIcon = menuToggle.querySelector("iconify-icon");

function closeMenu() {
    navLinks.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");

    menuIcon.setAttribute(
        "icon",
        "solar:hamburger-menu-bold"
    );
}

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuIcon.setAttribute(
        "icon",
        isOpen
            ? "solar:close-circle-bold"
            : "solar:hamburger-menu-bold"
    );

});

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", closeMenu);

});


// CURRENT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}


// ACTIVE NAVIGATION

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                navigationLinks.forEach(link => {

                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") ===
                        "#" + entry.target.id
                    );

                });

            }

        });

    },
    {
        rootMargin: "-35% 0px -55% 0px"
    }
);

sections.forEach(section => {
    sectionObserver.observe(section);
});


// 3D PROFILE CARD MOUSE MOVEMENT

const profileCard = document.getElementById("profile3D");

const supports3D =
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (profileCard && supports3D) {

    profileCard.addEventListener("mousemove", event => {

        const rect = profileCard.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width - 0.5;

        const y = (event.clientY - rect.top) / rect.height - 0.5;

        const rotateY = -x * 24;

        const rotateX = y * 20;

        profileCard.style.animation = "none";

        profileCard.style.transform = `
            rotateY(${rotateY}deg)
            rotateX(${rotateX}deg)
            translateZ(25px)
        `;

    });

    profileCard.addEventListener("mouseleave", () => {

        profileCard.style.transform =
            "rotateY(-13deg) rotateX(7deg)";

        profileCard.style.animation =
            "cardFloat 6s ease-in-out infinite";

    });

}


// PROJECT CARD 3D EFFECT

const projectCards = document.querySelectorAll(".project-card");

if (supports3D) {

    projectCards.forEach(card => {

        card.addEventListener("mousemove", event => {

            const rect = card.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width - 0.5;

            const y = (event.clientY - rect.top) / rect.height - 0.5;

            card.style.transform = `
                perspective(900px)
                rotateY(${x * 8}deg)
                rotateX(${-y * 8}deg)
                translateY(-8px)
            `;

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "";

        });

    });

}


// CLOSE MOBILE MENU ON OUTSIDE CLICK

document.addEventListener("click", event => {

    if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        closeMenu();
    }

});


// ESCAPE KEY

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeMenu();
    }

});

// CONTACT FORM — uses the visitor's default email application.
const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", event => {
        event.preventDefault();
        if (!contactForm.reportValidity()) return;
        const data = new FormData(contactForm);
        const name = String(data.get("name") || "").trim();
        const email = String(data.get("email") || "").trim();
        const subject = String(data.get("subject") || "").trim() || "Portfolio enquiry";
        const message = String(data.get("message") || "").trim();
        const body = encodeURIComponent("Name: " + name + "\\nEmail: " + email + "\\n\\n" + message);
        window.location.href = "mailto:pawanindrachapa01@gmail.com?subject=" +
            encodeURIComponent(subject) + "&body=" + body;
    });
}
