const express= require("express");
const app=express();
const mongoose =require("mongoose")
require("detevn").confing();//env for
const port=process.env.port

app.listen(5000,()=>{
console.log("server is runnig is port number 5000");

});

mongoose.connect(process.env.mongo_url)
.then(()=>{
    console.log("mongodb is succesfully connected");
    app.listen(port,()=>{
console.log("server is runnig is port number 5000");
    }); 
})
.catch((e)=>{
    console.log("someting went wrong",e);
})
console.log("hi");

app.get("/products",(req,res)=>{
console.log("sanu");
res.send("product");
})

app.use(express.json());

app.post("/login",(req,res)=>{
    const userdata=req.body;
    console.log(userdata);
    res.json({
        message:"user login succesfully",
        userdata
    })
    
})