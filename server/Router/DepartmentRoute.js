import express from "express";
import { get, insert, remove, update } from "../Controller/DepartmentController.js";


const departmentRoute = express.Router()

departmentRoute.post('/add',insert)
departmentRoute.get('/get',get)
departmentRoute.put('/update/:id',update)
departmentRoute.delete("/delete/:id", remove);

export default departmentRoute;