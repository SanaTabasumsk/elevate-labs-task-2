/* ─────────────────────────────────────────────────────────────────
   DOIT — To-Do List App
   Vanilla JS · ES6 · localStorage persistence
───────────────────────────────────────────────────────────────── */

// ── STATE ────────────────────────────────────────────────────────
let tasks  = loadTasks();   // Array of task objects
let filter = 'all';         // 'all' | 'active' | 'completed'

// ── DOM REFS ─────────────────────────────────────────────────────
const taskInput      = document.getElementById('task-input');
const addBtn         = document.getElementById('add-btn');
const taskList       = document.getElementById('task-list');
const emptyState     = document.getElementById('empty-state');
const charCount      = document.getElementById('char-count');
const totalCount     = document.getElementById('total-count');
const doneCount      = document.getElementById('done-count');
const leftCount      = document.getElementById('left-count');
const progressFill   = document.getElementById('progress-fill');
const filterBtns     = document.querySelectorAll('.filter-btn[data-filter]');
const clearCompleted = document.getElementById('clear-completed');
const clockEl        = document.getElementById('clock');

// ── TASK FACTORY ─────────────────────────────────────────────────
const createTask = (text) => ({
  id:        Date.now().toString(36) + Math.random().toString(36).slice(2),
  text:      text.trim(),
  completed: false,
  createdAt: Date.now(),
});

// ── LOCALSTORAGE ─────────────────────────────────────────────────
function saveTasks() {
  localStorage.setItem('doit_tasks', JSON.stringify(tasks));
}

function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem('doit_tasks')) || [];
  } catch {
    return [];
  }
}

// ── RENDER ───────────────────────────────────────────────────────
function getFilteredTasks() {
  switch (filter) {
    case 'active':    return tasks.filter(t => !t.completed);
    case 'completed': return tasks.filter(t =>  t.completed);
    default:          return tasks;
  }
}

function renderTasks() {
  const visible = getFilteredTasks();

  taskList.innerHTML = '';

  if (visible.length === 0) {
    emptyState.classList.add('visible');
  } else {
    emptyState.classList.remove('visible');
    visible.forEach(task => {
      taskList.appendChild(buildTaskEl(task));
    });
  }

  updateStats();
}

function buildTaskEl(task) {
  const li = document.createElement('li');
  li.className = `task-item${task.completed ? ' completed' : ''}`;
  li.dataset.id = task.id;

  li.innerHTML = `
    <div class="task-check" aria-hidden="true"></div>
    <span class="task-text">${escapeHtml(task.text)}</span>
    <button class="delete-btn" aria-label="Delete task" title="Delete">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M2 2L12 12M12 2L2 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      </svg>
    </button>
  `;

  // Toggle complete on click (anywhere except delete)
  li.addEventListener('click', (e) => {
    if (!e.target.closest('.delete-btn')) toggleTask(task.id);
  });

  // Delete
  li.querySelector('.delete-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    deleteTask(task.id, li);
  });

  return li;
}

// ── STATS ────────────────────────────────────────────────────────
function updateStats() {
  const total = tasks.length;
  const done  = tasks.filter(t => t.completed).length;
  const left  = total - done;
  const pct   = total > 0 ? Math.round((done / total) * 100) : 0;

  totalCount.textContent = total;
  doneCount.textContent  = done;
  leftCount.textContent  = left;
  progressFill.style.width = `${pct}%`;
}

// ── ACTIONS ───────────────────────────────────────────────────────
function addTask() {
  const text = taskInput.value.trim();
  if (!text) {
    shake(taskInput.parentElement);
    return;
  }

  const task = createTask(text);
  tasks.unshift(task);   // newest first
  saveTasks();

  taskInput.value = '';
  charCount.textContent = '0 / 120';

  // If current filter would hide the new task, reset to 'all'
  if (filter === 'completed') setFilter('all');
  else renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map(t =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  saveTasks();
  renderTasks();
}

function deleteTask(id, el) {
  el.classList.add('removing');
  el.addEventListener('animationend', () => {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    renderTasks();
  }, { once: true });
}

function clearCompletedTasks() {
  tasks = tasks.filter(t => !t.completed);
  saveTasks();
  renderTasks();
}

function setFilter(value) {
  filter = value;
  filterBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
  renderTasks();
}

// ── HELPERS ───────────────────────────────────────────────────────
function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function shake(el) {
  el.style.animation = 'none';
  el.offsetHeight;   // reflow
  el.style.animation = 'shake 0.35s ease';
  el.addEventListener('animationend', () => { el.style.animation = ''; }, { once: true });
}

function updateClock() {
  const now = new Date();
  clockEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// ── CSS for shake (injected) ──────────────────────────────────────
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
@keyframes shake {
  0%,100% { transform: translateX(0); }
  20%      { transform: translateX(-6px); }
  40%      { transform: translateX(6px); }
  60%      { transform: translateX(-4px); }
  80%      { transform: translateX(4px); }
}`;
document.head.appendChild(shakeStyle);

// ── EVENT LISTENERS ───────────────────────────────────────────────
addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});

taskInput.addEventListener('input', () => {
  const len = taskInput.value.length;
  charCount.textContent = `${len} / 120`;
  charCount.style.color = len > 100 ? '#d4ff00' : '';
});

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => setFilter(btn.dataset.filter));
});

clearCompleted.addEventListener('click', clearCompletedTasks);

// ── INIT ─────────────────────────────────────────────────────────
updateClock();
setInterval(updateClock, 1000);
renderTasks();
