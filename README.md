<img src="./swagger-ui-2.png" alt="api-docs-screenshot" />

# Task Management API

A RESTful API for managing tasks.

## Installation

### Locally

copy example env to `.env' and add your own environment variables.

```bash
cp .env.example .env
```
- ensure .env contains valid variables of DATABASE and Supabase

```bash
npm install
```

```bash
npm run dev
```

- Your api server is running on `http://localhost:3000`

### With Docker

copy example env to `.env' and add your own environment variables.

```bash
cp .env.example .env
```
- ensure .env contains valid variables of DATABASE and Supabase

```
docker compose up
```

- Your api server is running on `http://localhost:3000`

## API Documentation

| Method | Endpoint   | Require Auth | Description         |
| ------ | ---------- | ----------- | ------------------- |
| GET    | /tasks     | No | Get all tasks       |
| POST   | /tasks     | No | Create a new task   |
| GET    | /tasks/:id | No | Get a task by ID    |
| PUT    | /tasks/:id | No | Update a task by ID |
| DELETE | /tasks/:id | No | Delete a task by ID |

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

## Que - After creating or updating a task, when we restart the server, the updated task data is lost. why ?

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

## SQL

<img src="./sqlbrowser.png" alt="sqlbrowser-ss">

- query: `SELECT * FROM tasks WHERE id = 99` 
- result: ``

- It returns all availabe rows of id 99 but as it is not available in db so it returns undefined.

- query: `SELECT * FROM tasks` 
- result:

```
1	Read a book	0
2	Write code	0
3	Go for walk	0
```

- It returns all values from db tasks table.

## Que: Why SQLite was chosen, where database file lives ?
Ans:  We are handling structured data throughout our application that's why sql is most efficient options as it handles tabular data in most efficient manner. To use sql, we can opt for various databases like postgresql, mysql, oracle etc. but all of them required heavy installation of drivers or setup. Whereas SQLite works on device with single file. Hence, we works on a single db file `tasks.db` which lives on root of project. 

## Que - What happen if we change a database table shape
Ans: we need to update our whole database to follow or fill up new shape. Otherwise need to start a new database with new table shape.