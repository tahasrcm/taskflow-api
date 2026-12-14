const express = require('express');
const {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');

const router = express.Router();

router.route('/')
  .get(getAllTasks)    // Görev listeleme
  .post(createTask);   // Görev ekleme

router.route('/:id')
  .get(getTaskById)    // Görev detayı
  .put(updateTask)     // Görev güncelleme
  .patch(updateTask)   // Kısmi güncelleme (PUT ile aynı davranış)
  .delete(deleteTask); // Görev silme

module.exports = router;
