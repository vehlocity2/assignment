const mongoose = require('mongoose ')

const discountSchema = new mongoose.Schema({
    code: { type: String, required: true },
    name: { type: String, required: true },
    expiryDate: { type: Date, required: true },
    percentage: { type: Number, required: true, min: 0, max: 100 },
    ProductId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true }
})

const Discount = mongoose.model('Discount', discountSchema)
module.exports = Discount
