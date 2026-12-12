const express =require("express")
const app=express()
app.use
const mongoose=require("mongoose")
const connectDb=async()=>{
    mongoose.connect()
}
app.listen("7777",()=>{
    console.log("Server is running on port: 7777")
})