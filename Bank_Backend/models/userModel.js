const mongoose = require("mongoose")

const userModel = mongoose.Schema({
    username: {
        type: String,
        required:[true, "Username is required for creating user"],
        unique:true
    },
    email: {
        type: String,
        required: [true, "Email is required for creating user"],
        trim: true,
        lowercase: true,
        match:[/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,],
        unique:[true,"Email Already Exists"]
    },
    password: {
        type: String,
        required: [true, "Password is required for creating user"],
        minLength:[3,"Password Should Contain more than 3 character"],
        
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default:'user'
    },
    isActive: {
        type: Boolean,
        default:true
    },
   
},{timestamps:true})

const user = new mongoose.model("user", userModel)
module.exports=user