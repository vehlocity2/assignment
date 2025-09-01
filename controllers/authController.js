const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const Auth = require("../model/authModel")
const User = require("../model/userModel")
// const Admin = require("../model/adminModel")
// const path = require("path")
const dotenv = require("dotenv").config()


const SignUp = async(req, res)=>{
    const { email, password, age, name} = req.body
    if (!email || !password || !age || !name) {
        res.status(400).json({ message: "All fields are needed"})
    }
    const isEmail = await Auth.findOne({ email })
    if(isEmail){
       return res.status(400).json({ message: "Email already exists" });
    }

    const user = new User(
        {
            name,
            age,
        }
    )
    const HashedPassword = await bcrypt.hash(password, 10)
    try {
       const newUser = await user.save()
       let userId = newUser._id
       const authData = new Auth({
        userId,
        email,
        password: HashedPassword,
        isAdmin: false,
        isManager: false
       })
       await authData.save()
       res.status(201).json({ message: "User created successfully" })
    } catch (error) {
        res.status(500).json({ message: error.message})
    }

}



const AdminSignUp = async (req, res)=>{
    const { email, password , age, name } = req.body
    if (!email || !password || !age || !name) {
        return res.status(404).json({ message: "Fill in all inputs fields "})
    }
    const isEmail = await Auth.findOne({ email })
    if (isEmail) {
        return res.status(404).json({ message: "email already exist"})
    }
    const HashedPassword = await bcrypt.hash(password, 10)
    const admin = new User({
        name,
        age
    })
    try {
        const newAdmin = await admin.save()
        let userId = newAdmin._id
        const authData = new Auth({
            userId,
            email,
            password: HashedPassword, 
            isAdmin: true,
            isManager: false
        })
        await authData.save()
        return res.status(201).json({ message: " You've signed up successfully"})
    } catch (error) {
        res.status(500).json({ message: error.message})
    }
}

const SignIn = async(req,res) =>{
    const { email, password } = req.body
    if (!email || !password){
        return res.status(400).json({ message: "invalid details"})
    }
    const user = await Auth.findOne({email})
    if(!user){
        return res.status(400).json({ message: "User not found"})
    }
    const isPasswordValid = await bcrypt.compare(password, user.password)
    if(!isPasswordValid){
        return res.status(400).json({ message: "invalid Password"})
    }

    console.log("User from Auth:", user)
    console.log("UserId:", user.userId)

    const payLoad = {
        userId: user.userId,   // 👈 correct field name
        email: user.email,
        isAdmin: user.isAdmin,
        isManager: user.isManager
    };      
    console.log("Payload before signing:", payLoad)
    const token = jwt.sign(payLoad, process.env.JWT_SECRET, {expiresIn: "1hr"})
    res.cookie("access_token", token, { httpOnly: true, path: '/'})
    return res.status(200).json({ message: "Login successful"})
}




module.exports = {
    SignUp,
    SignIn,
    AdminSignUp,
}