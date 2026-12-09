/* =========================================================
   TYPING ANIMATION
========================================================= */

const roles = [
    "Software Developer",
    "Generative AI Developer",
    "Python Developer",
    "AI Engineer",
    "Backend Developer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

const typed = document.getElementById("typed");

function typeEffect() {

    // Stop safely if the element doesn't exist
    if (!typed) return;

    const currentRole = roles[roleIndex];

    typed.textContent = currentRole.substring(
        0,
        charIndex
    );

    /* -----------------------------------------------------
       Typing
    ----------------------------------------------------- */

    if (!deleting && charIndex < currentRole.length) {

        charIndex++;

        setTimeout(
            typeEffect,
            80
        );
    }

    /* -----------------------------------------------------
       Pause after completing word
    ----------------------------------------------------- */

    else if (
        !deleting &&
        charIndex === currentRole.length
    ) {

        deleting = true;

        setTimeout(
            typeEffect,
            1500
        );
    }

    /* -----------------------------------------------------
       Delete
    ----------------------------------------------------- */

    else if (
        deleting &&
        charIndex > 0
    ) {

        charIndex--;

        setTimeout(
            typeEffect,
            45
        );
    }

    /* -----------------------------------------------------
       Next role
    ----------------------------------------------------- */

    else {

        deleting = false;

        roleIndex =
            (roleIndex + 1) % roles.length;

        setTimeout(
            typeEffect,
            250
        );
    }
}

typeEffect();


<<<<<<< HEAD
/* =========================================================
   MOBILE NAVIGATION
========================================================= */

const menuToggle =
    document.querySelector(
        ".menu-toggle"
    );

const mobileNav =
    document.getElementById(
        "mobileNav"
    );


if (
    menuToggle &&
    mobileNav
) {
    menuToggle.addEventListener(
        "click",
        function () {

            const isOpen =
                mobileNav.classList.toggle(
                    "open"
                );

            menuToggle.setAttribute(
                "aria-expanded",
                isOpen
                    ? "true"
                    : "false"
            );

            menuToggle.innerHTML =
                isOpen
                    ? '<i class="fa-solid fa-xmark"></i>'
                    : '<i class="fa-solid fa-bars"></i>';
        }
    );

    document.querySelectorAll(
        ".nav-link"
    ).forEach(
        function (link) {

            link.addEventListener(
                "click",
                function () {

                    mobileNav.classList.remove(
                        "open"
                    );

                    menuToggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                    menuToggle.innerHTML =
                        '<i class="fa-solid fa-bars"></i>';
                }
            );
        }
    );
}


=======
>>>>>>> a7b6379434df15b2758de5e98aff5effafe7c529

/* =========================================================
   ACTIVE NAVIGATION
========================================================= */

const navLinks =
    document.querySelectorAll(
        ".nav-link"
    );

const sections =
    document.querySelectorAll(
        "main section[id]"
    );


if (sections.length > 0) {

    const observer =
        new IntersectionObserver(

            (entries) => {

                entries.forEach(
                    (entry) => {

                        if (
                            entry.isIntersecting
                        ) {

                            navLinks.forEach(
                                (link) => {

                                    link.classList.toggle(

                                        "active",

                                        link.getAttribute(
                                            "href"
                                        ) ===
                                        "#" +
                                        entry.target.id

                                    );

                                }
                            );
                        }

                    }
                );
            },

            {
                rootMargin:
                    "-35% 0px -55% 0px"
            }
        );


    sections.forEach(
        (section) => {

            observer.observe(
                section
            );

        }
    );
}



/* =========================================================
   CURRENT YEAR
========================================================= */

const year =
    document.getElementById(
        "year"
    );


if (year) {

    year.textContent =
        new Date().getFullYear();

}



/* =========================================================
<<<<<<< HEAD
=======
   CONTACT FORM
========================================================= */

const contactForm =
    document.getElementById(
        "contactForm"
    );


if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const name =
                document
                    .getElementById("name")
                    .value
                    .trim();


            const email =
                document
                    .getElementById("email")
                    .value
                    .trim();


            const message =
                document
                    .getElementById("message")
                    .value
                    .trim();


            /* -------------------------------------------------
               Email subject
            ------------------------------------------------- */

            const subject =
                encodeURIComponent(
                    "Portfolio Contact from " +
                    name
                );


            /* -------------------------------------------------
               Email body
            ------------------------------------------------- */

            const body =
                encodeURIComponent(

                    "Name: " +
                    name +

                    "\nEmail: " +
                    email +

                    "\n\nMessage:\n" +
                    message

                );


            /* -------------------------------------------------
               Open user's email client
            ------------------------------------------------- */

            window.location.href =
                "mailto:muhammedshaahid1234@gmail.com" +
                "?subject=" +
                subject +
                "&body=" +
                body;

        }
    );

}



/* =========================================================
>>>>>>> a7b6379434df15b2758de5e98aff5effafe7c529
   SCROLL REVEAL
========================================================= */

const revealElements =
    document.querySelectorAll(

        ".skill-card, " +
        ".project-card, " +
        ".mini-card, " +
        ".cert-card, " +
        ".education-card"

    );


if (revealElements.length > 0) {

    const revealObserver =
        new IntersectionObserver(

            (entries) => {

                entries.forEach(
                    (entry) => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "show"
                            );

                            /*
                               Stop observing after
                               animation is triggered
                            */

                            revealObserver.unobserve(
                                entry.target
                            );

                        }

                    }
                );

            },

            {
                threshold: 0.1
            }

        );


    revealElements.forEach(
        (element) => {

            revealObserver.observe(
                element
            );

        }
    );
}



/* =========================================================
   SMOOTH NAVIGATION
========================================================= */

navLinks.forEach(
    (link) => {

        link.addEventListener(
            "click",
            function () {

                navLinks.forEach(
                    (item) => {

                        item.classList.remove(
                            "active"
                        );

                    }
                );

                this.classList.add(
                    "active"
                );

            }
        );

    }
);