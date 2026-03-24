const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const Accountmodel = require("../models/accountModel");
const TransactionModel = require("../models/transactionModel");
const Usermodel = require("../models/userModel");
const { v4: uuidv4 } = require("uuid");

exports.transferMoney = async (req, res) => {
  try {
    const { token } = req.cookies

    if (!token) { return res.status(401).json({ message: "Please Sign in to access" }); }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await Usermodel.findById(decoded.id);

    if (!user) { return res.status(401).json({ message: "User not found" }); }

    if (!user.isActive) {
      return res.status(403).json({ message: "Account iis Deactivated" });
    }
    
    const { fromAccountId, username, amount, idempotencyKey } = req.body;
    
    if (!fromAccountId || !username || !amount || !idempotencyKey) {
      return res.status(400).json({ message: "All fields are required" });
    }
    
  const receiver = await Usermodel.findOne({ username });

  if (!receiver) {
    return res.status(404).json({ message: "Receiver not found" });
    }
    
   const receiverAccount = await Accountmodel.findOne({user: receiver._id})
    if (!receiverAccount) {
        throw new Error("Receiver account not found");
    }
    
    const accountNumber = receiverAccount.accountNumber;

    if (amount <= 0) {
      return res.status(400).json({ message: "Amount must be greaterthan 0" });
    }

    // Start Transaction AFTER validation 
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      // Idempotency Check 
      const existingTransaction = await TransactionModel.findOne({ idempotencyKey }).session(session);

      if (existingTransaction) {
        await session.abortTransaction();
        session.endSession();
        return res.status(409).json({ message: "Duplicate transaction request", transaction: existingTransaction })
      }

      const fromAccount = await Accountmodel.findById(fromAccountId).session(session);

      const toAccount = await Accountmodel.findOne({ accountNumber }).session(session);
      
      if (!fromAccount || !toAccount) {
        throw new Error("Account Not Found");
      }

      if (fromAccount.status !== "ACTIVE" || toAccount.status !== "ACTIVE") {
        throw new Error("One of the accounts is not ACTIVE");
      }

      // Authorization 
     if (user.role !== "admin" && fromAccount.user._id.toString() !== user._id.toString()) {
        throw new Error("Unauthorized User");
      }
      
      if (fromAccount._id.toString() === toAccount._id.toString()) {
          throw new Error("Cannot transfer to same account");
      }
      
      if (fromAccount.balance < amount) {
         throw new Error("Insufficient Balance");
      }

      const transactionId = uuidv4();

      const transaction = await TransactionModel.create([{
          transactionId,
          transactionType: "TRANSFER",
          fromAccount: fromAccountId,
          toAccount: toAccount._id,
          amount,
          status: "PENDING",
          idempotencyKey
        }], { session })

        await TransactionModel.updateOne(
          { _id: transaction[0]._id },
          { status: "PROCESSING" }, { session })
        
        const debit = await Accountmodel.updateOne(
          {
            _id: fromAccountId,
            balance: { $gte: amount },
          },
          { $inc: { balance: -amount }, },
          { session })
        
        if (debit.modifiedCount === 0) {
          throw new Error("Insufficient Balance");
        }

        await Accountmodel.updateOne(
          { _id: toAccount._id },
          { $inc: { balance: amount } },
          { session })
        
        await TransactionModel.updateOne(
          { _id: transaction[0]._id },
          { status: "COMPLETED" },
          { session })
        
        await session.commitTransaction();
        session.endSession();
        
      return res.status(200).json({ success: true, message: "Transaction Completed Successfully", transaction });
      
      } catch (error) {
        await session.abortTransaction();
        session.endSession();
        return res.status(400).json({ message: error.message });
    }
    
  } catch (error) {
    return res.status(500).json({ message: error.message });  
  } 
}
