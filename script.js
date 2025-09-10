// Efeito de rolagem suave para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Header fixo com efeito de transparência
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'var(--bmw-white)';
        header.style.boxShadow = 'none';
    }
});

// Animação de contagem para preços (exemplo)
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = "A partir de R$ " + value.toLocaleString('pt-BR');
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Iniciar animação quando elementos estiverem visíveis
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const priceElement = entry.target.querySelector('.model-price');
            if (priceElement && !priceElement.classList.contains('animated')) {
                priceElement.classList.add('animated');
                const priceText = priceElement.textContent;
                const priceValue = parseInt(priceText.replace(/\D/g, ''));
                if (!isNaN(priceValue)) {
                    animateValue(priceElement, 0, priceValue, 2000);
                }
            }
        }
    });
}, { threshold: 0.5 });

// Observar cards de modelos
document.querySelectorAll('.model-card').forEach(card => {
    observer.observe(card);
});

// Modal para agendamento de test drive
document.querySelectorAll('.test-drive, .cta-button').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        alert('Em um sistema real, isso abriria um modal para agendamento de test drive. Obrigado pelo seu interesse na BMW!');
    });
});

// Destaque para o modelo BMW Série 8 quando a seção estiver visível
const featuredObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-featured');
        }
    });
}, { threshold: 0.3 });

// Observar a seção do modelo em destaque
const featuredSection = document.querySelector('.featured-model');
if (featuredSection) {
    featuredObserver.observe(featuredSection);
}