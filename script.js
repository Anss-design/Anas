document.addEventListener("DOMContentLoaded", () => {

    // Initialize Locomotive Scroll
    const locoScroll = new LocomotiveScroll({
        el: document.querySelector("main"),
        smooth: true,
        multiplier: 1.5, // Adjust speed
        lerp: 0.1, // Smoothness
        smartphone: {
            smooth: true // Enable smooth scrolling on mobile
        },
        tablet: {
            smooth: true // Enable smooth scrolling on tablets
        }
    });

    gsap.registerPlugin(ScrollTrigger);

    locoScroll.on("scroll", ScrollTrigger.update);

    ScrollTrigger.scrollerProxy("main", {
        scrollTop(value) {
            return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
        },
        getBoundingClientRect() {
            return {
                top: 0,
                left: 0,
                width: window.innerWidth,
                height: window.innerHeight
            };
        }
    });

    ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
    ScrollTrigger.refresh();

    // Handwriting Animation
    gsap.to(".handwriting", {
        strokeDashoffset: 0,
        duration: 75,
        ease: "power1.out",
    });

    gsap.to(".handwriting", {
        fill: "black",
        delay: 8,
        duration: 2,
        ease: "power1.out"
    });

    // Loading Bar Animation
    gsap.to(".loading-bar-inner", {
        width: "100%",
        duration: 10,
        ease: "power1.out",
        onComplete: () => {
            // Fade out loading screen
            gsap.to(".loading-screen", {
                opacity: 0, duration: 1, onComplete: () => {
                    document.querySelector(".loading-screen").style.display = "none";

                    const portfolioContent = document.querySelector(".portfolio-content");
                    portfolioContent.style.display = "block";

                    // Force Locomotive to recognize new content
                    locoScroll.update();

                    // Portfolio fade-in animation
                    gsap.from(".portfolio-content", { opacity: 0, y: 50, duration: 1 });
                }
            });
        }
    });



    // Smooth Fade-in for Hero Section Text
    gsap.from(".hero-content p, .typing-text", {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power2.out",
        delay: 0.4
    });

    // **🔥 Fixed Typing Effect for Both Texts 🔥**
    const typingText = document.querySelector(".typing-text");
    const spanText = document.querySelector(".typing-text span");

    const mainTitles = ["Frontend Developer", "UI UX Designer", "Web Animator", "Tech Enthusiast"];
    const spanTitles = ["& Creative Coder", "& JavaScript Expert", "& Innovative Thinker", "& Pixel Purist"];

    let index = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        let mainCurrentText = mainTitles[index];
        let spanCurrentText = spanTitles[index];

        let maxLength = Math.max(mainCurrentText.length, spanCurrentText.length);

        let updatedMainText = isDeleting
            ? mainCurrentText.substring(0, charIndex - 1)
            : mainCurrentText.substring(0, charIndex + 1);

        let updatedSpanText = isDeleting
            ? spanCurrentText.substring(0, charIndex - 1)
            : spanCurrentText.substring(0, charIndex + 1);

        typingText.innerHTML = `${updatedMainText}<br><span>${updatedSpanText}</span>`;

        if (!isDeleting && charIndex === maxLength) {
            isDeleting = true;
            setTimeout(typeEffect, 2000); // Wait before deleting
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            index = (index + 1) % mainTitles.length;
            setTimeout(typeEffect, 300); // Small pause before typing next word
        } else {
            charIndex = isDeleting ? charIndex - 1 : charIndex + 1;
            setTimeout(typeEffect, isDeleting ? 50 : 100); // Adjust speed
        }
    }
    setTimeout(typeEffect, 1000);

});


