const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const Auth = require("../model/authModel")
const User = require("../model/userModel")
const path = require("path")
const dotenv = require("dotenv").config()


const SignUp = async(req, res)=>{
    const { email, password, age, name, role } = req.body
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
            role: role || "user"
        }
    )
    const HashedPassword = await bcrypt.hash(password, 10)
    try {
       const newUser = await user.save()
       let userId = newUser._id
       const authData = new Auth({
        userId,
        email,
        password: HashedPassword
       })
       await authData.save()
       res.status(201).json({ message: "User created successfully" })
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

    const token = jwt.sign({id: user.userId}, process.env.JWT_SECRETS, {expiresIn: "1hr"})
    res.cookie("access_token", token, { httpOnly: true, path: '/'})
}




module.exports = {
    SignUp,
    SignIn
}