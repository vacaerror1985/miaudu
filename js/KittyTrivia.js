// Variables del juego
let currentQuestion = 0;
let score = 0;
let streak = 0;
let maxStreak = 0;
let correctAnswersCount = 0;
let questions = [];
let gameActive = false;

// Base de preguntas de trivia
const questionBank = [
    {
        question: "What is the opposite of 'hot'?",
        options: ["Cold", "Warm", "Cool", "Freezing"],
        correct: 0,
        explanation: "The opposite of hot is cold."
    },
    {
        question: "Complete: I ___ a student.",
        options: ["am", "is", "are", "be"],
        correct: 0,
        explanation: "We use 'am' with 'I'."
    },
    {
        question: "Which one is a color?",
        options: ["Table", "Blue", "Happy", "Run"],
        correct: 1,
        explanation: "Blue is a color."
    },
    {
        question: "What is the plural of 'child'?",
        options: ["Childs", "Children", "Childes", "Child"],
        correct: 1,
        explanation: "The plural of child is children."
    },
    {
        question: "Choose the correct sentence:",
        options: ["She go to school", "She goes to school", "She going to school", "She is goes to school"],
        correct: 1,
        explanation: "We use 'goes' with he/she/it."
    },
    {
        question: "What does 'cat' mean in Spanish?",
        options: ["Perro", "Pájaro", "Gato", "Pez"],
        correct: 2,
        explanation: "Cat means 'gato' in Spanish."
    },
    {
        question: "Which is NOT a fruit?",
        options: ["Apple", "Banana", "Carrot", "Orange"],
        correct: 2,
        explanation: "Carrot is a vegetable, not a fruit."
    },
    {
        question: "Complete: They ___ playing soccer.",
        options: ["is", "am", "are", "be"],
        correct: 2,
        explanation: "We use 'are' with 'they'."
    },
    {
        question: "What is the past tense of 'go'?",
        options: ["Goed", "Going", "Went", "Goes"],
        correct: 2,
        explanation: "The past tense of go is went."
    },
    {
        question: "Which word means 'big'?",
        options: ["Small", "Tiny", "Large", "Little"],
        correct: 2,
        explanation: "Large means big."
    },
    {
        question: "How do you say 'Hola' in English?",
        options: ["Goodbye", "Thanks", "Hello", "Sorry"],
        correct: 2,
        explanation: "Hello is the greeting in English."
    },
    {
        question: "What is the opposite of 'happy'?",
        options: ["Joyful", "Glad", "Sad", "Excited"],
        correct: 2,
        explanation: "The opposite of happy is sad."
    },
    {
        question: "Complete: The book is ___ the table.",
        options: ["in", "at", "on", "to"],
        correct: 2,
        explanation: "We use 'on' for surfaces like tables."
    },
    {
        question: "Which is a verb?",
        options: ["Red", "Book", "Run", "Happy"],
        correct: 2,
        explanation: "Run is an action, so it's a verb."
    },
    {
        question: "What comes after Monday?",
        options: ["Sunday", "Wednesday", "Tuesday", "Thursday"],
        correct: 2,
        explanation: "Tuesday comes after Monday."
    },
    {
        question: "Complete: She ___ a teacher.",
        options: ["am", "are", "is", "be"],
        correct: 2,
        explanation: "We use 'is' with he/she/it."
    },
    {
        question: "Which is NOT an animal?",
        options: ["Dog", "Cat", "Chair", "Bird"],
        correct: 2,
        explanation: "Chair is an object, not an animal."
    },
    {
        question: "What does 'book' mean in Spanish?",
        options: ["Mesa", "Silla", "Libro", "Puerta"],
        correct: 2,
        explanation: "Book means 'libro' in Spanish."
    }
];

// Inicializar juego
function initGame() {
    currentQuestion = 0;
    score = 0;
    streak = 0;
    maxStreak = 0;
    correctAnswersCount = 0;
    gameActive = false;
    
    questions = shuffleArray([...questionBank]).slice(0, 15);
    
    updateDisplay();
    updateCatPosition();
    
    document.getElementById('questionText').textContent = 'Presiona "Comenzar" para iniciar';
    document.getElementById('optionsContainer').innerHTML = '';
    document.getElementById('feedback').classList.remove('show');
    document.getElementById('startBtn').style.display = 'block';
    document.getElementById('nextBtn').style.display = 'none';
}

function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

