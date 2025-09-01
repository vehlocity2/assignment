const jwt = require("jsonwebtoken")

const ValidateToken = async(req, res, next)=>{
    const cookieHeader = req.headers.cookie
    if(!cookieHeader){
        return res.status(404).json({ message: "No token found, need to login"})
    }
    const token = cookieHeader.split("=")[1]
    console.log(token)
    if (!token) {
        return res.status(404).json({ message: "Authorization failed"})
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        console.log(decoded)
        req.user =decoded
        console.log(req.user)
        next()
    } catch (err) {
        res.status(500).json({ message: err.message})
    }

}


module.exports = ValidateToken