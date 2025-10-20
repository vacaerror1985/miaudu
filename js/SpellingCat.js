// Variables del juego
let currentWord = 0;
let score = 0;
let streak = 0;
let maxStreak = 0;
let correctWordsCount = 0;
let timer = 30;
let timerInterval;
let gameActive = false;
let hintsUsed = 0;

// Banco de palabras para deletrear
const words = [
    { word: "cat", hint: "Animal felino: C_T" },
    { word: "dog", hint: "Mascota que ladra: D_G" },
    { word: "book", hint: "Para leer: B_ _K" },
    { word: "house", hint: "Lugar donde vives: H_ _SE" },
    { word: "water", hint: "Líquido para beber: W_T_R" },
    { word: "friend", hint: "Amigo: FR_ _ND" },
    { word: "school", hint: "Lugar de estudio: SC_ _ _L" },
    { word: "happy", hint: "Feliz: H_PP_" },
    { word: "family", hint: "Familia: F_M_LY" },
    { word: "apple", hint: "Fruta roja: _PPL_" },
    { word: "music", hint: "Sonidos y canciones: M_S_C" },
    { word: "teacher", hint: "Profesor: T_ _CH_R" },
    { word: "kitchen", hint: "Cocina: K_TCH_N" },
    { word: "window", hint: "Ventana: W_ND_W" },
    { word: "computer", hint: "Computadora: C_MP_T_R" }
];

// Inicializar juego
function initGame() {
    currentWord = 0;
    score = 0;
    streak = 0;
    maxStreak = 0;
    correctWordsCount = 0;
    timer = 30;
    gameActive = false;
    hintsUsed = 0;
    
    clearInterval(timerInterval);
    
    updateDisplay();
    document.getElementById('spellingInput').value = '';
    document.getElementById('spellingInput').disabled = true;
    document.getElementById('feedback').classList.remove('show');
    document.getElementById('wordDisplay').textContent = '_ _ _ _ _';
    document.getElementById('catSpeech').textContent = '¡Presiona "Escuchar" para comenzar!';
    document.getElementById('startGameBtn').style.display = 'block';
    document.getElementById('listenBtn').disabled = false;
}

// Actualizar display
function updateDisplay() {
    document.getElementById('wordNumber').textContent = `${currentWord + 1}/15`;
    document.getElementById('score').textContent = score;
    document.getElementById('streak').textContent = `🔥 ${streak}`;
    document.getElementById('timer').textContent = timer;
}

// Iniciar juego
function startGame() {
    gameActive = true;
    document.getElementById('startGameBtn').style.display = 'none';
    document.getElementById('spellingInput').disabled = false;
    document.getElementById('catSpeech').textContent = '¡Escucha la palabra y escríbela correctamente!';
    loadWord();
}

// Cargar palabra
function loadWord() {
    if (currentWord >= words.length) {
        endGame();
        return;
    }
    
    timer = 30;
    hintsUsed = 0;
    updateDisplay();
    
    const word = words[currentWord].word;
    const blanks = '_ '.repeat(word.length).trim();
    document.getElementById('wordDisplay').textContent = blanks;
    document.getElementById('spellingInput').value = '';
    document.getElementById('spellingInput').classList.remove('correct', 'incorrect');
    document.getElementById('feedback').classList.remove('show');
    document.getElementById('listenBtn').disabled = false;
    
    // Iniciar temporizador
    clearInterval(timerInterval);
    timerInterval = setInterval(updateTimer, 1000);
}

// Actualizar temporizador
function updateTimer() {
    timer--;
    updateDisplay();
    
    if (timer <= 0) {
        clearInterval(timerInterval);
        showCatMessage('⏰ ¡Se acabó el tiempo! La palabra era: ' + words[currentWord].word.toUpperCase());
        streak = 0;
        setTimeout(() => {
            currentWord++;
            loadWord();
        }, 2500);
    } else if (timer <= 10) {
        document.getElementById('timer').style.color = '#ef4444';
    }
}

// Reproducir palabra (simulado con texto a voz)
function playWord() {
    if (!gameActive) return;
    
    const word = words[currentWord].word;
    
    // Intentar usar Web Speech API si está disponible
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(word);
        utterance.lang = 'en-US';
        utterance.rate = 0.8;
        speechSynthesis.speak(utterance);
    }
    
    // Mostrar mensaje visual SIN mostrar la palabra
    showCatMessage('🔊 Escucha atentamente la palabra...');
    
    // Deshabilitar botón temporalmente
    document.getElementById('listenBtn').disabled = true;
    setTimeout(() => {
        document.getElementById('listenBtn').disabled = false;
        showCatMessage('¡Escribe la palabra que escuchaste!');
    }, 1500);
}

