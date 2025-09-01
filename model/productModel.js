const mongoose = require('mongoose')

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    image: { type: String, required: true },
    slug: { type: String, required: true },
   variants: [
    {
      size: { type: String, enum: ['S', 'M', 'L', 'XL', 'XXL'], required: true },
      stock: { type: Number, default: 0 }
    }
  ]
})

const Product = mongoose.model('Product', productSchema)
module.exports = Product