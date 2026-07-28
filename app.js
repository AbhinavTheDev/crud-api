import express from 'express';


const app = express()
const port = 3000

// in-memory list of task objects
let data = [
  {
    "id": 1,
    "title": "Read a book",
    "done": false
  },
  {
    "id": 2,
    "title": "Write code",
    "done": false
  },
  {
    "id": 3,
    "title": "Go for walk",
    "done": false
  }
]

app.get('/', (req, res) => {
  return res.status(200).send({
    "name": "Task API", "version": "1.0", "endpoints": ["/tasks"]
  })
})

app.get('/health', (req, res) => {
  return res.status(200).send({
    "status": "ok"
  })
})

app.get('/tasks', (req, res) => {
  return res.status(200).send(data)
})

app.get('/tasks/:id', (req, res) => {
  const { id } = req.params;

  const Id = parseInt(id, 10)

  if (Id >= 1 && Id <= data.length) {
   const task = data.find(obj => obj.id === Id)
    return res.status(200).send(
      task
    );
  }

  return res.status(404).send({
    "error": `Task ${id} not found`
  })
})

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});