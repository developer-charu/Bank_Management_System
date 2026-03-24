const Accountmodel = require("../models/accountModel");
const LinkedAccount = require("../models/linkedaccountsModel");
const Transactionmodel = require("../models/transactionModel");
const Usermodel = require("../models/userModel");
const jwt = require("jsonwebtoken");
const { v4: uuidv4 } = require("uuid");
  
exports.createUserAccount = async (req, res) => {
  try {
    const { token } = req.cookies;

    if (!token) {
      return res.status(401).json({ message: "Please Sign In to access" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const admin = await Usermodel.findById(decoded.id);

    if (!admin || admin.role !== "admin") {
      return res.status(403).json({ message: "Only admins can create accounts" });
    }

    const { username, email, accountType, currency } = req.body;

    if (!username || !accountType) {
      return res.status(400).json({ message: "username and accountType are required" });
    }

    let user = await Usermodel.findOne({ username });

    if (!user) {
      user = await Usermodel.create({
        username,
        email: email || `${username}@temp.com`, // fallback email
        password: "Temp@123", // ⚠️ you can hash this
      });
    }

    const uuid = uuidv4();
    const accountNumber = uuid.replace(/\D/g, "").slice(0, 12);

    const account = await Accountmodel.create({
      user: user._id,
      accountType,
      currency: currency || "INR",
      accountNumber
    });

    return res.status(201).json({
      success: true,
      message: "Account created successfully",
      account
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
    exports.getBalance = async (req, res, next) => {
        try {
            const { token } = req.cookies
            
            if (!token) {
                return res.status(404).json({message:"Please Sigin to access"})
            }

            const decoded=jwt.verify(token,process.env.JWT_SECRET)

            const user = await Usermodel.findById(decoded.id);
            if (!user) {
                return res.status(401).json({message:"User not found"})
            }

            if (!user.isActive) {
                return res.status(403).json({message:"Account is Deactivated"})
            }

            const account = await Accountmodel.findOne({ user: user._id });
           
            if (!account) {
                return res.status(404).json({ message: "Account not found" })
            }
            
            if (user.role !== "admin" && !account.user.equals(user._id)) {
                return res.status(403).json({ message: "Unauthorized User" })

            }
            res.status(200).json({account})

        } catch (error) {
            return res.status(400).json({message:error.message})   
        }
    }

 exports.getMyAccount = async (req, res, next) => {
        try {
                const { token } = req.cookies;
                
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

                const accounts = await Accountmodel.find({ user: user._id })
                    .populate("user", "username email");
                
                if (!accounts || accounts.length === 0) {
                    return res.status(404).json({ message: "No account found" });
                }

                if (user.role !== "admin" && accounts.some(acc => acc.user._id.toString() !== user._id.toString())) {
                    return res.status(403).json({ message: "Unauthorized User" })

                }
            
                return res.status(200).json({ success: true, accounts });

            } catch (error) {
                console.error(error);
                return res.status(401).json({ message: "Invalid or Expired Token" });
            }
        }

    exports.getAllAccount = async (req, res, next) => {
        try {
            const { token } = req.cookies;
            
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

            if (user.role !== "admin") {
            return res.status(403).json({ message: "Unauthorized Access" });
            }

        const {userId}=req.params
        
        const accounts = await Accountmodel.find({ user: userId }).populate("user", "username email");
        
        if (!accounts.length) {
        return res.status(404).json({ message: "No accounts found for this user" });
        }

        return res.status(200).json({ success: true, accounts });


        } catch (error) {
            console.error(error); // Optional: log the real error
            return res.status(401).json({ message: "Invalid or Expired Token" });
        }
    }


    exports.getTransactionHistory = async (req, res, next) => {
        try {

            const { token } = req.cookies
            
            if (!token) {
                return res.status(404).json({message:"Please Sigin to access"})
            }

            const decoded= jwt.verify(token,process.env.JWT_SECRET)

            const user = await Usermodel.findById(decoded.id);
            if (!user) {
                return res.status(401).json({message:"User not found"})
            }
    
            const { accountId } = req.params
            const account=await Accountmodel.findById(accountId)
            if (!account) {
                return res.status(404).json({message:"Account not found"})
            }

            if (
                user.role !== "admin" && account.user.toString() !== user._id.toString()) {
                return res.status(403).json({ message: "Unauthorized User" });
            }

            const transaction = await Transactionmodel.find({
                $or:[{fromAccount:accountId},{toAccount:accountId}]
            }).populate({
                path: "fromAccount",
                populate: { path: "user", select: "username email" }
            }).populate({
                path: "toAccount", populate: { path: "user", select: "username email" }
            }).sort({ createdAt: -1 })

            res.status(200).json({transaction})

        } catch (error) {
            res.status(500).json({message:error.message})   
        }
    }

    exports.getAllTransaction = async (req, res, next) => {
        try {
            const { token } = req.cookies
            
            if (!token) {
                return res.status(404).json({message:"Please Sigin to access"})
            }

            const decoded= jwt.verify(token,process.env.JWT_SECRET)

            const user = await Usermodel.findById(decoded.id);
            if (!user) {
                return res.status(401).json({message:"User not found"})
            }

            const {accountId}=req.params

            const account=await Accountmodel.findById(accountId)
            if (!account) {
                return res.status(404).json({message:"Account not found"})
            }
            
            if (
                user.role !== "admin" && account.user.toString() !== user._id.toString()) {
                return res.status(403).json({ message: "Unauthorized User" });
            }

            const transaction = await Transactionmodel.find({
                $or:[{fromAccount:accountId},{toAccount:accountId}]})
                .populate({
                path: "fromAccount",
                populate: { path: "user", select: "username email" }
            }).populate({
                path: "toAccount", populate: { path: "user", select: "username email" }
            }).sort({ createdAt: -1 });
            return res.status(200).json({transaction})

        } catch (error) {
            return res.status(500).json({message:error.message})
        }
    }

    exports.getUserTransactionsStatus = async (req, res) => {
    try {
        const { token } = req.cookies;
            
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
        
        const accounts = await Accountmodel.find({ user: user._id });
            const accountIds = accounts.map(acc => acc._id);

        
        const transactions = await Transactionmodel.find({
        $or: [
            { fromAccount: { $in: accountIds } },
            { toAccount: { $in: accountIds } }
        ]
        }).sort({ createdAt: -1 });

        res.status(200).json({ transactions });

        
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
    };

    exports.getAllTransactionStatus = async (req, res) => {
        try {
        const { token } = req.cookies;
            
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
    
            if (user.role !== "admin") return res.status(403).json({ message: "Unauthorized Access" });

            

            const {accountId}=req.params

            const account=await Accountmodel.findById(accountId)
            if (!account) {
                return res.status(404).json({message:"Account not found"})
            }
            
            if (
                user.role !== "admin" && account.user.toString() !== user._id.toString()) {
                return res.status(403).json({ message: "Unauthorized User" });
            }

            const transactions = await Transactionmodel.find({
                $or:[{fromAccount:accountId},{toAccount:accountId}]})
                .populate('fromAccount').populate('toAccount').sort({ createdAt: -1 })
            
            return res.status(200).json({transactions})
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
    };