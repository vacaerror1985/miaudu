// Variables del juego
let currentSentence = 0;
let score = 0;
let timer = 0;
let timerInterval;
let correctSentencesCount = 0;
let hintsUsedCount = 0;
let currentWords = [];
let correctOrder = [];

// Banco de oraciones
const sentences = [
    {
        sentence: "I am a student",
        words: ["I", "am", "a", "student"],
        hint: "Yo soy un estudiante",
        translation: "Yo soy un estudiante"
    },
    {
        sentence: "The cat is black",
        words: ["The", "cat", "is", "black"],
        hint: "El gato es negro",
        translation: "El gato es negro"
    },
    {
        sentence: "She likes to read",
        words: ["She", "likes", "to", "read"],
        hint: "A ella le gusta leer",
        translation: "A ella le gusta leer"
    },
    {
        sentence: "We are happy today",
        words: ["We", "are", "happy", "today"],
        hint: "Nosotros estamos felices hoy",
        translation: "Nosotros estamos felices hoy"
    },
    {
        sentence: "He has a dog",
        words: ["He", "has", "a", "dog"],
        hint: "Él tiene un perro",
        translation: "Él tiene un perro"
    },
    {
        sentence: "They play soccer",
        words: ["They", "play", "soccer"],
        hint: "Ellos juegan fútbol",
        translation: "Ellos juegan fútbol"
    },
    {
        sentence: "My name is Tom",
        words: ["My", "name", "is", "Tom"],
        hint: "Mi nombre es Tom",
        translation: "Mi nombre es Tom"
    },
    {
        sentence: "The book is good",
        words: ["The", "book", "is", "good"],
        hint: "El libro es bueno",
        translation: "El libro es bueno"
    },
    {
        sentence: "I can swim fast",
        words: ["I", "can", "swim", "fast"],
        hint: "Yo puedo nadar rápido",
        translation: "Yo puedo nadar rápido"
    },
    {
        sentence: "She goes to school",
        words: ["She", "goes", "to", "school"],
        hint: "Ella va a la escuela",
        translation: "Ella va a la escuela"
    },
    {
        sentence: "We love our family",
        words: ["We", "love", "our", "family"],
        hint: "Nosotros amamos a nuestra familia",
        translation: "Nosotros amamos a nuestra familia"
    },
    {
        sentence: "The sun is bright",
        words: ["The", "sun", "is", "bright"],
        hint: "El sol es brillante",
        translation: "El sol es brillante"
    }
];

// Inicializar juego
function initGame() {
    currentSentence = 0;
    score = 0;
    timer = 0;
    correctSentencesCount = 0;
    hintsUsedCount = 0;
    
    clearInterval(timerInterval);
    timerInterval = setInterval(updateTimer, 1000);
    
    updateDisplay();
    loadSentence();
}

// Actualizar display
function updateDisplay() {
    document.getElementById('sentenceNumber').textContent = `${currentSentence + 1}/12`;
    document.getElementById('score').textContent = score;
}

