import express from 'express';
const app = express();

app.use(express.json());

let tasks = [
  { id: 1, title: "Complete project documentation", done: false },
  { id: 2, title: "Review pull requests", done: true },
  { id: 3, title: "Deploy to production", done: false }
];

// GET /tasks - return all tasks list
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// POST /tasks - create a new task
app.post('/tasks', (req, res) => {
  const { title } = req.body;
  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }
  const newId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
  const newTask = { id: newId, title, done: false };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// GET /tasks/:id - get one task by ID
app.get('/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }
  res.json(task);
});

// PUT /tasks/:id - update task
app.put('/tasks/:id', (req, res) => {
  const { title, done } = req.body;
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }
  if (title !== undefined) task.title = title;
  if (done !== undefined) task.done = done;
  res.json(task);
});

// DELETE /tasks/:id - delete task
app.delete('/tasks/:id', (req, res) => {
  const taskIndex = tasks.findIndex(t => t.id === parseInt(req.params.id));
  if (taskIndex === -1) {
    return res.status(404).json({ error: "Task not found" });
  }
  tasks.splice(taskIndex, 1);
  res.status(204).send();
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
