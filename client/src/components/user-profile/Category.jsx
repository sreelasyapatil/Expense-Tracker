import {useState,useEffect,useContext} from 'react'
import axios from 'axios'
import { userContextObj } from '../../context/UserContext'
import { FaPlus } from "react-icons/fa";
import { MdRefresh, MdRestore } from "react-icons/md";
import { set, useForm } from 'react-hook-form';
import './Category.css' ;
import { MdDelete } from "react-icons/md";
import { useNavigate } from 'react-router-dom'
import { getCategories } from '../functions/category'

function Category() {

  const navigate = useNavigate();
  const [category,setCategory] = useState([]);
  const [ addCate,setAddCate ] = useState(false);
  const [mess,setMess] = useState(''); 
  const [err,setErr] = useState('');
  const { currentUser } = useContext(userContextObj);
  const { handleSubmit,register } = useForm();
  const [editingIndex, setEditingIndex] = useState(null);
  const [editedCategory, setEditedCategory] = useState('');
  const [ showOptions, setShowOptions ] = useState(false);


  useEffect(()=>{
    console.log(currentUser)
    if(currentUser && currentUser?.email)
    getCategories(currentUser.email,setCategory,setErr);
  },[addCate,currentUser])

  function addCat(){
    setAddCate(true);
  }

  async function addCategory(categoryObj){

    if(currentUser && currentUser?.email){
      categoryObj.userData = {
        firstName: currentUser.firstName ,
        email : currentUser.email 
      }

      let res = await axios.post('http://localhost:3000/user-api/category',categoryObj);
      const { message,payload } = res.data ;
      setMess(message);
      setAddCate(false);
    }
    


  } 

  async function handleDelete(categoryObj) {
    categoryObj.isActive = false ;
    let res = await axios.put('http://localhost:3000/user-api/modCategory',categoryObj) ;
    if( res.data.message == 'Category Updated' ){
      getCategories();
    }
  }

  async function updateCategory( catObj , modifiedCategory ) {
    catObj.category = modifiedCategory ;
    let res = await axios.put('http://localhost:3000/user-api/modCategory',catObj) ;
    const { message } = res.data ;
    if( message==='Category Updated' ){
      getCategories();
    }
    setEditingIndex(null);
  }

  function viewOptions(){
    setShowOptions(true);
  }

  return (
    <div className='container w-75' >
        {
          category ? 
    <div className='row row-cols-1 row-cols-sm-2 row-cols-md-3 my-3'>
        {
            category.map((cate,index)=> <div className='col' key={index} onClick={viewOptions} onDoubleClick={()=>{ setEditingIndex(index); setEditedCategory(cate.category); }} >
              {console.log(cate.category)}
              {
                editingIndex === index ? <>
                <input
                  type='text'
                  className='category'
                  value={editedCategory}
                  onChange={(e)=>setEditedCategory(e.target.value)}
                  onBlur={() => updateCategory(cate, editedCategory)} 
                  autoFocus
                />
                </>
                : <div className="category">
                  {
                    showOptions ? <>
                      <div className='d-flex align-items-center text-center' >
                        {cate.category}
                        <button className="btn" onClick={()=>{handleDelete(cate)}}  >
                          <MdDelete />
                        </button>
                      </div>
                    </>:<>
                      {cate.category}
                    </>
                  }
                </div>
              }
            </div> )
        }
          </div>
          :<>
          <small className="text-danger">categories not found</small>
          </>
        }
        <br />

        <button className="my-2 btn btn-primary" onClick={()=>addCat()} ><FaPlus size={25} /></button>
        <button className="my-2 btn btn-warning mx-3" onClick={()=>{navigate('../restore')}} ><MdRestore size={25} /></button>

        {
          addCate && <div className="form">
            <form className="form-inline" onSubmit={handleSubmit(addCategory)} >
              <div className="form-group  ">
                <label className="sr-only">Add category</label>
              </div>
              <div className="form-group d-flex">
              <input type="text" {...register('category',{required:true, minLength:2})} placeholder='category' className="form-control w-25 my-2" />
              <button type='submit' className="btn btn-primary mx-2">Add</button>
              </div>
            </form>
          </div>
        }

    </div>
  )
}

export default Category