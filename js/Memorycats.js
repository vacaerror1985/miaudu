// Variables del juego
let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let timer = 0;
let timerInterval;
let canFlip = true;

// Palabras del juego (inglés y español)
const vocabulary = [
    { english: 'CAT', spanish: 'GATO', emoji: '🐱' },
    { english: 'DOG', spanish: 'PERRO', emoji: '🐶' },
    { english: 'FISH', spanish: 'PEZ', emoji: '🐟' },
    { english: 'BIRD', spanish: 'PÁJARO', emoji: '🐦' },
    { english: 'APPLE', spanish: 'MANZANA', emoji: '🍎' },
    { english: 'BOOK', spanish: 'LIBRO', emoji: '📖' },
    { english: 'HOUSE', spanish: 'CASA', emoji: '🏠' },
    { english: 'SUN', spanish: 'SOL', emoji: '☀️' }
];

// Inicializar juego
function initGame() {
    const gameBoard = document.getElementById('gameBoard');
    gameBoard.innerHTML = '';
    cards = [];
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    timer = 0;
    canFlip = true;

    clearInterval(timerInterval);
    updateDisplay();

    // Crear parejas de cartas
    const cardPairs = [];
    vocabulary.forEach((word, index) => {
        cardPairs.push({
            id: index * 2,
            content: word.english,
            emoji: word.emoji,
            pairId: index
        });
        cardPairs.push({
            id: index * 2 + 1,
            content: word.spanish,
            emoji: word.emoji,
            pairId: index
        });
    });

    // Mezclar cartas
    cards = shuffle(cardPairs);

    // Crear elementos HTML de las cartas
    cards.forEach((card, index) => {
        const cardElement = document.createElement('div');
        cardElement.className = 'card';
        cardElement.dataset.id = index;
        cardElement.innerHTML = `
            <div class="card-front">🐾</div>
            <div class="card-back">${card.emoji}<br>${card.content}</div>
        `;
        cardElement.addEventListener('click', () => flipCard(index));
        gameBoard.appendChild(cardElement);
    });

    // Iniciar temporizador
    timerInterval = setInterval(updateTimer, 1000);
}

// Mezclar array
function shuffle(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// Voltear carta
function flipCard(index) {
    if (!canFlip) return;
    
    const cardElement = document.querySelectorAll('.card')[index];
    const card = cards[index];

    // No voltear si ya está volteada o emparejada
    if (cardElement.classList.contains('flipped') || 
        cardElement.classList.contains('matched')) {
        return;
    }

    // Voltear carta
    cardElement.classList.add('flipped');
    flippedCards.push({ element: cardElement, card: card, index: index });

    // Si hay dos cartas volteadas
    if (flippedCards.length === 2) {
        canFlip = false;
        moves++;
        updateDisplay();
        checkMatch();
    }
}

// Verificar coincidencia
function checkMatch() {
    const [card1, card2] = flippedCards;

    if (card1.card.pairId === card2.card.pairId) {
        // ¡Coincidencia!
        setTimeout(() => {
            card1.element.classList.add('matched');
            card2.element.classList.add('matched');
            matchedPairs++;
            updateDisplay();
            flippedCards = [];
            canFlip = true;

            // Verificar si ganó
            if (matchedPairs === vocabulary.length) {
                setTimeout(showWinModal, 500);
            }
        }, 500);
    } else {
        // No coinciden
        setTimeout(() => {
            card1.element.classList.remove('flipped');
            card2.element.classList.remove('flipped');
            flippedCards = [];
            canFlip = true;
        }, 1000);
    }
}

// Actualizar display
function updateDisplay() {
    document.getElementById('moves').textContent = moves;
    document.getElementById('pairs').textContent = `${matchedPairs}/${vocabulary.length}`;
}

// Actualizar temporizador
function updateTimer() {
    timer++;
    const minutes = Math.floor(timer / 60);
    const seconds = timer % 60;
    document.getElementById('timer').textContent = 
        `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// Mostrar modal de victoria
function showWinModal() {
    clearInterval(timerInterval);
    const modal = document.getElementById('winModal');
    const minutes = Math.floor(timer / 60);
    const seconds = timer % 60;
    
    document.getElementById('finalTime').textContent = 
        `${minutes}:${seconds.toString().padStart(2, '0')}`;
    document.getElementById('finalMoves').textContent = moves;
    
    modal.classList.add('show');
}

// Reiniciar juego
function restartGame() {
    const modal = document.getElementById('winModal');
    modal.classList.remove('show');
    clearInterval(timerInterval);
    initGame();
}

// Volver al menú
function goBack() {
    // Aquí puedes cambiar la URL o cerrar la ventana
    if (confirm('¿Quieres volver al menú principal?')) {
        window.history.back();
        // O usa: window.location.href = 'index.html';
    }
}

// Inicializar cuando carga la página
window.addEventListener('load', initGame);