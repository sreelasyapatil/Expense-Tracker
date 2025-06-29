import {createContext,useState,useEffect} from 'react'
export const userContextObj = createContext();

function UserContext({children}) {

  let [ currentUser, setCurrentUser ] = useState({
    firstName:'',
    lastName:'',
    email:'',
    profileImageUrl:'',
    isActive:''
  })

  useEffect(()=>{
    const userInStorage = localStorage.getItem('currentUser') ;
    if(userInStorage){
        setCurrentUser(JSON.parse(userInStorage)) ;
    }
  },[])

  return (
    <userContextObj.Provider value={{currentUser,setCurrentUser}} > 
        {children}
    </userContextObj.Provider>
  )
}

export default UserContext