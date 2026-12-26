
// ===================================
// 1. MOBILE NAVIGATION
// ===================================

let menuBtn = document.getElementById("menuBtn");
let navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    let isOpen = navLinks.classList.contains("show");

    menuBtn.setAttribute("aria-expanded", isOpen);
    menuBtn.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuBtn.innerText = isOpen ? "✕" : "☰";

});


// Close menu after clicking a navigation link

let navItems = document.querySelectorAll(".nav-link");

navItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Open navigation menu");
        menuBtn.innerText = "☰";

    });

});


// ===================================
// 2. DARK / LIGHT MODE
// ===================================

let themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("light");

    let isLight = document.body.classList.contains("light");

    themeBtn.innerText = isLight ? "🌙" : "☀️";

    themeBtn.setAttribute(
        "aria-label",
        isLight ? "Switch to dark theme" : "Switch to light theme"
    );

});


// ===================================
// 3. PROJECT SEARCH
// ===================================

let search = document.getElementById("projectSearch");

let projects = document.querySelectorAll(".project-card");

let noResults = document.getElementById("noResults");

search.addEventListener("input", function () {

    let searchValue = search.value.toLowerCase().trim();

    let visibleCount = 0;

    projects.forEach(function (project) {

        let projectName = project.dataset.name.toLowerCase();

        if (projectName.includes(searchValue)) {

            project.style.display = "block";
            visibleCount++;

        } else {

            project.style.display = "none";

        }

    });

    noResults.hidden = visibleCount !== 0;

});


// ===================================
// 4. SCROLL TO TOP
// ===================================

let topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        topBtn.classList.add("show");

    } else {

        topBtn.classList.remove("show");

    }

});

topBtn.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ===================================
// 5. TYPING ANIMATION
// ===================================

let typingText = document.getElementById("typingText");

let words = [
    "Web Development",
    "Cybersecurity",
    "Problem Solving",
    "DSA"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    let currentWord = words[wordIndex];

    if (deleting) {

        charIndex--;

    } else {

        charIndex++;

    }

    typingText.innerText = currentWord.substring(0, charIndex);

    let delay = deleting ? 60 : 120;

    if (!deleting && charIndex === currentWord.length) {

        deleting = true;
        delay = 1200;

    }

    else if (deleting && charIndex === 0) {

        deleting = false;

        wordIndex = (wordIndex + 1) % words.length;

        delay = 400;

    }

    setTimeout(typeEffect, delay);

}

typeEffect();


// ===================================
// 6. SCROLL REVEAL ANIMATION
// ===================================

let observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

let revealElements = document.querySelectorAll(".reveal");

revealElements.forEach(function (element) {

    observer.observe(element);

});


// ===================================
// 7. ACTIVE NAVIGATION
// ===================================

let sections = document.querySelectorAll("main section");

let sectionObserver = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            let currentId = entry.target.id;

            navItems.forEach(function (link) {

                link.classList.remove("active");

                if (link.getAttribute("href") === "#" + currentId) {

                    link.classList.add("active");

                }

            });

        }

    });

}, {
    rootMargin: "-30% 0px -60% 0px"
});

sections.forEach(function (section) {

    sectionObserver.observe(section);

});


// ===================================
// 8. CONTACT FORM VALIDATION
// ===================================

let contactForm = document.getElementById("contactForm");

let formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();

    let email = document.getElementById("email").value.trim();

    let message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {

        formStatus.innerText = "Please fill all the fields.";

        return;

    }

    let subject = encodeURIComponent("Portfolio Contact from " + name);

    let body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message
    );

    let mailtoLink =
        "mailto:sarthakherode8@gmail.com" +
        "?subject=" + subject +
        "&body=" + body;

    formStatus.innerText = "Opening your email application...";

    window.location.href = mailtoLink;

});
