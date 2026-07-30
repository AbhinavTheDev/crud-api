import setupDB from "../db/index.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const db = await setupDB();

const getAllTasks = asyncHandler(async (req, res) => {
    const { done, search } = req.query;

    const data = await db.query('SELECT * FROM tasks');

    // if (done === 'true') {
    //     return res.status(200).json(data.filter(obj => obj.done))
    // }

    // if (done === 'false') {
    //     return res.status(200).json(data.filter(obj => !obj.done))
    // }

    // if (search) {
    //     return res.status(200).json(data.filter(obj => obj.title.includes(search)))
    // }

    return res.status(200).json(data.rows)
})

const getSingleTask = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const Id = parseInt(id, 10);

    const task = await db.query('SELECT * FROM tasks WHERE id = $1', [Id]);

    if (task.rows.length > 0) {
        return res.status(200).json(task.rows);
    }

    return res.status(404).json({
        "error": `Task ${id} not found`
    })
})

const addNewTask = (req, res) => {
    const { title } = req.body;

    if (title && title != "") {
        // insert task in db and return whole task row in response
        const insert = db.prepare(`INSERT INTO tasks (title, created_at, updated_at) VALUES (?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)`);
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

    if (typeof done === 'string') {
        done = done.toLowerCase() === 'true';
    }

    const doneInt = done === true ? 1 : (done === false ? 0 : done);

    const check = db.prepare("SELECT * FROM tasks WHERE id = ?").get(id);

    const update = db.prepare('UPDATE tasks SET title = ?, done = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?');
    const updateDone = db.prepare('UPDATE tasks SET done = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?');
    const fetch = db.prepare('SELECT * FROM tasks WHERE id = ?');

    if (check) {
        if ((title && title != "") && (done === true || done === false)) {
            const info = update.run(title, doneInt, id);
            const task = fetch.get(id);

            return res.status(200).json(task);
        } else if (title && title != "") {
            const info = update.run(title, 0, id);
            const task = fetch.get(id);

            return res.status(200).json(task);
        } else if (done === true || done === false) {
            const info = updateDone.run(doneInt, id);
            const task = fetch.get(id);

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