const mongoose = require('mongoose')

const tokenBlacklistModel = mongoose.Schema({
    token: {
        type: String,
        required: [true, "Token is required to blacklist"],
        unique:true
    }
}, { timestamps: true })

tokenBlacklistModel.index({createdAt:1},{expireAfterSeconds:60*60*24*3})

const tokenBlacklist = new mongoose.model("tokenblacklist", tokenBlacklistModel)
module.exports=tokenBlacklist