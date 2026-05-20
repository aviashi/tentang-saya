document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Preloader Closer
    window.addEventListener("load", () => {
        const preloader = document.getElementById("preloader");
        gsap.to(preloader, {
            opacity: 0,
            duration: 0.4,
            onComplete: () => preloader.style.display = "none"
        });
    });
    setTimeout(() => {
        const preloader = document.getElementById("preloader");
        if(preloader) preloader.style.display = "none";
    }, 1500);

    // 2. Initialize AOS
    AOS.init({
        duration: 700,
        once: true
    });

    // 3. Scroll Tracking Line & Header Changes
    window.addEventListener("scroll", () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        document.getElementById("scroll-progress").style.width = scrolled + "%";
        
        const header = document.querySelector("header");
        if (window.scrollY > 40) {
            header.classList.add("py-2.5", "shadow-md");
        } else {
            header.classList.remove("py-2.5", "shadow-md");
        }
    });

    // 4. Mobile Drawer Menu Controls
    const hamburger = document.getElementById("hamburger");
    const closeMenu = document.getElementById("close-menu");
    const mobileMenu = document.getElementById("mobile-menu");
    const mobileLinks = document.querySelectorAll(".mobile-nav-link");

    hamburger.addEventListener("click", () => mobileMenu.classList.remove("translate-x-full"));
    closeMenu.addEventListener("click", () => mobileMenu.classList.add("translate-x-full"));
    mobileLinks.forEach(link => link.addEventListener("click", () => mobileMenu.classList.add("translate-x-full")));

    // 5. Theme Toggler Core
    const themeToggle = document.getElementById("theme-toggle");
    const mobileThemeToggle = document.getElementById("mobile-theme-toggle");
    const body = document.body;

    function toggleTheme() {
        body.classList.toggle("dark");
        const isDark = body.classList.contains("dark");
        const iconClass = isDark ? "fas fa-moon" : "fas fa-sun";
        document.getElementById("theme-icon").className = iconClass;
        if(mobileThemeToggle.querySelector("i")) {
            mobileThemeToggle.querySelector("i").className = iconClass;
        }
    }
    if(themeToggle) themeToggle.addEventListener("click", toggleTheme);
    if(mobileThemeToggle) mobileThemeToggle.addEventListener("click", toggleTheme);

    // 6. Back To Top
    document.getElementById("back-to-top").addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 7. Interactive Background (Kembali ke partikel halus warna putih/biru transparan seperti awal)
    particlesJS("particles-js", {
        "particles": {
            "number": { "value": 40, "density": { "enable": true, "value_area": 800 } },
            "color": { "value": "#ffffff" },
            "shape": { "type": "circle" },
            "opacity": { "value": 0.15, "random": false },
            "size": { "value": 2 },
            "line_linked": { "enable": true, "distance": 150, "color": "#ffffff", "opacity": 0.05, "width": 1 },
            "move": { "enable": true, "speed": 1, "direction": "none", "random": true, "straight": false, "out_mode": "out" }
        },
        "interactivity": {
            "detect_on": "canvas",
            "events": { "onhover": { "enable": true, "mode": "grab" } },
            "modes": { "grab": { "distance": 140, "line_linked": { "opacity": 0.3 } } }
        },
        "retina_detect": true
    });
});