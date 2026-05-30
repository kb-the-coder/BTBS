import express from "express";
import cors from "cors";
import 'dotenv/config'
import { db_conn } from "./config/db.js";
import departmentRoute from "./Router/DepartmentRoute.js";
import Employee from "./Model/EmployeeModel.js";
import EmployeeRouter from "./Router/EmployeeRouter.js";

const app = express()
const port = process.env.PORT;

app.use(express.json())
app.use(cors())

db_conn()


app.listen(port,()=>{
    console.log(`Server Running well on ${port} PORT`)
})

app.get("/",(req,res)=>{
res.send("Api Router Running Well")
})

app.use('/api',departmentRoute)
