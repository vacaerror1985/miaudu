// Variables del juego
let currentLevel = 0;
let score = 0;
let lives = 3;
let gems = 0;
let levelsCompleted = [];
let gameActive = false;

// Desafíos de vocabulario avanzado
const challenges = [
    {
        type: "Synonym",
        question: "What is a synonym for 'HAPPY'?",
        options: ["Sad", "Joyful", "Angry", "Tired"],
        correct: 1,
        explanation: "Joyful means the same as happy."
    },
    {
        type: "Antonym",
        question: "What is the opposite of 'ANCIENT'?",
        options: ["Old", "Modern", "Historic", "Past"],
        correct: 1,
        explanation: "Modern is the opposite of ancient."
    },
    {
        type: "Definition",
        question: "What does 'ENORMOUS' mean?",
        options: ["Very small", "Very big", "Very fast", "Very slow"],
        correct: 1,
        explanation: "Enormous means very big or huge."
    },
    {
        type: "Vocabulary",
        question: "A 'LIBRARY' is a place where you...",
        options: ["Buy food", "Borrow books", "Play sports", "Watch movies"],
        correct: 1,
        explanation: "A library is where you borrow books."
    },
    {
        type: "Synonym",
        question: "What is a synonym for 'INTELLIGENT'?",
        options: ["Dumb", "Smart", "Lazy", "Weak"],
        correct: 1,
        explanation: "Smart means the same as intelligent."
    },
    {
        type: "Phrasal Verb",
        question: "'Give up' means to...",
        options: ["Start something", "Quit or stop trying", "Continue", "Help someone"],
        correct: 1,
        explanation: "Give up means to quit or stop trying."
    },
    {
        type: "Idiom",
        question: "'Break the ice' means to...",
        options: ["Freeze water", "Start a conversation", "Break something", "Feel cold"],
        correct: 1,
        explanation: "Break the ice means to start a conversation in a social situation."
    },
    {
        type: "Antonym",
        question: "What is the opposite of 'GENEROUS'?",
        options: ["Kind", "Selfish", "Happy", "Brave"],
        correct: 1,
        explanation: "Selfish is the opposite of generous."
    },
    {
        type: "Advanced Vocabulary",
        question: "If something is 'TRANSPARENT', it is...",
        options: ["Solid", "See-through", "Heavy", "Colorful"],
        correct: 1,
        explanation: "Transparent means you can see through it."
    },
    {
        type: "Collocations",
        question: "Which word goes with 'MAKE'?",
        options: ["A mistake", "Homework", "Breakfast", "All of them"],
        correct: 3,
        explanation: "We can make a mistake, make homework (do), and make breakfast."
    }
];

// Inicializar juego
function initGame() {
    currentLevel = 0;
    score = 0;
    lives = 3;
    gems = 0;
    levelsCompleted = [];
    gameActive = false;
    
    updateDisplay();
    createLevelMap();
    
    document.getElementById('challengeArea').style.display = 'none';
    document.getElementById('startQuestBtn').style.display = 'block';
}

// Actualizar display
function updateDisplay() {
    document.getElementById('currentLevel').textContent = currentLevel + 1;
    document.getElementById('score').textContent = score;
    document.getElementById('gems').textContent = `💎 ${gems}`;
    
    const heartsDisplay = '💚'.repeat(lives) + '🖤'.repeat(3 - lives);
    document.getElementById('lives').textContent = heartsDisplay;
}

// Crear mapa de niveles
function createLevelMap() {
    const pathContainer = document.getElementById('pathContainer');
    pathContainer.innerHTML = '';
    
    for (let i = 0; i < 10; i++) {
        const levelNode = document.createElement('div');
        levelNode.className = 'level-node';
        
        if (i < currentLevel) {
            levelNode.classList.add('completed');
        } else if (i === currentLevel) {
            levelNode.classList.add('active');
        } else {
            levelNode.classList.add('locked');
        }
        
        levelNode.innerHTML = `
            <div class="level-number">${i + 1}</div>
        `;
        
        if (i === currentLevel && gameActive) {
            levelNode.onclick = () => loadChallenge(i);
        }
        
        pathContainer.appendChild(levelNode);
    }
    
    moveCatToLevel(currentLevel);
}

