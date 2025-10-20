// Variables del juego
let score = 0;
let lives = 3;
let level = 1;
let gameActive = false;
let gamePaused = false;
let catPosition = 50; // Posición en porcentaje
let fallingWords = [];
let gameInterval;
let spawnInterval;
let currentCategory = 'animals';
let totalCaught = 0;

// Vocabulario organizado por categorías
const vocabulary = {
    animals: {
        instruction: 'Atrapa las palabras de ANIMALES',
        correct: ['CAT', 'DOG', 'BIRD', 'FISH', 'LION', 'TIGER', 'BEAR', 'ELEPHANT'],
        incorrect: ['APPLE', 'BOOK', 'CAR', 'HOUSE', 'TREE', 'BALL']
    },
    colors: {
        instruction: 'Atrapa las palabras de COLORES',
        correct: ['RED', 'BLUE', 'GREEN', 'YELLOW', 'BLACK', 'WHITE', 'PINK', 'ORANGE'],
        incorrect: ['TABLE', 'CHAIR', 'DOOR', 'WINDOW', 'CLOCK', 'PHONE']
    },
    food: {
        instruction: 'Atrapa las palabras de COMIDA',
        correct: ['APPLE', 'BREAD', 'MILK', 'CHEESE', 'MEAT', 'RICE', 'PASTA', 'FISH'],
        incorrect: ['DESK', 'PEN', 'BOOK', 'BAG', 'SHOE', 'HAT']
    }
};

// Inicializar juego
function initGame() {
    score = 0;
    lives = 3;
    level = 1;
    catPosition = 50;
    fallingWords = [];
    gameActive = false;
    gamePaused = false;
    totalCaught = 0;
    
    updateDisplay();
    clearFallingWords();
    updateCatPosition();
    
    document.getElementById('startBtn').disabled = false;
    document.getElementById('startBtn').textContent = '▶️ Comenzar';
}

// Actualizar display
function updateDisplay() {
    document.getElementById('score').textContent = score;
    document.getElementById('level').textContent = level;
    
    const heartsDisplay = '❤️'.repeat(lives) + '🖤'.repeat(3 - lives);
    document.getElementById('lives').textContent = heartsDisplay;
    
    // Cambiar categoría según nivel
    if (level <= 3) {
        currentCategory = 'animals';
    } else if (level <= 6) {
        currentCategory = 'colors';
    } else {
        currentCategory = 'food';
    }
    
    document.getElementById('instruction').textContent = 
        vocabulary[currentCategory].instruction;
}

// Iniciar juego
function startGame() {
    if (gameActive) return;
    
    gameActive = true;
    gamePaused = false;
    document.getElementById('startBtn').disabled = true;
    document.getElementById('startBtn').textContent = '🎮 Jugando...';
    
    // Iniciar generación de palabras
    const spawnRate = Math.max(1500 - (level * 100), 800);
    spawnInterval = setInterval(spawnWord, spawnRate);
    
    // Iniciar actualización del juego
    gameInterval = setInterval(updateGame, 50);
}

// Pausar juego
function pauseGame() {
    if (!gameActive) return;
    
    gamePaused = !gamePaused;
    
    if (gamePaused) {
        clearInterval(spawnInterval);
        clearInterval(gameInterval);
        document.getElementById('startBtn').textContent = '▶️ Continuar';
        document.getElementById('startBtn').disabled = false;
    } else {
        startGame();
    }
}

// Generar palabra que cae
function spawnWord() {
    if (!gameActive || gamePaused) return;
    
    const gameArea = document.getElementById('gameArea');
    const wordElement = document.createElement('div');
    
    // Decidir si es correcta o incorrecta (70% correcta, 30% incorrecta)
    const isCorrect = Math.random() < 0.7;
    const category = vocabulary[currentCategory];
    const wordList = isCorrect ? category.correct : category.incorrect;
    const word = wordList[Math.floor(Math.random() * wordList.length)];
    
    // Posición aleatoria
    const leftPosition = Math.random() * 80 + 10; // Entre 10% y 90%
    
    wordElement.className = `falling-word ${isCorrect ? 'word-correct' : 'word-incorrect'}`;
    wordElement.textContent = word;
    wordElement.style.left = leftPosition + '%';
    
    // Velocidad aumenta con el nivel
    const fallDuration = Math.max(5 - (level * 0.3), 2);
    wordElement.style.animationDuration = fallDuration + 's';
    
    gameArea.appendChild(wordElement);
    
    const wordData = {
        element: wordElement,
        isCorrect: isCorrect,
        leftPosition: leftPosition,
        word: word
    };
    
    fallingWords.push(wordData);
    
    // Click en la palabra
    wordElement.addEventListener('click', () => catchWord(wordData));
}

