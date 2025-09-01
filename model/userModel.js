const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    age : { type: Number, required: true }
    // role: { type: String, enum: ['user', 'admin', 'manager'], default : 'user', required: true }
}, { timestamps: true})

const User = mongoose.model("User", userSchema)


module.exports = User