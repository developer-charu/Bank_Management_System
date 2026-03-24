const mongoose = require("mongoose")

const linkedaccountModel = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required:true
    },
    bankname: {
        type: String,
        required:true
    },
    accountno: {
        type: String,
        required: true,
    },
    ifsccode: {
        type: String,
        required:true
    },
    accountholder: {
        type: String,
        required: true,
    },
    accountType: {
        type: String,
        required:true
    },
    status: {
        type:String,
        enum: {
            values: ["ACTIVE", "FROZEN", "CLOSED"],
            message: "Status can be either ACTIVE,FROZEN OR CLOSED",
        },
        default:"ACTIVE"
    },
    balance: {
        type: Number,
        default:0
    },

}, { timestamps: true })

const linked = new mongoose.model("linkedacc", linkedaccountModel)

module.exports = linked;