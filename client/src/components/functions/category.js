import axios from "axios";

export async function getCategories(email,setCategory,setErr) {
    let res = await axios.get('http://localhost:3000/user-api/categories',{
      params:{
        email:email ,
        type:'active'
      }
    }) ;
    const { payload } = res.data ;
    if( payload ){
      setCategory(payload);
      setErr(null);
    }else{
      setErr('No data found');
    }
  }
