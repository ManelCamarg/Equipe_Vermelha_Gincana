// JavaScript para Animação de Rolagem e Carrossel Automático
document.addEventListener('DOMContentLoaded', () => {
    // --- LÓGICA DA ANIMAÇÃO DE ENTRADA ---
    const animatedElements = document.querySelectorAll('.animated');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // --- LÓGICA DO CARROSSEL ---
    const carousel = document.querySelector('.carousel');
    const track = document.querySelector('.carousel-track');
    
    // Verifica se o carrossel existe na página antes de continuar
    if (track && carousel) {
        const slides = Array.from(track.children);
        const nextButton = document.querySelector('.carousel-button--right');
        const prevButton = document.querySelector('.carousel-button--left');
        const dotsNav = document.querySelector('.carousel-nav');
        const dots = Array.from(dotsNav.children);

        const slideWidth = slides[0].getBoundingClientRect().width;
        let slideInterval; // Variável para controlar o autoplay

        // Organiza os slides um ao lado do outro
        const setSlidePosition = (slide, index) => {
            slide.style.left = slideWidth * index + 'px';
        };
        slides.forEach(setSlidePosition);

        const moveToSlide = (track, currentSlide, targetSlide) => {
            track.style.transform = 'translateX(-' + targetSlide.style.left + ')';
            currentSlide.classList.remove('current-slide');
            targetSlide.classList.add('current-slide');
        };

        const updateDots = (currentDot, targetDot) => {
            currentDot.classList.remove('current-slide');
            targetDot.classList.add('current-slide');
        };

        // --- FUNÇÃO PARA O AUTOPLAY ---
        const autoPlay = () => {
            const currentSlide = track.querySelector('.current-slide');
            let nextSlide = currentSlide.nextElementSibling;
            
            // Se for o último slide, volta para o primeiro
            if (!nextSlide) {
                nextSlide = slides[0];
            }

            const currentDot = dotsNav.querySelector('.current-slide');
            const targetIndex = slides.findIndex(slide => slide === nextSlide);
            const targetDot = dots[targetIndex];

            moveToSlide(track, currentSlide, nextSlide);
            updateDots(currentDot, targetDot);
        };
        
        // --- INICIA E PAUSA O AUTOPLAY ---
        const startSlideShow = () => {
            slideInterval = setInterval(autoPlay, 3000); // Passa a cada 3 segundos
        };

        const stopSlideShow = () => {
            clearInterval(slideInterval);
        };
        
        // Pausa o autoplay quando o mouse está sobre o carrossel
        carousel.addEventListener('mouseenter', stopSlideShow);
        carousel.addEventListener('mouseleave', startSlideShow);

        // --- LÓGICA DOS CLIQUES (COM RESET DO AUTOPLAY) ---

        // Ao clicar na seta da direita
        nextButton.addEventListener('click', () => {
            const currentSlide = track.querySelector('.current-slide');
            let nextSlide = currentSlide.nextElementSibling;
             if (!nextSlide) {
                nextSlide = slides[0];
            }
            const currentDot = dotsNav.querySelector('.current-slide');
            const targetIndex = slides.findIndex(slide => slide === nextSlide);
            const targetDot = dots[targetIndex];

            moveToSlide(track, currentSlide, nextSlide);
            updateDots(currentDot, targetDot);
        });

        // Ao clicar na seta da esquerda
        prevButton.addEventListener('click', () => {
            const currentSlide = track.querySelector('.current-slide');
            let prevSlide = currentSlide.previousElementSibling;
            if (!prevSlide) {
                prevSlide = slides[slides.length - 1];
            }
            const currentDot = dotsNav.querySelector('.current-slide');
            const targetIndex = slides.findIndex(slide => slide === prevSlide);
            const targetDot = dots[targetIndex];

            moveToSlide(track, currentSlide, prevSlide);
            updateDots(currentDot, targetDot);
        });

        // Ao clicar nos indicadores de navegação
        dotsNav.addEventListener('click', e => {
            const targetDot = e.target.closest('button');

            if (!targetDot) return;

            const currentSlide = track.querySelector('.current-slide');
            const currentDot = dotsNav.querySelector('.current-slide');
            const targetIndex = dots.findIndex(dot => dot === targetDot);
            const targetSlide = slides[targetIndex];

            moveToSlide(track, currentSlide, targetSlide);
            updateDots(currentDot, targetDot);
        });
        
        // Inicia o autoplay
        startSlideShow();
    }
});