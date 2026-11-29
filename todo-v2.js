'use strict';

const MAX_TASKS = 10;
const tasks = [];

const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const countText = document.getElementById('count');
const messageText = document.getElementById('message');
const taskList = document.getElementById('task-list');

// 一覧を描画する関数
function renderTasks() {
  taskList.innerHTML = '';
  countText.textContent = `登録数：${tasks.length} / ${MAX_TASKS} 件`;

  for (let i = 0; i < tasks.length; i++) {
    const li = document.createElement('li');
    li.className = 'task-item';

    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = `${i + 1}. ${tasks[i]}`;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = '削除';
    deleteBtn.addEventListener('click', () => {
      tasks.splice(i, 1);
      messageText.textContent = '';
      renderTasks();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  }
}

// タスクを追加する関数
function addTask() {
  const title = taskInput.value.trim();

  if (title === '') {
    messageText.textContent = 'タスクを入力してください。';
    return;
  }

  if (tasks.length >= MAX_TASKS) {
    messageText.textContent = '登録できるのは10件までです。';
    return;
  }

  tasks.push(title);
  taskInput.value = '';
  messageText.textContent = '';
  renderTasks();
}

// ボタンクリックとEnterキーで追加
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    addTask();
  }
});

// 初期表示
renderTasks();
