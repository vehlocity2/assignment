const express = require('express')
const { getAllUser, createManager, updateUser, deleteUser, createCategory, getAllCategory, updateCategory, deleteCategory } = require('../controllers/adminController')
const ValidateToken = require('../middlewares/validateToken')
const { AdminRole, ManagerRole } = require('../middlewares/roles')
const router = express.Router()


router.post('/signup/manager',ValidateToken, AdminRole, createManager )
router.get('/users', ValidateToken, ManagerRole,getAllUser)
router.patch('/users/:userId', ValidateToken, updateUser)
router.delete('/users/:userId', ValidateToken,ManagerRole, deleteUser)
router.post('/category', ValidateToken, AdminRole, createCategory)
router.get('/category', ValidateToken, AdminRole, getAllCategory)
router.patch('/category/:id', ValidateToken, AdminRole, updateCategory)
router.delete('/category/:id', ValidateToken, AdminRole, deleteCategory)



module.exports = router