function updateDisplay() {
    document.getElementById('questionNumber').textContent = `${currentQuestion + 1}/15`;
    document.getElementById('score').textContent = score;
    document.getElementById('streak').textContent = `🔥 ${streak}`;
}

function startGame() {
    gameActive = true;
    document.getElementById('startBtn').style.display = 'none';
    loadQuestion();
}

function loadQuestion() {
    if (currentQuestion >= questions.length) {
        endGame();
        return;
    }
    
    const question = questions[currentQuestion];
    
    document.getElementById('questionText').textContent = question.question;
    document.getElementById('feedback').classList.remove('show');
    
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option;
        button.onclick = () => selectAnswer(index);
        optionsContainer.appendChild(button);
    });
    
    updateDisplay();
}

function selectAnswer(selectedIndex) {
    if (!gameActive) return;
    
    const question = questions[currentQuestion];
    const optionButtons = document.querySelectorAll('.option-btn');
    const feedback = document.getElementById('feedback');
    
    optionButtons.forEach(btn => btn.classList.add('disabled'));
    
    if (selectedIndex === question.correct) {
        optionButtons[selectedIndex].classList.add('correct');
        feedback.className = 'feedback correct show';
        feedback.textContent = '✅ ¡Correcto! ' + question.explanation;
        
        const points = 10 + (streak * 2);
        score += points;
        correctAnswersCount++;
        streak++;
        
        if (streak > maxStreak) {
            maxStreak = streak;
        }
        
        moveCatUp();
        
    } else {
        optionButtons[selectedIndex].classList.add('incorrect');
        optionButtons[question.correct].classList.add('correct');
        feedback.className = 'feedback incorrect show';
        feedback.textContent = '❌ Incorrecto. ' + question.explanation;
        
        streak = 0;
    }
    
    updateDisplay();
    document.getElementById('nextBtn').style.display = 'block';
}

function nextQuestion() {
    currentQuestion++;
    document.getElementById('nextBtn').style.display = 'none';
    
    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        endGame();
    }
}

function moveCatUp() {
    const cat = document.getElementById('catCharacter');
    const steps = document.querySelectorAll('.step');
    
    const stepIndex = Math.min(Math.floor(correctAnswersCount * 10 / 15), 9);
    
    if (stepIndex < steps.length) {
        const step = steps[stepIndex];
        const stepRect = step.getBoundingClientRect();
        const ladderRect = document.querySelector('.cat-ladder').getBoundingClientRect();
        
        const newBottom = ladderRect.height - (stepRect.top - ladderRect.top) - 20;
        const newLeft = stepRect.left - ladderRect.left;
        
        cat.style.bottom = newBottom + 'px';
        cat.style.left = newLeft + 'px';
    }
}

function updateCatPosition() {
    const cat = document.getElementById('catCharacter');
    cat.style.bottom = '20px';
    cat.style.left = '40px';
}

function endGame() {
    gameActive = false;
    
    const accuracy = Math.round((correctAnswersCount / 15) * 100);
    
    document.getElementById('finalScore').textContent = score;
    document.getElementById('correctAnswers').textContent = `${correctAnswersCount}/15`;
    document.getElementById('maxStreak').textContent = maxStreak;
    document.getElementById('accuracy').textContent = accuracy + '%';
    
    let message = '';
    let catEmoji = '😺';
    
    if (accuracy >= 90) {
        message = '🌟 ¡EXCELENTE! ¡Eres un maestro del inglés!';
        catEmoji = '😻🎉😻';
    } else if (accuracy >= 70) {
        message = '👏 ¡MUY BIEN! ¡Vas por buen camino!';
        catEmoji = '😸🎉😸';
    } else if (accuracy >= 50) {
        message = '👍 ¡BUEN TRABAJO! ¡Sigue practicando!';
        catEmoji = '😺👍😺';
    } else {
        message = '💪 ¡No te rindas! ¡La práctica hace al maestro!';
        catEmoji = '😿💪😿';
    }
    
    document.getElementById('performanceMessage').textContent = message;
    document.getElementById('catCelebration').textContent = catEmoji;
    
    const modal = document.getElementById('resultsModal');
    modal.classList.add('show');
}

function restartGame() {
    const modal = document.getElementById('resultsModal');
    modal.classList.remove('show');
    initGame();
}

function goBack() {
    if (gameActive) {
        if (!confirm('¿Quieres salir? Perderás tu progreso actual.')) {
            return;
        }
    }
    window.history.back();
}

window.addEventListener('load', initGame);