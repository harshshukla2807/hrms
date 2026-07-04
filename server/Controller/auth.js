import auth_Data from "../Modal/auth_schema.js"
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt'

let SECRET_KEY = "HRMS"


export const Login = async (req,res) => {
  
  let {email , password} = req.body
  
  try {
    
    let existingUser = await auth_Data.findOne({email:email})
    
    if(!existingUser){
      return res.status(404).json({status: false , message: "User not Found"})
    }
    
    let matchedPassword = await bcrypt.compare(password , existingUser.password)
    
    if(!matchedPassword){
      return res.status(400).json({status: false , message: "Invalid Credentials : Password does not match"})
    }
    
    
    let token = jwt.sign({email: existingUser.email},SECRET_KEY)
    
    return res.status(200).json({success: true , message: "Login Successfully", token:token})
    
  } catch (error) {
          res.status(500).json({success: false , message: "something went wrong"})
  }
  
  // res.send("Login successful")
}

export const Signup= async (req,res)=>{
  
  
  const {name,email,password,confirmPassword}= req.body
  
  try {
    if(password!==confirmPassword){
      return res.status(400).json({
        message: "passwords do not match"
      })
    }
    
    const hashedPass= await bcrypt.hash(password,10)
    const confirmHashPass = await bcrypt.hash(confirmPassword,10)
    
    
    let existing_user = await auth_Data.findOne({email: email})
    
    if(existing_user){
      return res.status(409).json({success: false, message: "user already exist"})
    }
    
    let data = await auth_Data.create({
      name: name,
      email: email,
      password: hashedPass,
      confirmPassword: confirmHashPass
    })
      
    
    
    let token = jwt.sign({email:data.email}, SECRET_KEY)  
    
    return res.status(201).json({
      success:true,
      message: "User Created successfully",
      token: token
    });
    }
    catch (error) {
      res.status(500).json({success: false , message: "something went wrong"})
  }
}
