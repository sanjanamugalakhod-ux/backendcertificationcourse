const mongoose = require("mongoose");
const validator=require("validator");
const userScheme = new mongoose.Schema({
 name:{
    type:String,
    require:true
 },
 email:{
    type:String,
    require:true,
    lowercase:true,
    unique:true,
    trim:true,
    Validator(value){
        if(!validator.isEmail(value)){
            throw new Error("invalid email");

        }

    }
},
password:{
    type:String,
    required:true,
    validator(value){
        if(!validator.isStrongpassword(value)){
            throw new Error("passaword is weak");
        }
    }
 }
})

module.exports=mongoose.model("User",userScheme);   