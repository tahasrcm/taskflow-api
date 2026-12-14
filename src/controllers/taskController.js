const Task = require('../models/taskModel');

// URL'deki :id parametresini sayıya çevirir; geçersizse null döner
function parseId(req) {
  const id = Number(req.params.id);
  return Number.isInteger(id) && id > 0 ? id : null;
}

// Gönderilen status / priority değerlerinin izin verilenlerden biri olup olmadığını kontrol eder
function checkEnums(body) {
  if (body.status !== undefined && !Task.STATUSES.includes(body.status)) {
    return `status şu değerlerden biri olmalı: ${Task.STATUSES.join(', ')}`;
  }
  if (body.priority !== undefined && !Task.PRIORITIES.includes(body.priority)) {
    return `priority şu değerlerden biri olmalı: ${Task.PRIORITIES.join(', ')}`;
  }
  return null;
}

// GET /tasks
function getAllTasks(req, res) {
  const tasks = Task.findAll();
  res.status(200).json({ success: true, count: tasks.length, data: tasks });
}

// GET /tasks/:id
function getTaskById(req, res) {
  const id = parseId(req);
  if (!id) return res.status(400).json({ success: false, message: 'Geçersiz görev id.' });

  const task = Task.findById(id);
  if (!task) return res.status(404).json({ success: false, message: `${id} id'li görev bulunamadı.` });

  res.status(200).json({ success: true, data: task });
}

// POST /tasks
function createTask(req, res) {
  const body = req.body || {};

  if (!body.title || typeof body.title !== 'string' || !body.title.trim()) {
    return res.status(400).json({ success: false, message: 'title alanı zorunludur.' });
  }
  const enumError = checkEnums(body);
  if (enumError) return res.status(400).json({ success: false, message: enumError });

  const task = Task.create({ ...body, title: body.title.trim() });
  res.status(201).json({ success: true, message: 'Görev oluşturuldu.', data: task });
}

// PUT /tasks/:id  (ve PATCH /tasks/:id) — yalnızca gönderilen alanlar güncellenir
function updateTask(req, res) {
  const id = parseId(req);
  if (!id) return res.status(400).json({ success: false, message: 'Geçersiz görev id.' });

  const body = req.body || {};
  if (body.title !== undefined && (typeof body.title !== 'string' || !body.title.trim())) {
    return res.status(400).json({ success: false, message: 'title boş olamaz.' });
  }
  const enumError = checkEnums(body);
  if (enumError) return res.status(400).json({ success: false, message: enumError });

  const task = Task.update(id, body);
  if (!task) return res.status(404).json({ success: false, message: `${id} id'li görev bulunamadı.` });

  res.status(200).json({ success: true, message: 'Görev güncellendi.', data: task });
}

// DELETE /tasks/:id
function deleteTask(req, res) {
  const id = parseId(req);
  if (!id) return res.status(400).json({ success: false, message: 'Geçersiz görev id.' });

  const task = Task.remove(id);
  if (!task) return res.status(404).json({ success: false, message: `${id} id'li görev bulunamadı.` });

  res.status(200).json({ success: true, message: 'Görev silindi.', data: task });
}

module.exports = { getAllTasks, getTaskById, createTask, updateTask, deleteTask };
