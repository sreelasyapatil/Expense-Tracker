const exp = require('express') ;
const userApp = exp.Router() ;
require('dotenv').config();
// async handler
const expressAsyncHandler = require('express-async-handler') ;
// import models
const User = require("../models/userDataModel") ;
const Expense = require("../models/expenseModel") ;
const Category = require("../models/categoryModel") ;
// authentication

userApp.use(exp.json());

// Handle requests
userApp.post('/user',expressAsyncHandler(async(req,res)=>{
    const userObj = req.body ;
    let userInDb = await User.findOne({email:userObj.email}) ;
    if( userInDb!=null ){
        res.status(200).send({message:'User Already exists',payload:userInDb})
    }else{
        let newUser = new User(userObj) ;
        let newUserDoc = await newUser.save();
        res.status(201).send({message:'User added!',payload:newUserDoc});
    }
}))

userApp.post('/category',expressAsyncHandler(async(req,res)=>{
    const categoryObj = req.body ;
    console.log(categoryObj)
    let categoryInDb =await Category.findOne({$and:[{category:categoryObj.category},{"userData.email":categoryObj.userData.email}]});
    if(categoryInDb!=null){
        res.status(200).send({message:'Category existis already.',payload:categoryInDb});
    }else{
        let newCategory = new Category(categoryObj);
        let newCatDoc = await newCategory.save();
        res.status(201).send({message:'New category added!',payload:newCatDoc});
    }
}))

userApp.put('/modCategory',expressAsyncHandler(async(req,res)=>{
    const modifiedCategoryObj = req.body ;
    const latestCategoryObj = await Category.findByIdAndUpdate(modifiedCategoryObj._id,
        {...modifiedCategoryObj},
        {returnOriginal:false}
    );
    res.status(200).send({message:'Category Updated',payload:latestCategoryObj})
}))

userApp.post('/expense',expressAsyncHandler(async(req,res)=>{
    const expenseObj = req.body ;
    console.log(expenseObj.date)
    let expenseObjInDb = await Expense.findOne({date: expenseObj.date });

    if(expenseObjInDb){
        const category = expenseObj.expenses.category ;
        const amount = expenseObj.expenses.amount ;
        let expenseObjUpdatedDoc = await Expense.updateOne( {$and:[
            {"userData.email":expenseObj.userData.email},
            {date : expenseObj.date}]},
            { $push: { expenses: { category, amount } } }
        )
        res.status(201).send({message:'Expenses updated',payload:expenseObjUpdatedDoc})
    }else{
        let newExpenseObj = new Expense(expenseObj);
        let newExpenseObjDoc = newExpenseObj.save() ;
        console.log("that",newExpenseObjDoc)
        res.status(201).send({message:"Expense Object added",payload:newExpenseObjDoc})
    }

   
}))

userApp.get('/categories',expressAsyncHandler(async(req,res)=>{
    const {email,type} = req.query ;
    console.log(email,type)
    let listOfCategories = null ;
    if( type==='active' ){
        listOfCategories = await Category.find({$and:[{"userData.email":email},{isActive:true}]}) ;
    }else if(type==='inactive'){
        listOfCategories = await Category.find({$and:[{"userData.email":email},{isActive:false}]}) ; 
    }
    if( listOfCategories!=null ){
        res.status(200).send({message:'list of categories',payload:listOfCategories});
    }else{
        res.status(204).status({message:"No deleted Categories.",payload:null})
    }
}))

// get expenses from given starting date to ending Date :???
userApp.get('/expenses',expressAsyncHandler(async(req,res)=>{
    const { startDate,endDate,email } = req.query ;
    console.log("Hii")
   
    if(endDate!=null){
        const expensesFromDb = await Expense.find(
        {$and:[{
            
                date:{
                    $gte:startDate,
                    $lte:endDate
                }
        },{"userData.email":email}]},{expenses:1,date:1,_id:0}
        )
        console.log(expensesFromDb)
        if(expensesFromDb.length!=0){
            res.status(200).send({message:'expense Objects',payload:expensesFromDb});
        }else{
            res.send({message:'Expenses not found'})
        }
    }else{
        const expenseInDb = await Expense.findOne({$and:[{date:startDate},{"userData.email":email}]})
        if(expenseInDb){
            res.status(200).send({message:'Expense object',payload:expenseInDb.expenses});
        }else{
            res.send({message:'Expenses not found'})
        }
    }
}))
                      


module.exports = userApp ;


