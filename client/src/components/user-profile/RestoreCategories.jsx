import {useState,useContext, useEffect} from 'react'
import axios from 'axios';
import { userContextObj } from '../../context/UserContext'
import './Category.css';
import { MdOutlineSettingsBackupRestore } from "react-icons/md";
import { useNavigate } from 'react-router-dom'


function RestoreCategories() {

    const [ deletedCategory, setDeletedCategory ] = useState([]);
    const [ isRestore,setIsRestore ] = useState(null);
    const { currentUser } = useContext(userContextObj);
    const navigate = useNavigate();

    async function getDeletedCategories() {
        let res = await axios.get('http://localhost:3000/user-api/categories',{
            params:{
                email:currentUser.email ,
                type:'inactive'
            }
        })
        const { message } = res.data ;
        if( message==='list of categories' ){
            setDeletedCategory(res.data.payload);
        }

    }

    useEffect(()=>{
        if(currentUser && currentUser.email){
            getDeletedCategories();
        }
    },[currentUser])

    async function restoreCategory(categoryObj) {
        categoryObj.isActive = true ;
        let res = await axios.put('http://localhost:3000/user-api/modCategory',categoryObj) ;
        const { message, payload } = res.data ;
        if( message=='Category Updated' ){
            getDeletedCategories();
        }
    }


  return (
    <div className='container w-75 my-2' >
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3">
                {
                    deletedCategory.map((cate,index)=> <div className='col' key={index} onClick={()=>setIsRestore(index)} >
                        <div className="category">
                            {cate.category}
                            {
                                isRestore === index && <button onClick={()=>{restoreCategory(cate)}} className='btn' ><MdOutlineSettingsBackupRestore size={20} /></button>
                            }
                        </div>
                    </div> )
                }
        </div>
        <button className="my-2 btn btn-primary" onClick={()=>navigate('../category')} >categories</button>
    </div>
  )
}

export default RestoreCategories