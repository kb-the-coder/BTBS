import express from"express";
import { get, insert, remove, update } from "../Controller/EmployeeControlller.js";




const EmployeeRouter= express.Router()
  EmployeeRouter.post('/add',insert)
  EmployeeRouter.get('/get',get)
  EmployeeRouter.put('/update/id',update)
  EmployeeRouter.delete("/delete/id", remove);

  export default EmployeeRouter;