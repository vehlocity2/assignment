const AdminRole =  (req,res, next)=>{
    console.log("Inside AdminRole, req.user:", req.user); 
    if (req.user && req.user.isAdmin) {
        console.log("UserId from token:", req.user.userId)
        console.log(req.user)
       next() 
    }else{
        res.status(404).json({ message: "forbidden, not and admin"})
    }
}

const ManagerRole = (req,res,next)=>{
    if(req.user && (req.user.isManager || req.user.isAdmin)){
        next()
    }else{
        res.status(403).json({ message: "This is forbidden for non admin or manager"})
    }
}

module.exports = {
    AdminRole,
    ManagerRole
}