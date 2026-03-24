const mongoose = require("mongoose")
const crypto=require("crypto")

const accountModel = new mongoose.Schema(
    {
    accountNumber:{
        type:String,
        unique:true,
    } ,
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: [true, "Account must be associated"],
        index:true,
    },  
    accountType:{
        type: String,
        enum: ["SAVINGS", "CURRENT"],
        default:"SAVINGS"
    },
    status: {
        type:String,
        enum: {
            values: ["ACTIVE", "FROZEN", "CLOSED"],
            message: "Status can be either ACTIVE,FROZEN OR CLOSED",
        },
        default:"ACTIVE"
        },
    balance:{
        type: Number,
        default: 1000,
        min:0
    },
    currency: {
        type: String,
        required: [true, "Currency is required for creating an account"],
        default:"INR"
    },
}, { timestamps: true })

// Generate Account Number

// accountModel.pre("save", function (next) {
//     if (!this.accountNumber) {
//         this.accountNumber = crypto.randomInt(1000000000, 9999999999).toString();
//     }
//     next;
// })


const account = new mongoose.model("account", accountModel)
module.exports=account