const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const attemptsCounter = document.getElementById('attempts-counter');
const counterSpan = document.getElementById('counter');

let attempts = 0;
let yesGrowth = 1;

// Cuando hace clic en "Sí"
yesBtn.addEventListener('click', function() {
    // Animación de celebración antes de redirigir
    document.querySelector('.card').style.transform = 'scale(0.95)';
    document.body.style.background = 'linear-gradient(135deg, #ff6b9d, #e91e63)';
    
    setTimeout(() => {
        window.location.href = 'dedicatoria.html';
    }, 400);
});

// Posicionar el botón "No" inicialmente al lado del "Sí"
function positionNoButtonInitially() {
    const yesRect = yesBtn.getBoundingClientRect();
    noBtn.style.left = (yesRect.right + 20) + 'px';
    noBtn.style.top = yesRect.top + 'px';
}

// Llamar al cargar la página
window.addEventListener('load', positionNoButtonInitially);
window.addEventListener('resize', positionNoButtonInitially);

// Cuando intenta hacer clic en "No" (hover y click)
noBtn.addEventListener('mouseover', function() {
    moveButtonRandomly();
});

noBtn.addEventListener('click', function(e) {
    e.preventDefault();
    moveButtonRandomly();
});

// También en dispositivos táctiles
noBtn.addEventListener('touchstart', function(e) {
    e.preventDefault();
    moveButtonRandomly();
});

// Función para mover el botón a cualquier parte de la pantalla
function moveButtonRandomly() {
    attempts++;
    counterSpan.textContent = attempts;
    
    // Mostrar el contador después del primer intento
    if (attempts === 1) {
        attemptsCounter.classList.add('show');
    }
    
    // Obtener dimensiones de la ventana
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    
    // Obtener dimensiones del botón
    const btnRect = noBtn.getBoundingClientRect();
    const btnWidth = btnRect.width;
    const btnHeight = btnRect.height;
    
    // Calcular posiciones válidas (con margen de seguridad)
    const margin = 20;
    const maxX = windowWidth - btnWidth - margin;
    const maxY = windowHeight - btnHeight - margin;
    
    // Generar posición aleatoria
    let newX = Math.random() * maxX;
    let newY = Math.random() * maxY;
    
    // Asegurar que esté dentro de los límites
    newX = Math.max(margin, Math.min(maxX, newX));
    newY = Math.max(margin, Math.min(maxY, newY));
    
    // Aplicar nueva posición
    noBtn.style.left = newX + 'px';
    noBtn.style.top = newY + 'px';
    
    // Cambiar el texto del botón ocasionalmente
    const messages = [
        'No...',
        '¿Segura? 🤔',
        'Piénsalo mejor 💭',
        'Dale otra vez 🔄',
        'Intenta de nuevo 😊',
        'Esa no es 🙅',
        '¿En serio? 😢',
        'Recapacita 💕',
        'Vamos... 🥺',
        '¿Por qué no? 💔',
        'Una más vez 🎯',
        'No me hagas esto 😭',
        'Por favor... 🙏',
        'Di que sí 💖'
    ];
    
    noBtn.textContent = messages[Math.floor(Math.random() * messages.length)];
    
    // Añadir un pequeño efecto de rotación
    const randomRotation = (Math.random() - 0.5) * 30; // Entre -15 y 15 grados
    noBtn.style.transform = `rotate(${randomRotation}deg)`;
    
    // Cada 3 intentos, hacer el botón "Sí" más grande
    if (attempts % 3 === 0 && yesGrowth < 1.5) {
        yesGrowth += 0.15;
        yesBtn.style.transform = `scale(${yesGrowth})`;
    }
    
    // Cambiar color del botón "No" según los intentos
    if (attempts > 5) {
        noBtn.style.background = '#ffebee';
        noBtn.style.color = '#c62828';
    }
    if (attempts > 10) {
        noBtn.style.background = '#ffcdd2';
        noBtn.style.color = '#b71c1c';
        noBtn.style.fontSize = '0.9em';
    }
}

// Hacer que el botón "Sí" pulse constantemente
setInterval(() => {
    if (yesGrowth < 1.8) {
        yesGrowth += 0.005;
        yesBtn.style.transform = `scale(${yesGrowth})`;
    }
}, 200);

// Efecto de partículas cuando pasa el mouse sobre "Sí"
yesBtn.addEventListener('mouseover', function() {
    createHeartParticles(yesBtn);
});

function createHeartParticles(button) {
    const rect = button.getBoundingClientRect();
    const hearts = ['💕', '💖', '💗', '💓', '💝'];
    
    for (let i = 0; i < 5; i++) {
        const heart = document.createElement('div');
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.position = 'fixed';
        heart.style.left = (rect.left + rect.width / 2 - 10) + 'px';
        heart.style.top = rect.top + 'px';
        heart.style.fontSize = '20px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '9999';
        heart.style.animation = 'floatUpParticle 1s ease-out forwards';
        heart.style.animationDelay = (i * 0.1) + 's';
        
        document.body.appendChild(heart);
        
        // Eliminar después de la animación
        setTimeout(() => {
            heart.remove();
        }, 1000);
    }
}

// Añadir animación CSS para las partículas
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUpParticle {
        0% {
            transform: translateY(0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translateY(-100px) translateX(${Math.random() * 60 - 30}px) scale(0.5);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
