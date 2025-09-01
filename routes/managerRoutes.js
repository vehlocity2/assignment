const express = require('express')
const ValidateToken = require('../middlewares/validateToken')
const multer = require('multer')
const path = require('path')
const { createProduct, getAllProduct, getOneProduct } = require('../controllers/managerController')
const { ManagerRole } = require('../middlewares/roles')
const router = express.Router()

const storage = multer.diskStorage({
    destination: function(req, file, cb){
        cb(null, './product-upload')
    },
    filename: function(req,file,cb){
        const unique = Date.now() +"-"+ Math.random(Math.random() * 1E9)
        cb(null, file.fieldname + '-' + unique + path.extname(file.originalname))
    }
})

const uploads = multer({ storage: storage })

router.post('/create-product', ValidateToken, ManagerRole, uploads.single("image"), createProduct)
router.get('/products', ValidateToken, getAllProduct)
router.get('/products/:id', ValidateToken, getOneProduct)


module.exports = router