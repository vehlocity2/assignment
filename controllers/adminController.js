const Auth = require("../model/authModel")
const Category = require("../model/categoryModel")
const User = require("../model/userModel")
const bcrypt = require('bcrypt')




const createManager = async(req, res)=>{
    const { email, password, name, age } = req.body
    if (!email || !password || !name || !age) {
        return res.status(400).json({ message: "filling in the field inputs"})
    }
    const isEmail = await Auth.findOne({ email })
    if(isEmail){
        return res.status(404).json({ message: "email already exist"})
    }
    const HashedPassword = await bcrypt.hash(password, 10)

    const manager = await new User({
        name,
        age
    })
    manager.save()
    const userId = manager._id
    try {
        const authData = await new Auth({
            userId,
            email,
            password: HashedPassword,
            isAdmin: false,
            isManager: true
        })
        authData.save()
        res.status(200).json({ message: "Manager created successfully"})
    } catch (error) {
        res.status(500).json({message: error.message})
    } 
}

const getAllUser = async(req, res) => {
    try {
        const users = await User.find()
        res.status(200).json({ message: " this is all the user", count: users.length, users})
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const updateUser = async(req, res) => {
  const { userId } = req.params
  const { age, name, password } = req.body
  try {
    const user = await User.findByIdAndUpdate(userId, {age, name}, {new: true})
    if (!user) {
        return res.status(404).json({message: "user not found"})
    }
    if (password) {
        const HashedPassword = await bcrypt.hash(password,10)
        const newPassword = await Auth.findByIdAndUpdate(userId, {password: HashedPassword}, {new: true})
        console.log(newPassword);
        return res.status(201).json({ message: "password changed ", newPassword})
    }
    return res.status(201).json({ message: "user updated successfully"})
  } catch (error) {
    res.status(500).json({ message: error.message})
  }
}

const deleteUser = async(req,res)=>{
    const { userId } = req.params
    
    try {
        const user = await User.findByIdAndDelete(userId)
        if (!user) {
            return res.status(404).json({ message: "user not found"})
        }
        await Auth.findOneAndDelete(userId)
        return res.status(200).json({ message: "user deleted successfully"})
    } catch (error) {
        res.status(500).json({ message: error.message})
    }
}

const createCategory = async(req,res)=>{
    const { name, description } = req.body
    try {
        if (!name || !description) {
            return res.status(400).json({ message: "filling the required fields" })
        }
        const isName = await Category.findOne({ name })
        if (isName) {
            return res.status(404).json({ message: " category already exists" })
        }
        const category = await new Category({
            name,
            description
        })
        category.save()
        res.status(200).json({ message: "category created successfully" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const getAllCategory = async (req,res)=>{
    try {
        const categories = await Category.find()
        if(!categories){
            return res.status(404).json({ message: "no category found"})
        }
        res.status(200).json({ message: "this is all the categories", count: categories.length, categories })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const updateCategory = async(req, res)=>{
    const { id } = req.params
    const { name, description } = req.body
    try {
        const category = await Category.findByIdAndUpdate(id, { name, description }, {new: true})
        if(!category){
            return res.status(404).json({ message: "category not found"})
        }
        res.status(200).json({ message: "category updated successfully", category})
    } catch (error) {
        res.status(500).json({ message: error.message})
    }
} 

const deleteCategory = async(req, res)=>{
    const { id }= req.params
    try {
        const category = await Category.findByIdAndDelete(id)
        if(!category){
            return res.status(404).json({ message: "category not found"})
        }
        res.status(200).json({ message: " category deleted successfully"})
    } catch (error) {
        res.status(500).json({ message: error.message})
    }
}


module.exports ={
    getAllUser,
    createManager,
    updateUser,
    deleteUser,
    createCategory,
    getAllCategory,
    updateCategory,
    deleteCategory
}