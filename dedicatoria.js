// Crear confetti cuando carga la página
function createConfetti() {
    const confettiContainer = document.getElementById('confetti');
    const colors = ['#ff6b9d', '#ffd700', '#87ceeb', '#98fb98', '#dda0dd', '#f0e68c', '#ffb6c1', '#ffa500'];
    const confettiCount = 150;

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        confetti.style.animationDelay = Math.random() * 3 + 's';
        confetti.style.width = (Math.random() * 10 + 5) + 'px';
        confetti.style.height = (Math.random() * 10 + 5) + 'px';
        
        // Algunas formas diferentes
        if (Math.random() > 0.5) {
            confetti.style.borderRadius = '50%';
        }
        
        confettiContainer.appendChild(confetti);
    }
}

// Crear fuegos artificiales
function createFirework() {
    const fireworksContainer = document.getElementById('fireworks');
    const colors = ['#ff6b9d', '#ffd700', '#87ceeb', '#ff69b4', '#ffa500'];
    
    // Posición aleatoria
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * (window.innerHeight * 0.6); // Solo en la mitad superior
    
    // Crear múltiples partículas para el efecto de explosión
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'firework';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        // Dirección aleatoria para cada partícula
        const angle = (Math.PI * 2 * i) / particleCount;
        const velocity = Math.random() * 100 + 50;
        
        particle.style.setProperty('--tx', Math.cos(angle) * velocity + 'px');
        particle.style.setProperty('--ty', Math.sin(angle) * velocity + 'px');
        
        fireworksContainer.appendChild(particle);
        
        // Eliminar después de la animación
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }
}

// Crear confetti al cargar
createConfetti();

// Crear más confetti cada 5 segundos
setInterval(() => {
    const confettiContainer = document.getElementById('confetti');
    // Limpiar confetti viejo
    while (confettiContainer.firstChild) {
        confettiContainer.removeChild(confettiContainer.firstChild);
    }
    // Crear nuevo confetti
    createConfetti();
}, 5000);

// Crear fuegos artificiales aleatorios
setInterval(() => {
    createFirework();
}, 800);

// Crear varios fuegos artificiales al inicio
setTimeout(() => {
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            createFirework();
        }, i * 200);
    }
}, 500);

// Añadir animación personalizada para los fuegos artificiales
const style = document.createElement('style');
style.textContent = `
    .firework {
        animation: firework-move 1s ease-out forwards;
    }
    
    @keyframes firework-move {
        0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(var(--tx, 0), var(--ty, 0)) scale(0);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Efecto de typing en el título (opcional)
const title = document.querySelector('.title');
if (title) {
    const originalText = title.textContent;
    title.textContent = '';
    let index = 0;
    
    const typeWriter = setInterval(() => {
        if (index < originalText.length) {
            title.textContent += originalText.charAt(index);
            index++;
        } else {
            clearInterval(typeWriter);
        }
    }, 100);
}

// Animar el medidor de felicidad
window.addEventListener('load', () => {
    const meterFill = document.querySelector('.meter-fill');
    if (meterFill) {
        setTimeout(() => {
            meterFill.style.width = '100%';
        }, 1000);
    }
});
