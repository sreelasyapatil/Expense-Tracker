require('dotenv').config();

const exp = require('express') ;
const app = exp() ;
const cors = require('cors') ;
app.use(cors());
const userApp = require("./Apis/userApi")

const port = process.env.PORT || 4000

const mongoose = require('mongoose') ;

mongoose.connect(process.env.DBURL)
.then(()=>{
    console.log('DataBase connection succesfull!');
    app.listen(port,()=>console.log(`server is listening on ${port}`));
}).catch(err=>{
    console.log('An error occured:',err)
})

app.use((err,req,res,next)=>{
    console.log("Err obj in express error handler",err);
    res.send({message:"error occured",payload:err.message});
})

app.use('/user-api',userApp)
