const bcrypt  = require("bcryptjs")
const Usermodel = require("../models/userModel")
const jwt=require("jsonwebtoken")
const TokenBlacklist = require("../models/tokenblacklistModel")

exports.userSignup = async (req, res, next) => {
    const { username, email, password, role = "user" } = req.body
    
    const isUserAlreadyExist = await Usermodel.findOne({
        $or: [
            {username},{email}
        ]
    })

    if (isUserAlreadyExist) {
        return res.status(422).json({message:"User Already Exist"})
    }

    const hash = await bcrypt.hash(password, 10)
    
    const user = await Usermodel.create({ username, email, password:hash,role })
    const token = jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET,
        {expiresIn:process.env.JWT_EXPIRE},
    )

    res.cookie("token", token, {
        httpOnly: true,
        expires:new Date(Date.now()+process.env.COOKIE_EXPIRE * 24 * 60 * 60 *1000 )
    })
    return res.status(200).json({success:true,message:"User Signed Up Successfully",user,token})
}

exports.userSignin = async (req, res, next) => {

    const { username,email, password } = req.body
    
    const user = await Usermodel.findOne({ 
        $or: [{username},{ email }]
     }).select("+password")
    if (!user) {
        return res.status(401).json({message:"User does not exist with this username or email"})
    }

    if (!user.isActive) {
        return res.status(403).json({message:"Account Deactivated"})
    }
    
    const isMatch = await bcrypt.compare(password,user.password)
    
    if (!isMatch) {
        return res.status(401).json({message:"Invalid Credentials"})
    }
    
    const token = jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE })
    
   res.cookie("token", token, {
        httpOnly: true,
        expires:new Date(Date.now()+process.env.COOKIE_EXPIRE * 24 * 60 * 60 *1000 )
    })
    
    res.status(200).json({success:true,message:"User Signed in Successfully",user,token})
    
}

exports.userSignout = async (req, res, next) => {
    try {
        const {token} = req.cookies
        if (!token) {
            return res.status(404).json({message:"Please Signin to access"})
        }

        // Verify Token
        const decoded= jwt.verify(token,process.env.JWT_SECRET)

        // Check if user still exists
        const user = await Usermodel.findById(decoded.id)
        
        if (!user) {
            return res.status(401).json({message:"Invalid token"})
        }

        res.clearCookie("token")

        await TokenBlacklist.create({ token: token,expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000) })
        return res.status(200).json({success:true,message:"User Successfully Signed Out"})

    } catch (error) {
        return res.status(401).json({message:"Invalid or expired token"})
    }
    
}