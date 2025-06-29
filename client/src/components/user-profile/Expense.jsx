import {useState,useContext, useEffect} from 'react'
import axios from 'axios'
import { userContextObj } from '../../context/UserContext'
import { useForm } from 'react-hook-form'
import { getCategories } from '../functions/category'

function Expense() {

  const { currentUser } = useContext(userContextObj);
  const [ category,setCategory ] = useState([]);
  const { register,handleSubmit,formState:{errors} } = useForm();
  const [ error,setError ] = useState({})
  const [ message,setMessage ] = useState('');
  const [ showAlert, setShowAlert ] = useState(false);

  function handleAlert(){
    setShowAlert(true);
    setTimeout(()=>{ setShowAlert(false);
      {window.location.reload()}
    }, 1500 ); // 1.5 seconds 
  }

  useEffect(()=>{
    if(currentUser && currentUser.email ){
      getCategories(currentUser.email,setCategory,setError);
    }
  },[currentUser])

  async function addExpense(expenseObj) {
    
    const expenseObject={
      userData:{firstName: currentUser.firstName ,
      email : currentUser.email }
    }
    expenseObject.expenses = {
      category : expenseObj.category ,
      amount : expenseObj.amount  
    }
    const currentDate = new Date() ;
  
    const today = currentDate.getFullYear()+"-" +
                  (currentDate.getMonth()+1)+"-"+
                  currentDate.getDate() ;

    console.log(today)
    expenseObject.date = today ;

        
    let res = await axios.post('http://localhost:3000/user-api/expense',expenseObject) ;
    const { message } = res.data ;
    if( message==='Expenses updated' || message==='Expense Object added' ){
      setMessage(message);
      handleAlert();
    }
    
  }


  return (
    <div className='container w-75 my-5' >
      <h1 className="text-dark display-5">Add Expense</h1>
      <hr />
      <form className="form-row align-items-center" onSubmit={handleSubmit(addExpense)} >
        <div className="form-group">
          <label className="mr-sm-2 mx-3 fs-5">Select category:</label>
          <select defaultValue="" className="form-control w-auto mx-3 my-1 custom-select mr-sm-2" {...register('category',{required:true})}  >
            <option value="" disabled >Choose...</option>
            {
              category.map((cate)=> 
                <option value={cate.category} key={cate._id}> {cate.category} </option>
               )
            }
          </select>
        </div>

          <br />
          <div className="form-group col-auto mx-3">
            <label className="col mr-sm-2 fs-5">Enter amount:</label>
            <input 
              type="text" 
              placeholder='Enter amount' 
              className="form-control w-auto my-1" 
              {...register('amount',{required:true, maxLength:{value:8, message:'Enter less than 8 digit amount'}})}/>
              {
                errors.amount && <small className="text-danger">{errors.amount.message}</small>
              } 
              <button className="btn btn-primary my-1" type='submit' >Add</button>
          </div>


      </form>
      {
         showAlert && <div style={{ 
          position: "fixed", top: "20px", right: "20px", 
          background: "red", color: "white", padding: "10px",
          borderRadius: "5px"
        }} >
          {message}
         </div>
      }
    </div>
  )
}

export default Expense