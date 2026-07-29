import getDB from "../db/index.js";

const db = getDB();

const getAllTasks = (req, res) => {
    const { done, search } = req.query;

    const data = db.prepare('SELECT id, title, done FROM tasks ORDER BY id').all();

    if (done === 'true') {
        return res.status(200).json(data.filter(obj => obj.done))
    }

    if (done === 'false') {
        return res.status(200).json(data.filter(obj => !obj.done))
    }

    if (search) {
        return res.status(200).json(data.filter(obj => obj.title.includes(search)))
    }

    return res.status(200).json(data)
}

const getSingleTask = (req, res) => {
    const { id } = req.params;

    const Id = parseInt(id, 10);

    const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(Id);

    if (task != undefined) {
        return res.status(200).json(task);
    }

    return res.status(404).json({
        "error": `Task ${id} not found`
    })
}

const addNewTask = (req, res) => {
    const { title } = req.body;

    if (title && title != "") {
        // insert task in db and return whole task row in response
        const insert = db.prepare(`INSERT INTO tasks (title) VALUES (?)`);
        const info = insert.run(title);
        const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(info.lastInsertRowid);

        return res.status(201).json(task);
    }

    return res.status(400).json({
        "error": "Title is missing or empty. Kindly provide title to create a post request."
    })
}

export {
    getAllTasks,
    getSingleTask,
    addNewTask
};