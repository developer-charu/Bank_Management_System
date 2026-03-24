const Linkedmodel = require("../models/linkedaccountsModel");
const jwt = require("jsonwebtoken");
const Usermodel = require("../models/userModel");

exports.linkAccount = async (req, res) => {
  try {
    const { token } = req.cookies;

    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await Usermodel.findById(decoded.id);

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    const { bankname, accountholder,accountType,accountno, ifsccode, balance } = req.body;

    if (!bankname || !accountno || !ifsccode ||!accountholder ||!accountType ) {
      return res.status(400).json({ message: "All fields required" });
    }

    // Mask account number
    const masked = "****" + accountno.slice(-4);

    const linkaccount = await Linkedmodel.create({
      user: user._id,
      bankname,
      accountno: masked,
      ifsccode,
      balance: balance || 0,
      accountholder,
      accountType,
    });

    res.status(201).json({
      success: true,
      linkaccount
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getLinkedAccounts = async (req, res) => {
  try {
    const { token } = req.cookies;

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await Usermodel.findById(decoded.id);

    // const allAccounts = await Linkedmodel.find();
   
    const accounts = await Linkedmodel.find({ user: user._id });
  
    res.json({ success: true, accounts });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};