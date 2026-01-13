// Initialize AOS (Animate On Scroll) Library
document.addEventListener('DOMContentLoaded', () => {
    AOS.init({
        duration: 1000,      // Animation duration in milliseconds
        once: true,          // Whether animation should happen only once - while scrolling down
        easing: 'ease-in-out' // Default easing for AOS animations
    });
});