import express from "express"
import { createTask, deleteTask, getAllTasks, updateTask } from "../controllers/tasks.controller.js";

const tasksRoutes = express.Router()

tasksRoutes.get("/", getAllTasks)

tasksRoutes.post("/create", createTask)

tasksRoutes.patch("/update/:id", updateTask)

tasksRoutes.delete("/deleted/:id", deleteTask)

export default tasksRoutes;