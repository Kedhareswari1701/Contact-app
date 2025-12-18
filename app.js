const express=require('express')
const app=express()
const cors = require('cors'); 

const {dbConnection}=require('./config/db')
require('dotenv').config()
const routing =require('./router/cntRouter')

dbConnection()
app.use(cors())
app.use(express.json())
app.use('/api',routing)
app.get('/',(req,res)=>{
    res.send("This is CONTACT APPLICATION")
})
app.listen(process.env.PORT,err=>{
    if(err) throw err;
    console.log(`server is running on port ${process.env.PORT}`)
    
})