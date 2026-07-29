import { Router } from "express";
import { getAllTasks, getSingleTask } from "../controllers/task.controller.js";


const router = Router();

router.route('/tasks')
    .get(getAllTasks)

router.route('/tasks/:id')
    .get(getSingleTask)

export default router ;