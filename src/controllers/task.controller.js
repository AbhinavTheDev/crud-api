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

const updateTask = (req, res) => {
    const id = Number(req.params.id);
    const { title, done } = req.body;

    if (typeof done === 'string') return done.toLowerCase() === 'true';

    const check = db.prepare("SELECT * FROM tasks WHERE id = ?").get(id);

    const update = db.prepare('UPDATE tasks SET title = ?, done = ? WHERE id = ?');
    const updateDone = db.prepare('UPDATE tasks SET done = ? WHERE id = ?');
    const fetch = db.prepare('SELECT * FROM tasks WHERE id = ?');

    if (check) {
        if ((title && title != "") && typeof (done) === "boolean") {
            const info = update.run(title, done, id);
            const task = fetch.get(info.lastInsertRowid);

            return res.status(200).json(task);
        } else if (title && title != "") {
            const info = update.run(title, false, id);
            const task = fetch.get(info.lastInsertRowid);

            return res.status(200).json(task);
        } else if (typeof (done) === "boolean") {
            const info = updateDone.run(done, id);
            const task = fetch.get(info.lastInsertRowid);

            return res.status(200).json(task);
        } else {
            return res.status(400).json({
                "error": "Empty/Invalid body"
            })
        }
    } else {
        return res.status(404).json({
            "error": `data of id: ${id} is not available.`
        })
    }

}

const deleteTask = (req, res) => {
    const id = Number(req.params.id);

    const query = db.prepare('DELETE FROM tasks WHERE id = ?');

    const info = query.run(id);

    if (info.changes === 0) {
        return res.status(404).json({
            "error": `Task ${id} not found`
        });
    } else {
        return res.status(204).json({});
    }
}

export {
    getAllTasks,
    getSingleTask,
    addNewTask,
    updateTask,
    deleteTask
};