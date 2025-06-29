import { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { userContextObj } from '../../context/UserContext';
import { useUser } from '@clerk/clerk-react'
import axios from 'axios' ;


function Home() {

  const navigate = useNavigate();
  const { currentUser, setCurrentUser } = useContext(userContextObj) ;
  const { isLoaded,user } = useUser();

  useEffect(()=>{
    setCurrentUser({
      ...currentUser,
      firstName: user?.firstName ,
      lastName: user?.lastName ,
      email: user?.emailAddresses[0].emailAddress ,
      profileImageUrl: user?.imageUrl , 
      isActive: true 
    })
  },[isLoaded])

  useEffect(()=>{
    if(currentUser?.email){
      addUserToDb();
      navigate(`/user-profile/${currentUser.email}`) ;
    }
  },[currentUser])

  async function addUserToDb() {
    let res = await axios.post('http://localhost:3000/user-api/user',currentUser) 
    const { payload } = res.data ;

    // add user to local storage after adding it in database
    localStorage.setItem('currentUser',JSON.stringify(payload)) ;

  }

  return (
    <div className='container' >
      <h1 className="display-2 text-primary text-center">Expense-Tracker</h1>
    </div>
  )
}

export default Home