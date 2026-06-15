document.addEventListener('DOMContentLoaded', () => {

    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        fadePreloaderOut();
    });

    if (document.readyState === 'complete') {
        fadePreloaderOut();
    }

    function fadePreloaderOut() {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.visibility = 'hidden';
        }, 600);
    }

    const sections = document.querySelectorAll('.section');
    const scrollOptions = {
        root: null,
        threshold: 0.15
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, scrollOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    const cards = document.querySelectorAll('.component-card');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDesc = document.getElementById('lightbox-desc');
    const closeBtn = document.querySelector('.lightbox-close');

    cards.forEach(card => {
        card.addEventListener('click', () => {
            const currentImg = card.querySelector('img').src;
            const currentTitle = card.getAttribute('data-title');
            const currentDesc = card.getAttribute('data-desc');

            lightboxImg.src = currentImg;
            lightboxTitle.textContent = currentTitle;
            lightboxDesc.textContent = currentDesc;

            lightbox.classList.add('show');
        });
    });

    closeBtn.addEventListener('click', closeLightboxFrame);
    
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightboxFrame();
        }
    });

    function closeLightboxFrame() {
        lightbox.classList.remove('show');
    }
});