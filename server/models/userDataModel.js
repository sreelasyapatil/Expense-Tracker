const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    firstName:{
        type:String,
        required:true 
    },
    lastName:{
        type:String 
    },
    email:{
        type:String,
        required:true ,
        unique:true 
    },
    profileImageUrl:{
        type:String
    },
    isActive:{
        type:Boolean,
        default:true
    }
},{"strict":"throw"}) ;

const User = mongoose.model('user',userSchema) ;

module.exports = User ;