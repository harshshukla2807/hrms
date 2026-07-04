import mongoose from "mongoose";

let auth_schema= new mongoose.Schema({
      name: {
            type: String,
            required: true
      },
      email: {
            type: String,
            required : true
      },
      password:{
            type: String,
            required: true
      },
      confirmPassword:{
            type: String,
            required: true
      }
      
})

let auth_Data= mongoose.model('auth_data',auth_schema)

export default auth_Data;