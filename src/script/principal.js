// Lógica del Carrusel
const inicializarCarrusel = () => {
    const items = document.querySelectorAll('.hero-item');
    const dots = document.querySelectorAll('.dot');
    
    if (items.length === 0) return;

    let current = 0;

    function updateCarousel(index) {
        items[current].classList.remove('active');
        dots[current].classList.remove('active');
        
        current = index;
        
        items[current].classList.add('active');
        dots[current].classList.add('active');
    }

    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => updateCarousel(i));
    });

    setInterval(() => {
        let next = (current + 1) % items.length;
        updateCarousel(next);
    }, 6000);
};


document.addEventListener('astro:page-load', inicializarCarrusel);
document.addEventListener('DOMContentLoaded', inicializarCarrusel);