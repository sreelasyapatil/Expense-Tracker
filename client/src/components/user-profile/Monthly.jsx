import { useState,useContext, useEffect } from 'react'
import DatePicker from 'react-datepicker' ;
import 'react-datepicker/dist/react-datepicker.css' ;
import axios from 'axios';
import { userContextObj } from '../../context/UserContext';
import { DataSum } from '../functions/DataSum';
import CWP from './CWP';
import DWP from './DWP' ;
import { monthDates } from '../functions/Dates';

function Monthly() {

  const [ selectedDate,setSelectedDate ] = useState(new Date());
  const [ month,setMonth ] = useState(monthDates(selectedDate));
  const { currentUser } = useContext(userContextObj);
  const [ err,setErr ] = useState(null);
  const [ categories,setCategories ] = useState([]) ;
  const [ amounts,setAmounts ] = useState([]) ;
  const [ dates, setDates ] = useState([]);
  const [ amountsDW,setAmountsDW ] = useState([]);

  useEffect(()=>{
    if( currentUser && currentUser.email ){
      getMonthsExpenseData();
    }
  },[month])

  function createExpenseModel(data){
    console.log(data);
    const { Categories,Amounts,dates,amounts } = DataSum(data) ;
    setCategories([...Categories]);
    setAmounts([...Amounts]);
    setDates([...dates]);
    setAmountsDW([...amounts]);
  }

  async function getMonthsExpenseData() {
    let res = await axios.get('http://localhost:3000/user-api/expenses',{
        params:{
          startDate:month.start,
          endDate:month.end,
          email:currentUser?.email
        }
    });
    const { message } = res.data ;

    if( message==="expense Objects" ){
      createExpenseModel(res.data.payload);
      console.log(res.data.payload);
    }else{
      setErr(message);
    }
  }

  return (
    <div className='container' >
      <h1 className="d-3 m-2">Select Month:</h1>
      <DatePicker className='border border-dark rounded mx-2'
        selected={selectedDate}
        onChange={(date)=>{setSelectedDate(date);setMonth( monthDates(date) );}}
        dateFormat="MM/yyyy"
        showMonthYearPicker
        showFullMonthYearPickers
      ></DatePicker>
       {
      (categories && amounts && dates && amountsDW ) && <>
        <h1 className="d-3 my-2">Category wise plots:</h1>
        <CWP categories={categories} amounts={amounts} />
        <h1 className="d-3 mt-4 mb-2">Date wise plots:</h1>
        <DWP dates={dates} amounts={amountsDW} />
      </>
    }
    </div>
  )
}

export default Monthly