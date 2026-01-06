document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Hamburger/Mobile Navigation Logic (Tumhara original code) ---
    const hamburger = document.querySelector('.hamburger');
    const mobileNav = document.querySelector('.mobile-nav');

    if (hamburger && mobileNav) { // Check if elements exist
        hamburger.addEventListener('click', () => {
            mobileNav.classList.toggle('active');
        });
    }

    
});

