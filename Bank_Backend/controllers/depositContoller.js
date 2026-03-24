const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const Accountmodel = require("../models/accountModel");
const Transactionmodel = require("../models/transactionModel");
const Usermodel = require("../models/userModel");
const { v4: uuidv4 } = require("uuid");

exports.depositAmount = async (req, res) => {
  //  Authenticate user
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ message: "Please Sign in to access" });
  }

  let user;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    user = await Usermodel.findById(decoded.id);

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    if (!user.isActive) {
      return res.status(403).json({ message: "Account is Deactivated" });
    }
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }

  //  Validate request body
  const { accountId, amount, idempotencyKey } = req.body;

  if (!accountId || !amount || !idempotencyKey) {
    return res.status(400).json({ message: "All fields are required" });
  }

  if (amount <= 0) {
    return res.status(400).json({ message: "Amount must be greater than 0" });
  }

  //  Start transaction
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    //  Idempotency check
    const existingTransaction = await Transactionmodel.findOne({ idempotencyKey }).session(session);
    if (existingTransaction) {
      throw new Error("Duplicate Transaction");
    }

    //  Find account
    const account = await Accountmodel.findById(accountId).session(session);
    if (!account) {
      throw new Error("Account not found");
    }

    if (account.status !== "ACTIVE") {
      throw new Error("Account is not ACTIVE");
    }

    //  Authorization check
    if (user.role !== "admin" && account.user.toString() !== user._id.toString()) {
      throw new Error("Unauthorized access");
    }
    const transactionId=uuidv4()

    // Update balance
    account.balance += amount;
    await account.save({ session });


    // Create transaction
    const transaction = await Transactionmodel.create(
      [{transactionId,
        transactionType: "DEPOSIT",
        toAccount: accountId,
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
};