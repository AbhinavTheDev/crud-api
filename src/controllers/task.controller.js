import setupDB from "../db/index.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const db = await setupDB();

const getAllTasks = asyncHandler(async (req, res) => {
    const { done, search } = req.query;

    const data = await db.query('SELECT * FROM tasks');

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

const addNewTask = asyncHandler(async (req, res) => {
    const { title } = req.body;

    if (title && title != "") {
        // insert task in db and return whole task row in response
        const task = await db.query('INSERT INTO tasks (title, done) VALUES ($1, $2) RETURNING *', [title, false]);

        return res.status(201).json(task.rows[0]);
    }

    return res.status(400).json({
        "error": "Title is missing or empty. Kindly provide title to create a post request."
    })
})

const updateTask = asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    const { title, done } = req.body;

    if (typeof done === 'string') {
        done = done.toLowerCase() === 'true';
    }
    
    const check = await db.query('SELECT * FROM tasks WHERE id = $1', [id]);

    if (check.rows.length > 0) {
        if ((title && title != "") && (done === true || done === false)) {
            const update = await db.query('UPDATE tasks SET title = $1, done = $2, updated_at = NOW() WHERE id = $3 RETURNING *', [title, done, id]);
            
            return res.status(200).json(update.rows[0]);
        } else if (title && title != "") {
            const updateTitle = await db.query('UPDATE tasks SET title = $1, done = $2, updated_at = NOW() WHERE id = $3 RETURNING *', [title, false, id]);
            
            return res.status(200).json(updateTitle.rows[0]);
        } else if (done === true || done === false) {
            const updateDone = await db.query('UPDATE tasks SET done = $1, updated_at = NOW() WHERE id = $2 RETURNING *', [done, id]);

            return res.status(200).json(updateDone.rows[0]);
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
})

const deleteTask = asyncHandler(async(req, res) => {
    const id = Number(req.params.id);

    const deleteQuery = await db.query('DELETE FROM tasks WHERE id = $1', [id]);

    if (deleteQuery.rowCount === 1) {
        return res.status(204).json({});
    } else {
        return res.status(404).json({
            "error": `Task ${id} not found`
        });
    }
})

export {
    getAllTasks,
    getSingleTask,
    addNewTask,
    updateTask,
    deleteTask
};