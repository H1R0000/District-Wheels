document.addEventListener('DOMContentLoaded', () => {
    // --- Hero Slideshow Logic ---
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    if (slides.length > 0) {
        let currentSlide = 0;
        let slideInterval;

        // Function to update the slider's active image and dot
        const updateSlider = (index) => {
            slides.forEach(slide => slide.classList.remove('active'));
            if (dots.length > 0) dots.forEach(dot => dot.classList.remove('active'));

            currentSlide = index;

            // Loop back if out of bounds
            if (currentSlide >= slides.length) currentSlide = 0;
            if (currentSlide < 0) currentSlide = slides.length - 1;

            slides[currentSlide].classList.add('active');
            if (dots.length > 0) dots[currentSlide].classList.add('active');
        };

        const nextSlide = () => updateSlider(currentSlide + 1);
        const prevSlide = () => updateSlider(currentSlide - 1);

        // Auto-play timer
        const startSlideShow = () => {
            slideInterval = setInterval(nextSlide, 4000);
        };

        // Reset timer if user manually clicks a button
        const resetSlideShow = () => {
            clearInterval(slideInterval);
            startSlideShow();
        };

        // Event Listeners for arrows
        if (nextBtn && prevBtn) {
            nextBtn.addEventListener('click', () => { nextSlide(); resetSlideShow(); });
            prevBtn.addEventListener('click', () => { prevSlide(); resetSlideShow(); });
        }

        // Event Listeners for dots
        if (dots.length > 0) {
            dots.forEach((dot, index) => {
                dot.addEventListener('click', () => {
                    updateSlider(index);
                    resetSlideShow();
                });
            });
        }

        // Start the slideshow on load
        startSlideShow();
    }
    // --- Mobile Hamburger Menu Logic ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const closeMenu = document.querySelector('.close-menu');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.add('active'); // Slides menu in
        });
    }

    if (closeMenu && navLinks) {
        closeMenu.addEventListener('click', () => {
            navLinks.classList.remove('active'); // Slides menu out
        });
    }
});