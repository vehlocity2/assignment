const Category = require("../model/categoryModel")
const Product = require("../model/productModel")

const createProduct = async (req,res)=>{
    
    try {
        const { name, price,  description,  categoryId} = req.body
        const image  = req.file
        let variants  = req.body.variants
        if (typeof variants === "string") {
            variants = JSON.parse(variants)
        }
        const category = await Category.findById( categoryId )  
        if (!category) {
            return res.status(404).json({ message: "category not found" })
        }
        // if (!name || !price || !description || !image || !variants || !categoryId) {
        //     return res.status(404).json({ message: "please put in the necessary inputs"})
        // }
        if (!name ) {
            return res.status(404).json({ message: "please put in the name"})
        }if ( !price ) {
            return res.status(404).json({ message: "please put in the price"})
        }if (!description) {
            return res.status(404).json({ message: "please put in the description"})
        }if (!image) {
            return res.status(404).json({ message: "please put in the image"})
        }if (!variants) {
            return res.status(404).json({ message: "please put in the variants"})
        }if (!categoryId) {
            return res.status(404).json({ message: "please put in the categoryId"})
        } 
        
        
        const slug = name.split(" ").join("_").toLowerCase().replace(/[^a-z0-9_]/g, '')
        
        const product = await new Product({
            name,
            price,
            slug,
            description,
            category: category._id,
            image: image ? image.path : "",
            variants
        })
        await product.save()
        res.status(200).json({ message: "product created successfully" , product })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const getAllProduct = async (req,res)=>{
    try {
        const products = await Product.find().populate('category', 'name')
        res.status(200).json({message: "this is all the products we have", count: products.length, products })
    } catch (error) {
        res.status(500).json({ message: error.message })    
    }
}

const getOneProduct = async (req, res)=>{
    const { id }= req.params
    try {
        const product = await Product.findById(id).populate('category', 'name description -_id')
        res.status(200).json({ message: "this is the product you requested for", product })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

module.exports = {
    createProduct,
    getAllProduct,
    getOneProduct
}