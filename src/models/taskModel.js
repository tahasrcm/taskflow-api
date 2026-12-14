const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '..', 'data', 'tasks.json');

// İzin verilen alan değerleri
const STATUSES = ['todo', 'in-progress', 'completed'];
const PRIORITIES = ['low', 'medium', 'high'];

// Güncellenebilir alanlar (id, createdAt gibi alanlar dışarıdan değiştirilemez)
const EDITABLE_FIELDS = ['title', 'description', 'status', 'priority', 'assignee', 'project', 'dueDate'];

function readAll() {
  if (!fs.existsSync(DATA_FILE)) return [];
  const raw = fs.readFileSync(DATA_FILE, 'utf-8');
  return raw.trim() ? JSON.parse(raw) : [];
}

function writeAll(tasks) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2) + '\n', 'utf-8');
}

function pickEditable(data) {
  const result = {};
  for (const field of EDITABLE_FIELDS) {
    if (data[field] !== undefined) result[field] = data[field];
  }
  return result;
}

function findAll() {
  return readAll();
}

function findById(id) {
  return readAll().find((task) => task.id === id) || null;
}

function create(data) {
  const tasks = readAll();
  const now = new Date().toISOString();
  const nextId = tasks.length ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;

  const task = {
    id: nextId,
    title: data.title,
    description: data.description || '',
    status: data.status || 'todo',
    priority: data.priority || 'medium',
    assignee: data.assignee || null,
    project: data.project || null,
    dueDate: data.dueDate || null,
    createdAt: now,
    updatedAt: now,
  };

  tasks.push(task);
  writeAll(tasks);
  return task;
}

function update(id, data) {
  const tasks = readAll();
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) return null;

  tasks[index] = {
    ...tasks[index],
    ...pickEditable(data),
    updatedAt: new Date().toISOString(),
  };

  writeAll(tasks);
  return tasks[index];
}

function remove(id) {
  const tasks = readAll();
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) return null;

  const [deleted] = tasks.splice(index, 1);
  writeAll(tasks);
  return deleted;
}

module.exports = { STATUSES, PRIORITIES, findAll, findById, create, update, remove };
