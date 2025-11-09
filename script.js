(() => {
  const order = { high: 1, medium: 2, low: 3 };
  let tasks = JSON.parse(localStorage.getItem('tasks_v2') || '[]');
  const input = document.getElementById('taskInput');
  const list = document.getElementById('taskList');
  const addBtn = document.getElementById('addBtn');
  const filters = document.querySelectorAll('.filter-btn');

  input.addEventListener('keydown', e => e.key === 'Enter' && addTask());
  addBtn.addEventListener('click', addTask);
  filters.forEach(btn => btn.addEventListener('click', () => render(btn.dataset.filter)));

  render();

  function addTask() {
    const text = input.value.trim();
    if (!text) return;
    const pr = document.querySelector('input[name="priority"]:checked').value;
    const task = { id: Date.now(), text, priority: pr, done: false };
    insert(task);
    save();
    render(currentFilter());
    input.value = '';
    input.focus();
  }

  function insert(task) {
    const pos = tasks.findIndex(t => order[t.priority] > order[task.priority]);
    if (pos === -1) tasks.push(task);
    else tasks.splice(pos, 0, task);
  }

  function render(filter = 'all') {
    list.innerHTML = '';
    tasks
      .filter(t => filter === 'all' || t.priority === filter)
      .forEach(t => {
        const li = document.createElement('li');
        li.className = 'task-item' + (t.done ? ' completed' : '');

        const left = document.createElement('div');
        left.className = 'task-left';

        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = t.done;
        cb.onchange = () => { t.done = cb.checked; save(); render(filter); };

        const title = document.createElement('div');
        title.className = 'task-title';
        title.textContent = t.text;

        left.append(cb, title);

        const pill = document.createElement('div');
        pill.className = `priority-pill priority-${t.priority}`;
        pill.textContent = label(t.priority);

        const del = document.createElement('button');
        del.className = 'remove-btn';
        del.textContent = 'Fshi';
        del.onclick = () => { tasks = tasks.filter(x => x.id !== t.id); save(); render(filter); };

        const right = document.createElement('div');
        right.style.display = "flex";
        right.style.alignItems = "center";
        right.style.gap = "14px";
        right.append(pill, del);

        li.append(left, right);
        list.appendChild(li);
      });
  }

  function label(p) {
    return p === 'high' ? 'I lartë' :
           p === 'medium' ? 'I mesëm' :
           'I ulët';
  }

  function save() {
    localStorage.setItem('tasks_v2', JSON.stringify(tasks));
  }

  function currentFilter() {
    return 'all';
  }
})();
