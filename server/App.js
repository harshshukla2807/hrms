import express from 'express'
import router from './Routes/Route.js'
import mongoose from "./Database/ds.js"
import employeeRouter from "./Routes/Employee_route.js"
import cors from "cors"

const app = express()
                                                                                 
app.use(cors())
app.use(express.json())


app.use((req,res,next)=>{
  
  console.log("HTTP", + req.method + req.url);
  next();
})

app.use("/",router)
app.use('/',employeeRouter)

app.get('/', (req, res) => {
  res.send('Hello World')
})

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})