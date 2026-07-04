import mongoose from "mongoose";

mongoose.connect('mongodb://127.0.0.1:27017/hrmsProj').then(()=>{
      console.log("Database Connected Successfully")
}).catch((err)=>{
      console.log(err)
      console.log("database not connected")
})

export default mongoose