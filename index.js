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
    console.log(file)
   })

})

app.get("/files/:filename",function(req,res){
    fs.readFile(`./files/${req.params.filename}`,"utf-8",function(err,file){
        console.log(file)
        res.render("show",{filename:req.params.filename,filedata:file})
    })
})
app.post("/create",(req,res)=>{
fs.writeFile(`./files/${req.body.title.split(" ").join("")}.txt`, req.body.description,function(error){
  res.redirect("/")
})
})
app.listen(8000,()=>{
    console.log("server running")
   
})