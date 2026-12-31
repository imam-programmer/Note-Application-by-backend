const express=require("express");
const fs=require("fs")
const path=require("path")
const app=express()
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")))
app.get("/",(req,res)=>{
   fs.readdir("./files",function(err,file){
    res.render("index",{files:file})
   })
})


// app.post("/create",(req,res)=>{
// fs.
// })
app.listen(8000,()=>{
    console.log("server running")
   
})