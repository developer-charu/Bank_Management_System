const mongoose = require('mongoose')

exports.connectDB = async () => {
  await  mongoose.connect(process.env.MONGODB_URL)
        .then(() => { console.log("DB Connected") })
        .catch((err)=>{console.log(err.message)})
}