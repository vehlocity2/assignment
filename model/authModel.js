const mongoose = require("mongoose")

const authModel = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    email : { type: String, required: true, unique: true},
    password: { type: String, required: true},
    isAdmin: { type: Boolean, default: false },
    isManager: { type: Boolean, default: false }
}, {timestamps: true})

const Auth = mongoose.model("Auth", authModel)
module.exports = Auth