// Elements
const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');
const searchInput = document.getElementById('searchInput');
const clearSearch = document.getElementById('clearSearch');
const themeToggle = document.getElementById('themeToggle');
const filterBtns = document.querySelectorAll('.filter-btn');
const template = document.getElementById('taskTemplate');

// Load tasks
let tasks = JSON.parse(localStorage.getItem('ultimateTasks') || '[]');
let filter = 'all';

renderTasks();

// Theme toggle
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  themeToggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});

// Filter buttons
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('.filter-btn.active').classList.remove('active');
    btn.classList.add('active');
    filter = btn.dataset.filter;
    renderTasks();
  });
});

// Add task
taskForm.addEventListener('submit', e => {
  e.preventDefault();
  const title = taskInput.value.trim();
  if(!title) return;
  tasks.push({id: Date.now(), title, completed:false});
  taskInput.value='';
  saveTasks();
  renderTasks();
});

// Clear search
clearSearch.addEventListener('click', () => { searchInput.value=''; renderTasks(); });

// Toggle complete
function toggleTask(id){
  tasks = tasks.map(t => t.id===id ? {...t, completed:!t.completed} : t);
  saveTasks();
  renderTasks();
}

// Delete
function deleteTask(id){
  tasks = tasks.filter(t => t.id!==id);
  saveTasks();
  renderTasks();
}

// Save to localStorage
function saveTasks(){ localStorage.setItem('ultimateTasks', JSON.stringify(tasks)); }

// Render
function renderTasks(){
  taskList.innerHTML='';
  let filtered = tasks.filter(t=>{
    if(filter==='active' && t.completed) return false;
    if(filter==='completed' && !t.completed) return false;
    if(searchInput.value && !t.title.toLowerCase().includes(searchInput.value.toLowerCase())) return false;
    return true;
  });
  if(filtered.length===0){ emptyState.style.display='block'; return; }
  emptyState.style.display='none';
  filtered.forEach(task=>{
    const li = template.content.cloneNode(true);
    const liElem = li.querySelector('.task');
    liElem.dataset.id=task.id;
    liElem.querySelector('.title').textContent = task.title;
    if(task.completed) liElem.classList.add('completed');
    liElem.querySelector('.toggle').addEventListener('click', ()=>toggleTask(task.id));
    liElem.querySelector('.delete').addEventListener('click', ()=>deleteTask(task.id));
    taskList.appendChild(li);
  });
}
