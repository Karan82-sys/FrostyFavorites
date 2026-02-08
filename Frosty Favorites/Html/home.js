document.addEventListener("DOMContentLoaded", function() {
    const sliderContainer = document.querySelector('.product-container');
    const sliderBtns = document.querySelectorAll('.slider-btn');
    const scrollStep = 220; // Adjust this value to control how much the slider scrolls with each click

    sliderBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (e.target.classList.contains('right-btn')) {
                sliderContainer.scrollBy({ left: scrollStep, behavior: 'smooth' });
            } else {
                sliderContainer.scrollBy({ left: -scrollStep, behavior: 'smooth' });
            }
        });
    });
});
