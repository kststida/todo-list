// Загрузка задач из localStorage при запуске
let tasks = [];

function loadTasks() {
    const saved = localStorage.getItem('tasks');
    if (saved) {
        tasks = JSON.parse(saved);
        renderTasks();
    }
}

// Сохранение задач в localStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Добавление новой задачи
function addTask() {
    const input = document.getElementById('taskInput');
    const text = input.value.trim();
    
    if (text === '') {
        alert('Введите текст задачи');
        return;
    }
    
    tasks.push({
        id: Date.now(),
        text: text,
        completed: false
    });
    
    input.value = '';
    saveTasks();
    renderTasks();
}

// Переключение состояния выполнения задачи
function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        renderTasks();
    }
}

// Удаление задачи
function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    renderTasks();
}

// Отображение всех задач
function renderTasks() {
    const taskList = document.getElementById('taskList');
    
    if (tasks.length === 0) {
        taskList.innerHTML = '<div class="empty-message">✨ Нет задач. Добавьте первую!</div>';
        return;
    }
    
    taskList.innerHTML = tasks.map(task => `
        <li class="task-item">
            <span class="task-text ${task.completed ? 'completed' : ''}" onclick="toggleTask(${task.id})">
                ${escapeHtml(task.text)}
            </span>
            <button class="delete-btn" onclick="deleteTask(${task.id})">🗑 Удалить</button>
        </li>
    `).join('');
}

// Защита от XSS-атак
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    
    // Добавление задачи по Enter
    const input = document.getElementById('taskInput');
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });
});
