let currentSlide = 0;
let isAutoPlaying = true;
let autoPlayInterval;
let slideCount = 0;
let isFirstSlideLoaded = false;

function updateCarousel() {
    const track = document.getElementById('carouselTrack');
    const dots = document.querySelectorAll('.carousel-dot');

    if (track) {
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });

    const thumbs = document.querySelectorAll('.cert-thumb');
    thumbs.forEach((thumb, index) => {
        thumb.classList.toggle('active', index === currentSlide);
    });
}

function nextSlide() {
    if (slideCount === 0) return;
    currentSlide = (currentSlide + 1) % slideCount;
    updateCarousel();
    resetAutoPlay();
}

function previousSlide() {
    if (slideCount === 0) return;
    currentSlide = (currentSlide - 1 + slideCount) % slideCount;
    updateCarousel();
    resetAutoPlay();
}

function goToSlide(index) {
    currentSlide = index;
    updateCarousel();
    resetAutoPlay();
}

function startAutoPlay() {
    if (isAutoPlaying) {
        if (!isFirstSlideLoaded) {
            isFirstSlideLoaded = true;
            setTimeout(() => {
                autoPlayInterval = setInterval(nextSlide, 5000);
            }, 6000);
        } else {
            autoPlayInterval = setInterval(nextSlide, 5000);
        }
    }
}

function stopAutoPlay() {
    clearInterval(autoPlayInterval);
}

function resetAutoPlay() {
    stopAutoPlay();
    startAutoPlay();
}

function pauseAutoPlay() {
    isAutoPlaying = false;
    stopAutoPlay();
}

function resumeAutoPlay() {
    isAutoPlaying = true;
    startAutoPlay();
}

document.addEventListener('DOMContentLoaded', function () {
    if (document.getElementById('certificationContainer')) {
        slideCount = document.querySelectorAll('#carouselTrack .carousel-slide').length;
        updateCarousel();
        startAutoPlay();

        const carouselContainer = document.querySelector('.cert-shell') || document.querySelector('.carousel-container');
        if (carouselContainer) {
            carouselContainer.addEventListener('mouseenter', pauseAutoPlay);
            carouselContainer.addEventListener('mouseleave', resumeAutoPlay);
        }
    }
});

document.addEventListener('keydown', function (e) {
    if (document.querySelector('.carousel-container')) {
        if (e.key === 'ArrowLeft') {
            previousSlide();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
        }
    }
});

window.addEventListener('resize', function () {
    updateCarousel();
});
