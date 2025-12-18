const mongoose=require('mongoose')
exports.dbConnection=async()=>{
    await mongoose.connect(process.env.MONGODB_URL)
    console.log("database connected");
    
}