// Actualizar juego (verificar colisiones)
function updateGame() {
    if (!gameActive || gamePaused) return;
    
    const catElement = document.getElementById('cat');
    const catRect = catElement.getBoundingClientRect();
    
    fallingWords.forEach((wordData, index) => {
        const wordRect = wordData.element.getBoundingClientRect();
        
        // Verificar si la palabra llegó al suelo
        if (wordRect.bottom >= window.innerHeight - 100) {
            if (wordData.isCorrect) {
                // Perdió una vida por no atrapar palabra correcta
                loseLife();
            }
            removeWord(index);
        }
    });
}

// Atrapar palabra
function catchWord(wordData) {
    if (!gameActive || gamePaused) return;
    
    const catElement = document.getElementById('cat');
    const catRect = catElement.getBoundingClientRect();
    const wordRect = wordData.element.getBoundingClientRect();
    
    // Verificar si está cerca del gato
    const distance = Math.abs(wordRect.left - catRect.left);
    
    if (distance < 100) {
        if (wordData.isCorrect) {
            // ¡Palabra correcta atrapada!
            score += 10;
            totalCaught++;
            showCatchEffect(wordRect.left, wordRect.top, '✅ +10');
            
            // Subir de nivel cada 50 puntos
            if (score % 50 === 0) {
                levelUp();
            }
        } else {
            // Palabra incorrecta atrapada
            score = Math.max(0, score - 5);
            showCatchEffect(wordRect.left, wordRect.top, '❌ -5');
        }
        
        updateDisplay();
        const index = fallingWords.indexOf(wordData);
        removeWord(index);
    }
}

// Mostrar efecto de captura
function showCatchEffect(x, y, text) {
    const effect = document.createElement('div');
    effect.className = 'catch-effect';
    effect.textContent = text;
    effect.style.left = x + 'px';
    effect.style.top = y + 'px';
    document.body.appendChild(effect);
    
    setTimeout(() => effect.remove(), 1000);
}

// Remover palabra
function removeWord(index) {
    if (index >= 0 && index < fallingWords.length) {
        fallingWords[index].element.remove();
        fallingWords.splice(index, 1);
    }
}

// Limpiar todas las palabras
function clearFallingWords() {
    fallingWords.forEach(wordData => wordData.element.remove());
    fallingWords = [];
}

// Perder vida
function loseLife() {
    lives--;
    updateDisplay();
    
    if (lives <= 0) {
        gameOver();
    }
}

// Subir de nivel
function levelUp() {
    level++;
    updateDisplay();
    
    // Reiniciar intervalos con nueva velocidad
    clearInterval(spawnInterval);
    const spawnRate = Math.max(1500 - (level * 100), 800);
    spawnInterval = setInterval(spawnWord, spawnRate);
    
    // Mostrar notificación
    showCatchEffect(window.innerWidth / 2, 100, '🎉 LEVEL UP!');
}

// Mover gato a la izquierda
function moveCatLeft() {
    if (!gameActive || gamePaused) return;
    catPosition = Math.max(10, catPosition - 10);
    updateCatPosition();
}

// Mover gato a la derecha
function moveCatRight() {
    if (!gameActive || gamePaused) return;
    catPosition = Math.min(90, catPosition + 10);
    updateCatPosition();
}

// Actualizar posición del gato
function updateCatPosition() {
    const cat = document.getElementById('cat');
    cat.style.left = catPosition + '%';
}

// Controles de teclado
document.addEventListener('keydown', (e) => {
    if (!gameActive || gamePaused) return;
    
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        moveCatLeft();
    } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        moveCatRight();
    }
});

// Game Over
function gameOver() {
    gameActive = false;
    clearInterval(spawnInterval);
    clearInterval(gameInterval);
    
    document.getElementById('finalScore').textContent = score;
    document.getElementById('finalLevel').textContent = level;
    document.getElementById('totalCaught').textContent = totalCaught;
    
    const modal = document.getElementById('gameOverModal');
    modal.classList.add('show');
}

// Reiniciar juego
function restartGame() {
    const modal = document.getElementById('gameOverModal');
    modal.classList.remove('show');
    clearInterval(spawnInterval);
    clearInterval(gameInterval);
    clearFallingWords();
    initGame();
}

// Volver al menú
function goBack() {
    if (confirm('¿Quieres volver al menú principal?')) {
        window.history.back();
    }
}

// Inicializar cuando carga la página
window.addEventListener('load', initGame);