// Mover gatito al nivel
function moveCatToLevel(level) {
    const cat = document.getElementById('catExplorer');
    const nodes = document.querySelectorAll('.level-node');
    
    if (nodes[level]) {
        const nodeRect = nodes[level].getBoundingClientRect();
        const mapRect = document.getElementById('adventureMap').getBoundingClientRect();
        
        cat.style.left = (nodeRect.left - mapRect.left) + 'px';
        cat.style.top = (nodeRect.top - mapRect.top - 40) + 'px';
    }
}

// Iniciar aventura
function startQuest() {
    gameActive = true;
    document.getElementById('startQuestBtn').style.display = 'none';
    createLevelMap();
    loadChallenge(0);
}

// Cargar desafío
function loadChallenge(level) {
    if (level >= challenges.length) {
        victoryGame();
        return;
    }
    
    const challenge = challenges[level];
    
    document.getElementById('challengeArea').style.display = 'block';
    document.getElementById('challengeTitle').textContent = `Nivel ${level + 1}: ${challenge.type}`;
    document.getElementById('challengeType').textContent = challenge.type.toUpperCase();
    document.getElementById('challengeContent').textContent = challenge.question;
    document.getElementById('challengeFeedback').classList.remove('show');
    document.getElementById('nextLevelBtn').style.display = 'none';
    
    const optionsContainer = document.getElementById('challengeOptions');
    optionsContainer.innerHTML = '';
    
    challenge.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option;
        button.onclick = () => selectAnswer(index);
        optionsContainer.appendChild(button);
    });
    
    updateDisplay();
}

// Seleccionar respuesta
function selectAnswer(selectedIndex) {
    const challenge = challenges[currentLevel];
    const optionButtons = document.querySelectorAll('.option-btn');
    const feedback = document.getElementById('challengeFeedback');
    
    optionButtons.forEach(btn => btn.classList.add('disabled'));
    
    if (selectedIndex === challenge.correct) {
        optionButtons[selectedIndex].classList.add('correct');
        feedback.className = 'challenge-feedback correct show';
        feedback.textContent = '✅ ¡Correcto! ' + challenge.explanation;
        
        score += 50;
        gems += 1;
        levelsCompleted.push(currentLevel);
        
        document.getElementById('nextLevelBtn').style.display = 'block';
        
    } else {
        optionButtons[selectedIndex].classList.add('incorrect');
        optionButtons[challenge.correct].classList.add('correct');
        feedback.className = 'challenge-feedback incorrect show';
        feedback.textContent = '❌ Incorrecto. ' + challenge.explanation;
        
        lives--;
        
        if (lives <= 0) {
            setTimeout(gameOver, 1500);
        } else {
            document.getElementById('nextLevelBtn').style.display = 'block';
        }
    }
    
    updateDisplay();
}

// Siguiente nivel
function nextLevel() {
    currentLevel++;
    
    if (currentLevel >= challenges.length) {
        victoryGame();
        return;
    }
    
    createLevelMap();
    loadChallenge(currentLevel);
}

// Game Over
function gameOver() {
    gameActive = false;
    
    document.getElementById('finalScore').textContent = score;
    document.getElementById('finalLevel').textContent = currentLevel + 1;
    document.getElementById('finalGems').textContent = gems;
    
    const modal = document.getElementById('gameOverModal');
    modal.classList.add('show');
}

// Victoria
function victoryGame() {
    gameActive = false;
    
    document.getElementById('victoryScore').textContent = score;
    document.getElementById('victoryGems').textContent = gems;
    
    const modal = document.getElementById('victoryModal');
    modal.classList.add('show');
}

// Reiniciar juego
function restartGame() {
    document.getElementById('gameOverModal').classList.remove('show');
    document.getElementById('victoryModal').classList.remove('show');
    initGame();
}

// Volver al menú
function goBack() {
    if (gameActive) {
        if (!confirm('¿Quieres salir? Perderás tu progreso actual.')) {
            return;
        }
    }
    window.history.back();
}

window.addEventListener('load', initGame);