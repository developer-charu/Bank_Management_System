const jwt = require("jsonwebtoken");
const Transactionmodel = require("../models/transactionModel");
const Accountmodel = require("../models/accountModel");
const Linkmodel=require("../models/linkedaccountsModel")
const Usermodel = require("../models/userModel")

exports.adminAccount=async(req,res,next)=>{
    try {
        const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        message: "Please login first"
      });
    }

    //  Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    //  Find logged-in user
    const user = await Usermodel.findById(decoded.id);

    if (!user) {
      return res.status(401).json({
        message: "Invalid token user"
      });
    }

    if (!user.isActive) {
      return res.status(403).json({
        message: "Account is deactivated"
      });
    }
    
    const accounts = await Accountmodel.find({ user: user._id }).populate("user", "username email");

        if (!accounts || accounts.length === 0) {
            return res.status(404).json({message: "No accounts found"});
        }

        return res.status(200).json({success: true, accounts});
    } catch (error) {
        return res.status(401).json({
        message: "Invalid or Expired Token"
        });
    }
}



exports.getAllUsers = async (req, res, next) => {
    try {
        const user = await Usermodel.find().select("-password");
        return res.status(200).json({ success: true, user })
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or Expired Token"
        })
    }
}

exports.toggleUserStatus = async (req, res, next) => {
    try {
      const { token } = req.cookies

        if (!token) {
            return res.status(401).json({
            message: "Please login first"
        });
        }

    //  Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

    //  Find logged-in user
        const user = await Usermodel.findById(decoded.id);

        if (!user) {
            return res.status(401).json({
            message: "Invalid token user"
            });
        }

        const users = await Usermodel.findById(req.params.userId)

        if (!users) {
            return res.status(404).json({message:"User not found"})
        }   

        users.isActive = !users.isActive;
         await users.save()

        return res.status(200).json({ message: `User is now ${user.isActive ? "ACTIVE" : "INACTIVE"}` })
      } catch (error) {
        return res.status(401).json({
        message: "Invalid or Expired Token"
    });
  }
}

exports.getAllTransactions = async (req, res) => {
  try {
    //  Get token
    const { token } = req.cookies;

    if (!token) {
      return res.status(401).json({
        message: "Please login first"
      });
    }

    //  Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    //  Find logged-in user
    const user = await Usermodel.findById(decoded.id);

    if (!user) {
      return res.status(401).json({
        message: "Invalid token user"
      });
    }

    if (!user.isActive) {
      return res.status(403).json({
        message: "Account is deactivated"
      });
    }


    //  Fetch all transactions
    const transactions = await Transactionmodel.find()
      .populate({
                path: "fromAccount",
                populate: { path: "user", select: "username email" }
            }).populate({
                path: "toAccount", populate: { path: "user", select: "username email" }
            }).sort({ createdAt: -1 });

    if (!transactions || transactions.length === 0) {
      return res.status(404).json({
        message: "No transactions found"
      });
    }

    return res.status(200).json({success: true,totalTransactions: transactions.length,transactions});

  } catch (error) {
    return res.status(401).json({
      message: "Invalid or Expired Token"
    });
  }
};

exports.updateAccountStatus = async (req, res) => {
  try {
    // Get token
    const { token } = req.cookies

    if (!token) {
      return res.status(401).json({
        message: "Please login first"
      });
    }

    //  Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      const user = await Usermodel.findById(decoded.id);

    if (!user) {
      return res.status(401).json({
        message: "Invalid token user"
      });
    }

     if (!user.isActive) {
      return res.status(403).json({
        message: "Account is deactivated"
      });
    }

    //  Get account ID
    const { accountId } = req.params;
    const { status } = req.body;

    const allowedStatus = ["ACTIVE", "FROZEN", "CLOSED"];

    if (!allowedStatus.includes(status)) {
      return res.status(400).json({
        message: "Status must be ACTIVE, FROZEN or CLOSED"
      });
    }


    // Find account
    const account = await Accountmodel.findById(accountId);

    if (!account) {
      return res.status(404).json({ message: "Account not found"
      });
    }

    // Update status
    account.status = status;
    await account.save();

    return res.status(200).json({
      success: true,
      message: `Account status updated successfully ${account.status}`,
      account});

  } catch (error) {return res.status(401).json({
      message: "Invalid or Expired Token"
    });
  }
};

exports.getAllAccounts = async (req, res) => {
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

    
    if (user.role !== "admin") {
      return res.status(403).json({ message: "Access denied. Admin only." });
    }

    
    const accounts = await Accountmodel.find().populate("user", "username email").sort({ createdAt: -1 });
    const linkaccounts = await Linkmodel.find().populate("user", "username email").sort({ createdAt: -1 });

    res.status(200).json({success: true,total: accounts.length,accounts,linkaccounts});

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
    };