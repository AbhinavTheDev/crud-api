import { Router } from "express";
import { addNewTask, getAllTasks, getSingleTask } from "../controllers/task.controller.js";


const router = Router();

router.route('/tasks')
    .get(getAllTasks)
    .post(addNewTask)

router.route('/tasks/:id')
    .get(getSingleTask)

export default router ;