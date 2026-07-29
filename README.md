<img src="./swagger-ui.png" alt="api-docs-screenshot" />

# Task Management API

A RESTful API for managing tasks.

## Installation

```bash
npm install
```

## Usage

```bash
npm run dev
```

## API Documentation

| Method | Endpoint   | Description         |
| ------ | ---------- | ------------------- |
| GET    | /tasks     | Get all tasks       |
| POST   | /tasks     | Create a new task   |
| GET    | /tasks/:id | Get a task by ID    |
| PUT    | /tasks/:id | Update a task by ID |
| DELETE | /tasks/:id | Delete a task by ID |

## Example

Command:

```bash
curl -X GET http://localhost:3000/tasks
```

Response:

```
[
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
```

---

Que - After creating or updating a task, when we restart the server, the updated
task data is lost. why ?

Ans - The task data created or updated using routes are not persisted in
permanent storages like database or disk whereas it stores in temporary memory
of system for accessing while server is running which get cleaned up when server
is stopped.

## AI vs me

prompt:

```prompt
Create a express js task management server in @app.js file, Use 3000 port, create in memory data list with three task objects, each containing id: number, title: task description string, done: status of task in boolean values - true/false. create five endpoints, 

get - /tasks - return all tasks list
post - /tasks - create a new task in task list getting only title in request body and adding id num following list order and done as false on your own.
get - /tasks/:id - get one task by an ID of task
put - /tasks/:id - updated task of that id with title and done as request payload
delete - /tasks/:id - delete task of that id

After full implementations, create a minimal and simple and precise openapi documentation in @openapi.json
```

- ai version used commonjs modules whereas i am using es modules which ai not
  able to handle on its own.
- I used res.send() to return the response to the client, but ai used res.json()
  to return the response to the client which i think is better.
- ai version handles title and id validation more efficiently
- ai version handles updating a task by ID more efficiently with more simpler
  but effective conditional checks.
- ai version generalized the error handling, it keeps returning 404 error in
  each route which is not ideal, whereas i used descriptive error messages and
  status codes to handle errors more effectively which tells client what went
  wrong.

## SQL Stage

- query: `SELECT * FROM tasks WHERE id = 99` 
- result: `undefined`

- It returns all availabe rows of id 99 but as it is not available in db so it returns undefined.

- query: `SELECT * FROM tasks` 
- result:

```
[
  { id: 1, title: 'Read a book', done: 0 },
  { id: 2, title: 'Write code', done: 0 },
  { id: 3, title: 'Go for walk', done: 0 }
]
```

- It returns all values from db tasks table.