// Verificar ortografía
function checkSpelling() {
    if (!gameActive) return;
    
    const input = document.getElementById('spellingInput').value.trim().toLowerCase();
    const correctWord = words[currentWord].word.toLowerCase();
    const feedback = document.getElementById('feedback');
    const inputField = document.getElementById('spellingInput');
    
    if (input === '') {
        showCatMessage('❌ ¡Debes escribir algo primero!');
        return;
    }
    
    clearInterval(timerInterval);
    
    if (input === correctWord) {
        // Correcto
        inputField.classList.add('correct');
        feedback.className = 'feedback correct show';
        feedback.textContent = '✅ ¡PERFECTO! Ortografía correcta.';
        
        const points = 20 + (timer * 2) - (hintsUsed * 5);
        score += Math.max(points, 10);
        correctWordsCount++;
        streak++;
        
        if (streak > maxStreak) {
            maxStreak = streak;
        }
        
        showCatMessage('🎉 ¡Excelente! ¡Sigue así!');
        
    } else {
        // Incorrecto
        inputField.classList.add('incorrect');
        feedback.className = 'feedback incorrect show';
        feedback.textContent = `❌ Incorrecto. La palabra correcta era: ${correctWord.toUpperCase()}`;
        
        streak = 0;
        showCatMessage('💪 ¡No te preocupes! ¡Sigue intentando!');
    }
    
    updateDisplay();
    
    // Siguiente palabra
    setTimeout(() => {
        currentWord++;
        loadWord();
    }, 2500);
}

// Mostrar pista
function showHint() {
    if (!gameActive) return;
    
    const hint = words[currentWord].hint;
    showCatMessage(`💡 PISTA: ${hint}`);
    
    hintsUsed++;
    score = Math.max(0, score - 5);
    updateDisplay();
}

// Saltar palabra
function skipWord() {
    if (!gameActive) return;
    
    if (confirm('¿Estás seguro de que quieres saltar esta palabra? No ganarás puntos.')) {
        clearInterval(timerInterval);
        showCatMessage('⏭️ Palabra saltada: ' + words[currentWord].word.toUpperCase());
        streak = 0;
        
        setTimeout(() => {
            currentWord++;
            loadWord();
        }, 2000);
    }
}

// Mostrar mensaje del gato
function showCatMessage(message) {
    const catSpeech = document.getElementById('catSpeech');
    catSpeech.textContent = message;
    
    // Animación
    catSpeech.style.transform = 'scale(1.05)';
    setTimeout(() => {
        catSpeech.style.transform = 'scale(1)';
    }, 300);
}

// Permitir verificar con Enter
document.getElementById('spellingInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        checkSpelling();
    }
});

// Finalizar juego
function endGame() {
    gameActive = false;
    clearInterval(timerInterval);
    
    const accuracy = Math.round((correctWordsCount / words.length) * 100);
    
    document.getElementById('finalScore').textContent = score;
    document.getElementById('correctWords').textContent = `${correctWordsCount}/${words.length}`;
    document.getElementById('maxStreak').textContent = maxStreak;
    document.getElementById('accuracy').textContent = accuracy + '%';
    
    // Mensaje de rendimiento
    let message = '';
    
    if (accuracy >= 90) {
        message = '🌟 ¡INCREÍBLE! ¡Eres un experto en ortografía!';
    } else if (accuracy >= 70) {
        message = '👏 ¡EXCELENTE! ¡Tu ortografía es muy buena!';
    } else if (accuracy >= 50) {
        message = '👍 ¡BUEN TRABAJO! ¡Sigue practicando!';
    } else {
        message = '💪 ¡No te rindas! ¡La práctica mejora la ortografía!';
    }
    
    document.getElementById('performanceMessage').textContent = message;
    
    const modal = document.getElementById('resultsModal');
    modal.classList.add('show');
}

// Reiniciar juego
function restartGame() {
    const modal = document.getElementById('resultsModal');
    modal.classList.remove('show');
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

// Inicializar cuando carga la página
window.addEventListener('load', initGame);