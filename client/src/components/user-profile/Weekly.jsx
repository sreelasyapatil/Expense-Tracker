import {useContext,useState,useEffect} from 'react'
import { startAndEndDate,createDateString } from '../functions/Dates'
import DatePicker from 'react-datepicker'
import "react-datepicker/dist/react-datepicker.css";
import { userContextObj } from '../../context/UserContext';
import { FaCalendarAlt } from "react-icons/fa";
import axios from 'axios';
import { DataSum } from '../functions/DataSum';
import CWP from './CWP';
import DWP from './DWP';


function Weekly() {

  const { currentUser } = useContext(userContextObj);
  const [ selectedDate,setSelectedDate ] = useState(new Date());
  const [err,setErr] = useState(null);
  const [week,setWeek] = useState(startAndEndDate(selectedDate));
  const [ categories,setCategories ] = useState([]) ;
  const [ amounts,setAmounts ] = useState([]) ;
  const [ dates, setDates ] = useState([]);
  const [ amountsDW,setAmountsDW ] = useState([]);

  useEffect(()=>{
    if( currentUser && currentUser.email ){
      getExpensesOfWeek();
    }
  },[currentUser,week])

  async function finalObject(data){
    const { Categories,Amounts,dates,amounts } = DataSum(data) ;
    setCategories([...Categories]);
    setAmounts([...Amounts]);
    setDates([...dates]);
    setAmountsDW([...amounts]);
  }

  async function getExpensesOfWeek() {
    const {start,end} = week ;
    let res = await axios.get('http://localhost:3000/user-api/expenses',{
      params:{
        startDate:start,
        endDate:end,
        email:currentUser.email 
      }
    })
    const {message} = res.data ;
    if( message==="expense Objects" ){
      finalObject(res.data.payload);
      console.log(res.data.payload);
      setErr(null);
    }else{
      setErr(message)
    }
  }

  return (
    <div className='container m-3' >

    <h1 className="d-3 my-2">Select date:</h1>
    <FaCalendarAlt />
    
    <DatePicker
      className='border border-dark rounded mx-2'
      selected={selectedDate}
      onChange={(date)=>{setSelectedDate(createDateString(date));setWeek(startAndEndDate(date))}}
      dateFormat="dd/MM/yyyy"
      placeholderText="select a date"
    ></DatePicker>

    <hr className='w-75' />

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

export default Weekly