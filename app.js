import express from 'express';
import swaggerUi from 'swagger-ui-express';
import swaggerDocument from './openapi.json' with { type: 'json' };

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

app.use(express.json());
app.use(express.urlencoded({ extended: true, limit: "16kb" }))
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument))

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
  const { done, search } = req.query;

  if (done === 'true') {
    return res.status(200).send(data.filter(obj => obj.done))
  }

  if (done === 'false') {
    return res.status(200).send(data.filter(obj => !obj.done))
  }

  if (search) {
    return res.status(200).send(data.filter(obj => obj.title.includes(search)))
  }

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

app.post('/tasks', (req, res) => {
  const { title } = req.body;

  let lastTaskId = data.length;

  if (title && title != "") {
    const task = {
      "id": lastTaskId + 1,
      "title": title,
      "done": false
    }
    data.push(task)

    return res.status(201).send(task);
  }

  return res.status(400).send({
    "error": "Title is missing or empty. Kindly provide title to create a post request."
  })
})

app.put('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const { title, done } = req.body;

  if (typeof done === 'string') return done.toLowerCase() === 'true';

  if (id >= 1 && id <= data.length) {
    const task = data.find(obj => obj.id === id)
    if ((title && title != "") && typeof (done) === "boolean") {
      task.title = title;
      task.done = done;
      return res.status(200).send(task);
    } else if (title && title != "") {
      task.title = title;
      return res.status(200).send(task);
    } else if (typeof(done) === "boolean") {
      task.done = done;
      return res.status(200).send(task);
    } else {
      return res.status(400).send({
        "error": "Empty/Invalid body"
      })
    }
  } else {
    return res.status(404).send({
      "error": `data of id: ${id} is not available.`
    })
  }
})

app.delete('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);

  if (id >= 1 && id <= data.length) {
    data = data.filter(obj => obj.id !== id);
    return res.status(204).send({});
  } else {
    return res.status(404).send({
      "error": `Task ${id} not found`
    });
  }
})

app.post('/reset', (req, res) => {
  const oldData = [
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

  data = oldData;
  return res.status(200).send({
    "message": "Data reset successfully"
  });
})

app.get('/stats', (req, res) => {
  const total = data.length;
  const completed = data.filter(obj => obj.done).length;
  const pending = total - completed;

  return res.status(200).send({
    "total": total,
    "done": completed,
    "open": pending
  });
})

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
