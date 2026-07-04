import express from "express"

let router = express.Router()
import { Login, Signup } from "../Controller/auth.js";

router.post("/api/login",Login)
router.post("/api/signup",Signup)

export default router