const mongoose = require('mongoose') ;

const userDataSchema = mongoose.Schema({
    firstName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    }
})

const categorySchema = mongoose.Schema({

    userData:{
        type:userDataSchema
    },
    category:{
        type:String,
        required:true 
    },
    isActive:{
        type:Boolean,
        default:true
    }
    
},{"strict":"throw"})

const Category = mongoose.model('category',categorySchema);

module.exports = Category ;