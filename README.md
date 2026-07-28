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
