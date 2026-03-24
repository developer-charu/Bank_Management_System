const mongoose = require("mongoose")

const transactionModel = mongoose.Schema({
    transactionId: {
        type: String,
        required: true,
        unique: true,
        index:true, 
    },
    transactionType: {
        type: String,
        enum:["TRANSFER"],
        required:true
    },
    fromAccount: {
        type: mongoose.Schema.Types.ObjectId,
        ref:"account",
    },
    toAccount: {
        type: mongoose.Schema.Types.ObjectId,
        ref:"account",
    },
    amount: {
      type: Number,
      required: true,
      min: 100,
  },

  status: {
      type: String,
      enum: ["PENDING","PROCESSING", "COMPLETED", "FAILED"],
      default: "PENDING",
      index:true
    },
    idempotencyKey: {
      type: String,
      required: true,
      unique: true,
    },
    failureReason: {
        type:String
    },
    createdAt: { type: Date, default: Date.now }
  
},{timestamps:true})

const transaction = new mongoose.model("transaction", transactionModel);
module.exports=transaction