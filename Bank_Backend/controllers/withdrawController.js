const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const Transactionmodel = require("../models/transactionModel");
const Accountmodel = require("../models/accountModel");
const Usermodel = require("../models/userModel");
const { v4: uuidv4 } = require("uuid");

exports.withdrawAmount = async (req, res) => {
  try {
    //  Authenticate FIRST
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({ message: "Please Sign in to access" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await Usermodel.findById(decoded.id);

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    if (!user.isActive) {
      return res.status(403).json({ message: "Account is Deactivated" });
    }

    const { accountId, amount, idempotencyKey } = req.body;

    if (!accountId || !amount || !idempotencyKey) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (amount <= 0) {
      return res.status(400).json({ message: "Amount must be greater than 0" });
    }

    //  Start Transaction AFTER validation
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      const existingTransaction = await Transactionmodel
        .findOne({ idempotencyKey })
        .session(session);

      if (existingTransaction) {
        throw new Error("Duplicate Transaction");
      }

      const account = await Accountmodel
        .findById(accountId)
        .session(session);

      if (!account) {
        throw new Error("Account not found");
      }

      if (account.status !== "ACTIVE") {
        throw new Error("Account is not ACTIVE");
      }

      if (
        user.role !== "admin" &&
        account.user.toString() !== user._id.toString()
      ) {
        throw new Error("Unauthorized User");
      }

      if (account.balance < amount) {
        throw new Error("Insufficient Balance");
      }
      const transactionId=uuidv4()

      // Deduct balance
      account.balance -= amount;
      await account.save({ session });


      const transaction = await Transactionmodel.create(
        [{transactionId,
          transactionType: "WITHDRAW",
          fromAccount: accountId,
          amount,
          status: "COMPLETED",
          idempotencyKey
        }],
        { session }
      );

      await session.commitTransaction();
      session.endSession();

      return res.status(200).json({
        success: true,
        newBalance: account.balance,
        transaction
      });

    } catch (error) {
      await session.abortTransaction();
      session.endSession();
      return res.status(400).json({ message: error.message });
    }

  } catch (error) {
    return res.status(401).json({ message: "Invalid or Expired Token" });
  }
};