document.addEventListener("DOMContentLoaded", () => {
    const checkbox = document.getElementById("checkbox");
    const body = document.body;

    function applyTheme(theme) {
        if (theme === "dark") {
            body.classList.add("dark-mode");
            checkbox.checked = false;
        } else {
            body.classList.remove("dark-mode");
            checkbox.checked = true;
        }
        updateSVGColors(); // Ensure all SVGs update on theme change
    }

    // Load theme from localStorage
    const savedTheme = localStorage.getItem("theme") || "light";
    applyTheme(savedTheme);

    // Toggle theme on checkbox click
    checkbox.addEventListener("change", () => {
        const newTheme = checkbox.checked ? "light" : "dark";
        applyTheme(newTheme);
        localStorage.setItem("theme", newTheme);
    });

    // Function to Replace <img> with Inline <svg>
    function replaceWithInlineSVG(imgElement) {
        fetch(imgElement.src)
            .then(response => response.text())
            .then(data => {
                let parser = new DOMParser();
                let doc = parser.parseFromString(data, "image/svg+xml");
                let svg = doc.querySelector("svg");

                if (svg) {
                    svg.classList.add("themeSVG"); // Assign class for later use
                    svg.style.transition = "fill 0.3s ease-in-out"; // Smooth transition

                    // Allow SVG color to be controlled via CSS
                    svg.setAttribute("fill", "currentColor");

                    // Replace <img> with inline <svg>
                    imgElement.replaceWith(svg);
                    updateSVGColors(); // Apply the correct color
                }
            });
    }

    // Replace all <img> inside .hex-container with inline <svg>
    document.querySelectorAll(".hex-container img").forEach(img => {
        replaceWithInlineSVG(img);
    });

    // Function to update all SVG colors dynamically
    function updateSVGColors() {
        document.querySelectorAll(".themeSVG").forEach(svg => {
            svg.style.fill = getComputedStyle(document.documentElement).getPropertyValue("--icon-color").trim();
        });
    }
});

function menu_section() {
    let menuIcon = document.querySelector('.menu-icon'); // Clickable menu icon
    let fullMenu = document.querySelector('#menu-container'); // Full menu container
    let closeMenu = document.querySelector('#close-menu'); // Close button inside menu
    let menuIconChange = document.querySelector('.menu-icon i'); // Icon inside the menu button

    menuIcon.addEventListener('click', function () {
        fullMenu.classList.toggle('active');
        menuIcon.classList.toggle('rotate');

        // Fade out the icon before changing
        menuIconChange.style.opacity = "0";

        setTimeout(() => {
            menuIconChange.className = fullMenu.classList.contains('active') ? 'ri-close-fill' : 'ri-menu-line';
            menuIconChange.style.opacity = "1"; // Fade in the new icon
            menuIconChange.style.zIndex = 101;
        }, 200); // Change icon after fade out
    });

    if (closeMenu) {
        closeMenu.addEventListener('click', function () {
            fullMenu.classList.remove('active');
            menuIcon.classList.remove('rotate');

            menuIconChange.style.opacity = "0";
            setTimeout(() => {
                menuIconChange.className = 'ri-menu-line';
                menuIconChange.style.opacity = "1";
                menuIconChange.style.zIndex = 101;
            }, 200);
        });
    }

    document.addEventListener('click', function (event) {
        if (
            fullMenu.classList.contains('active') &&
            !menuIcon.contains(event.target) &&
            !fullMenu.contains(event.target)
        ) {
            fullMenu.classList.remove('active');
            menuIcon.classList.remove('rotate');

            menuIconChange.style.opacity = "0";
            setTimeout(() => {
                menuIconChange.className = 'ri-menu-line';
                menuIconChange.style.opacity = "1";
                menuIconChange.style.zIndex = 101;
            }, 200);
        }
    });
}

// Initialize function
menu_section();


document.addEventListener("DOMContentLoaded", function () {
    Array.from(document.styleSheets).forEach((sheet) => {
        // Check if the stylesheet is from the same origin
        if (!sheet.href || sheet.href.startsWith(window.location.origin)) {
            try {
                console.log(sheet.cssRules); // ✅ Log only accessible rules
            } catch (error) {
                console.warn("Cannot access stylesheet rules:", sheet.href);
            }
        } else {
            console.warn("Skipping external stylesheet:", sheet.href);
        }
    });
});
