const express = require('express');

const logger = require('./middleware/logger');
const { notFound, errorHandler } = require('./middleware/errorHandler');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

// Tüm istekleri kayıt altına alan logger middleware'i
// (en başta: hatalı JSON gönderilen istekler de loglansın)
app.use(logger);

// Gelen JSON gövdelerini req.body içine çözümler
app.use(express.json());

// Sağlık kontrolü / karşılama ucu
app.get('/', (req, res) => {
  res.json({
    name: 'TASKFLOW API',
    version: '1.0.0',
    endpoints: {
      listTasks: 'GET /tasks',
      getTask: 'GET /tasks/:id',
      createTask: 'POST /tasks',
      updateTask: 'PUT /tasks/:id',
      deleteTask: 'DELETE /tasks/:id',
    },
  });
});

app.use('/tasks', taskRoutes);

// Eşleşmeyen rotalar ve merkezi hata yönetimi
app.use(notFound);
app.use(errorHandler);

module.exports = app;