// Actualizar temporizador
function updateTimer() {
    timer++;
    const minutes = Math.floor(timer / 60);
    const seconds = timer % 60;
    document.getElementById('timer').textContent = 
        `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// Cargar oración
function loadSentence() {
    if (currentSentence >= sentences.length) {
        endGame();
        return;
    }
    
    const sentence = sentences[currentSentence];
    correctOrder = [...sentence.words];
    
    // Mezclar palabras
    currentWords = shuffleArray([...sentence.words]);
    
    // Actualizar mensaje del gato
    document.getElementById('catMessage').textContent = 
        '¡Ordena las palabras para formar la oración!';
    
    // Limpiar zonas
    document.getElementById('sentenceZone').innerHTML = 
        '<div class="placeholder">Arrastra las palabras aquí...</div>';
    
    // Crear palabras arrastrables
    const wordsContainer = document.getElementById('wordsContainer');
    wordsContainer.innerHTML = '';
    
    currentWords.forEach((word, index) => {
        const wordChip = createWordChip(word, index);
        wordsContainer.appendChild(wordChip);
    });
    
    updateDisplay();
}

// Crear palabra arrastrable
function createWordChip(word, index) {
    const chip = document.createElement('div');
    chip.className = 'word-chip';
    chip.textContent = word;
    chip.draggable = true;
    chip.dataset.word = word;
    chip.dataset.index = index;
    
    // Eventos de arrastre
    chip.addEventListener('dragstart', handleDragStart);
    chip.addEventListener('dragend', handleDragEnd);
    
    return chip;
}

// Manejar inicio de arrastre
function handleDragStart(e) {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', e.target.innerHTML);
    e.dataTransfer.setData('word', e.target.dataset.word);
    e.target.classList.add('dragging');
}

// Manejar fin de arrastre
function handleDragEnd(e) {
    e.target.classList.remove('dragging');
}

// Configurar zona de soltar
const sentenceZone = document.getElementById('sentenceZone');
sentenceZone.addEventListener('dragover', handleDragOver);
sentenceZone.addEventListener('drop', handleDrop);
sentenceZone.addEventListener('dragleave', handleDragLeave);

function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    sentenceZone.classList.add('drag-over');
}

function handleDragLeave(e) {
    sentenceZone.classList.remove('drag-over');
}

function handleDrop(e) {
    e.preventDefault();
    sentenceZone.classList.remove('drag-over');
    
    const word = e.dataTransfer.getData('word');
    if (!word) return;
    
    // Remover placeholder si existe
    const placeholder = sentenceZone.querySelector('.placeholder');
    if (placeholder) {
        placeholder.remove();
    }
    
    // Encontrar y mover la palabra
    const wordChips = document.querySelectorAll('.word-chip');
    wordChips.forEach(chip => {
        if (chip.dataset.word === word && !chip.classList.contains('in-sentence')) {
            chip.classList.add('in-sentence');
            sentenceZone.appendChild(chip);
        }
    });
}

// Mezclar array
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// Verificar oración
function checkSentence() {
    const sentenceZone = document.getElementById('sentenceZone');
    const wordsInSentence = sentenceZone.querySelectorAll('.word-chip');
    
    if (wordsInSentence.length === 0) {
        showCatMessage('❌ ¡Debes arrastrar las palabras primero!');
        return;
    }
    
    if (wordsInSentence.length !== correctOrder.length) {
        showCatMessage('❌ ¡Faltan palabras! Arrastra todas las palabras.');
        return;
    }
    
    // Obtener orden actual
    const currentOrder = Array.from(wordsInSentence).map(chip => chip.dataset.word);
    
    // Verificar si es correcto
    const isCorrect = currentOrder.every((word, index) => word === correctOrder[index]);
    
    if (isCorrect) {
        // ¡Correcto!
        const points = 20 - (hintsUsedCount * 5);
        score += Math.max(points, 5);
        correctSentencesCount++;
        
        showCatMessage('✅ ¡PERFECTO! ¡Oración correcta!');
        
        // Animar palabras
        wordsInSentence.forEach((chip, index) => {
            setTimeout(() => {
                chip.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    chip.style.transform = 'scale(1)';
                }, 200);
            }, index * 100);
        });
        
        // Siguiente oración después de un momento
        setTimeout(() => {
            currentSentence++;
            hintsUsedCount = 0;
            loadSentence();
        }, 2000);
        
    } else {
        // Incorrecto
        score = Math.max(0, score - 5);
        showCatMessage('❌ No es correcto. ¡Inténtalo de nuevo!');
        
        // Sacudir palabras
        wordsInSentence.forEach(chip => {
            chip.style.animation = 'shake 0.5s ease';
            setTimeout(() => {
                chip.style.animation = '';
            }, 500);
        });
    }
    
    updateDisplay();
}

// Mostrar pista
function showHint() {
    const sentence = sentences[currentSentence];
    hintsUsedCount++;
    
    showCatMessage(`💡 PISTA: "${sentence.hint}"`);
    
    // Penalización por usar pista
    score = Math.max(0, score - 3);
    updateDisplay();
}

// Saltar oración
function skipSentence() {
    if (confirm('¿Estás seguro de que quieres saltar esta oración? No ganarás puntos.')) {
        currentSentence++;
        hintsUsedCount = 0;
        showCatMessage('⏭️ Oración saltada. ¡Intenta la siguiente!');
        
        setTimeout(() => {
            loadSentence();
        }, 1000);
    }
}

// Mostrar mensaje del gato
function showCatMessage(message) {
    const catMessage = document.getElementById('catMessage');
    catMessage.textContent = message;
    
    // Animar
    catMessage.style.transform = 'scale(1.1)';
    setTimeout(() => {
        catMessage.style.transform = 'scale(1)';
    }, 300);
}

// Finalizar juego
function endGame() {
    clearInterval(timerInterval);
    
    const minutes = Math.floor(timer / 60);
    const seconds = timer % 60;
    const timeStr = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    
    document.getElementById('finalScore').textContent = score;
    document.getElementById('correctSentences').textContent = `${correctSentencesCount}/12`;
    document.getElementById('totalTime').textContent = timeStr;
    document.getElementById('hintsUsed').textContent = hintsUsedCount;
    
    // Mensaje de rendimiento
    let message = '';
    const accuracy = (correctSentencesCount / 12) * 100;
    
    if (accuracy >= 90) {
        message = '🌟 ¡INCREÍBLE! ¡Dominas la construcción de oraciones!';
    } else if (accuracy >= 70) {
        message = '👏 ¡EXCELENTE TRABAJO! ¡Vas muy bien!';
    } else if (accuracy >= 50) {
        message = '👍 ¡BUEN ESFUERZO! ¡Sigue practicando!';
    } else {
        message = '💪 ¡No te rindas! ¡La práctica te hará mejor!';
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
    if (confirm('¿Quieres volver al menú principal?')) {
        window.history.back();
    }
}

// Inicializar cuando carga la página
window.addEventListener('load', initGame);