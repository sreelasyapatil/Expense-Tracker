const mongoose = require('mongoose') ;
const category = require('./categoryModel');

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
    category:{
        type:String ,
        required: true
    },
    amount:{
        type:Number ,
        required: true 
    }
})

const expenseSchema = mongoose.Schema({
    userData:{
        type:userDataSchema
    },
    expenses:{
        type:[categorySchema]
    },
    date:{
        type:Date ,
        required:true 
    }
},{"strict":"throw"})

const Expense = mongoose.model('expense',expenseSchema) ;

module.exports = Expense ;