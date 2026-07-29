import { Router } from "express";
import { addNewTask, deleteTask, getAllTasks, getSingleTask, updateTask } from "../controllers/task.controller.js";


const router = Router();

router.route('/tasks')
    .get(getAllTasks)
    .post(addNewTask)

router.route('/tasks/:id')
    .get(getSingleTask)
    .put(updateTask)
    .delete(deleteTask)

export default router;