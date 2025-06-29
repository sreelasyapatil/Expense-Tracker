import {useState,useEffect,useContext} from 'react'
import axios from 'axios';
import {userContextObj} from '../../context/UserContext';
import Bars from '../common/Bars';
import Pies from '../common/Pies';
import DatePicker from 'react-datepicker'
import "react-datepicker/dist/react-datepicker.css";
import { FaCalendarAlt } from "react-icons/fa";
import { createToday,createDateString } from '../functions/Dates' ;



function Daily() {

  const [ expense,setExpense ] = useState() ;
  const [ err,setErr ] = useState('');
  const { currentUser } = useContext(userContextObj);

  const [selectedDate, setSelectedDate] = useState(createToday());

  
  useEffect(()=>{
    if(currentUser && currentUser?.email){
      console.log(selectedDate)
      getExpensesByDate();
    }
  },[currentUser,selectedDate])


  async function getExpensesByDate() {

    let res = await axios.get('http://localhost:3000/user-api/expenses',{
      params:{
        startDate: selectedDate,
        email: currentUser.email
      }
    })
    const {message} = res.data ;
    if( message==='Expense object' ){
      const {payload} = res.data ;
      
      setExpense(payload);
      console.log('expense object:',payload)
      setErr(null);

     }else{
        setErr(message);
        setExpense(null)
     }
  }

  return (
    <div className='container m-3'>
      <h1 className="d-3 my-2">Select date</h1>
      <FaCalendarAlt />
       <DatePicker
       className='border border-dark rounded mx-1'
        selected={selectedDate}
        onChange={(date) => setSelectedDate(createDateString(date))}
        dateFormat="dd/MM/yyyy"
        placeholderText="select a date"
      />
      <br />
      {
        err && <small className="text-danger my-3 mx-3">{err} on {selectedDate}</small>
      }
      {  expense && <div>
        <Bars  labels={expense.map(expObj => expObj.category)} data={expense.map(expObj=>expObj.amount)} />
        <Pies  labels={expense.map(expObj => expObj.category)} data={expense.map(expObj=>expObj.amount)} />

      </div> 
      }
       
    </div>
  )
}

export default Daily