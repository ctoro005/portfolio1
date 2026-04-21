// hamburger menu, something I wanted from the get go - it just fits the mobile user experience

const hamburgerBtn = document.getElementById('hamburgerBtn');
const navMenu = document.getElementById('navMenu');

if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', () => {
        // toggles the menu when hamburger is clicked
        hamburgerBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // closes menu when you click a link
    const navLinks = document.querySelectorAll('.nav-menu li a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburgerBtn.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// closes menu if you click outside of it
document.addEventListener('click', (event) => {
    if (navMenu && navMenu.classList.contains('active')) {
        const isClickInsideNav = navMenu.contains(event.target);
        const isClickOnHamburger = hamburgerBtn && hamburgerBtn.contains(event.target);
        if (!isClickInsideNav && !isClickOnHamburger) {
            hamburgerBtn.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }
});

//animates skill bars when they come to view
const skillBars = document.querySelectorAll('.level-bar');
if (skillBars.length > 0) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.style.width;
                bar.style.width = '0%';
                setTimeout(() => { bar.style.width = width; }, 100);
                observer.unobserve(bar);
            }
        });
    }, { threshold: 0.5 });
    skillBars.forEach(bar => observer.observe(bar));
}

console.log('Toni Rönnberg Portfolio Loaded - Welcome to the darkness');
