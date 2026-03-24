const TokenBlacklist = require("../models/tokenblacklistModel")
const jwt=require("jsonwebtoken")
const Usermodel = require("../models/userModel")

exports.systemAuthentication = async (req, res, next) => {
    const { token } = req.cookies || req.headers.authorization?.split(" ")[1]
    
    if (!token) {
        return next(new Error("Please Login to access",404))
    }

    const isBlackListed = await TokenBlacklist.findOne({ token })
    
    if (isBlackListed) {
        return res.status(401).json({message:"Unauthorized access,token is invalid"})
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        
        const user = await Usermodel.findById(decoded.id)
        
        if (!user || !user.isActive) {
            return res.status(401).json({message:"User not found or deactivated"})
        }

        req.user = {
            id: user._id,
            role: user.role
        };

        req.token = token;
        next();
    } catch (error) {
        res.status(401).json({message:"Invalid Token"})
    }

}