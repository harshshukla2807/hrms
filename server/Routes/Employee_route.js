import express from 'express'
import { getEmployeeAPI, postEmployeeAPI, UpdateEmployeeAPIByEmail,UpdateEmployeeAPIById } from "../Controller/employeeController.js";


let employeeRouter = express.Router()

employeeRouter.post("/api/post/employee",postEmployeeAPI)

employeeRouter.get("/api/get/employee",getEmployeeAPI)
employeeRouter.put("/api/update/byemail",UpdateEmployeeAPIByEmail)
employeeRouter.put("/api/update/byID/:_id",UpdateEmployeeAPIById)


export default employeeRouter