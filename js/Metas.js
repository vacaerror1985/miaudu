const months = [
    { name: 'Enero', color: '#FFE5B4' },
    { name: 'Febrero', color: '#E8F5E9' },
    { name: 'Marzo', color: '#FFB3B3' },
    { name: 'Abril', color: '#B3E5FC' },
    { name: 'Mayo', color: '#E1BEE7' },
    { name: 'Junio', color: '#FFF9C4' },
    { name: 'Julio', color: '#B3E5FC' },
    { name: 'Agosto', color: '#C8E6C9' },
    { name: 'Septiembre', color: '#C8E6C9' },
    { name: 'Octubre', color: '#FFF9C4' },
    { name: 'Noviembre', color: '#D1C4E9' },
    { name: 'Diciembre', color: '#FFCCBC' }
];

let goals = {};
let currentMonth = '';

function initializeMonths() {
    const grid = document.getElementById('monthsGrid');
    months.forEach((month, index) => {
        const card = document.createElement('div');
        card.className = 'month-card';
        card.style.setProperty('--card-color', month.color);
        card.onclick = () => openModal(month.name);
        
        const goalCount = goals[month.name] ? goals[month.name].length : 0;
        
        card.innerHTML = `
            <h3>${month.name}</h3>
            <p>Mi meta para este mes es:</p>
            <span class="goals-count">${goalCount} meta(s) establecida(s)</span>
        `;
        grid.appendChild(card);
    });
}

function openModal(monthName) {
    currentMonth = monthName;
    document.getElementById('modalTitle').textContent = monthName;
    document.getElementById('goalModal').classList.add('active');
    displayGoals();
}

function closeModal() {
    document.getElementById('goalModal').classList.remove('active');
    document.getElementById('goalForm').reset();
}

function selectPreset(text) {
    document.getElementById('goalDescription').value = text;
}

document.getElementById('goalForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const description = document.getElementById('goalDescription').value;
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;

    if (!goals[currentMonth]) {
        goals[currentMonth] = [];
    }

    const newGoal = {
        id: Date.now(),
        description,
        startDate,
        endDate
    };

    goals[currentMonth].push(newGoal);
    
    this.reset();
    displayGoals();
    updateMonthCards();
    scheduleReminder(newGoal);
    
    showNotification(`¡Meta creada para ${currentMonth}! 🎉`);
});

function displayGoals() {
    const goalList = document.getElementById('goalList');
    const monthGoals = goals[currentMonth] || [];

    if (monthGoals.length === 0) {
        goalList.innerHTML = '<p style="text-align: center; color: #999; margin-top: 20px;">No hay metas para este mes</p>';
        return;
    }

    goalList.innerHTML = '<h3 style="margin-bottom: 15px; color: #667eea;">Metas del mes:</h3>';
    
    monthGoals.forEach(goal => {
        const goalDiv = document.createElement('div');
        goalDiv.className = 'goal-item';
        goalDiv.innerHTML = `
            <h4>${goal.description}</h4>
            <p>📅 Inicia: ${formatDate(goal.startDate)}</p>
            <p>⏰ Termina: ${formatDate(goal.endDate)}</p>
            <button class="delete-goal" onclick="deleteGoal(${goal.id})">Eliminar</button>
        `;
        goalList.appendChild(goalDiv);
    });
}

function deleteGoal(goalId) {
    goals[currentMonth] = goals[currentMonth].filter(g => g.id !== goalId);
    displayGoals();
    updateMonthCards();
}

function updateMonthCards() {
    const grid = document.getElementById('monthsGrid');
    grid.innerHTML = '';
    initializeMonths();
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
}

function scheduleReminder(goal) {
    const endDate = new Date(goal.endDate);
    const today = new Date();
    const daysUntil = Math.ceil((endDate - today) / (1000 * 60 * 60 * 24));

    if (daysUntil <= 3 && daysUntil > 0) {
        setTimeout(() => {
            showNotification(`⏰ ¡No olvides cumplir con tu meta! "${goal.description}" - Faltan ${daysUntil} día(s)`);
        }, 2000);
    }
}

function showNotification(message) {
    const notification = document.getElementById('notification');
    document.getElementById('notificationText').textContent = message;
    notification.classList.add('show');

    setTimeout(() => {
        notification.classList.remove('show');
    }, 5000);
}

// Inicializar la página
initializeMonths();

// Verificar recordatorios cada día
setInterval(() => {
    Object.keys(goals).forEach(month => {
        goals[month].forEach(goal => {
            scheduleReminder(goal);
        });
    });
}, 86400000); // 24 horas en milisegundos