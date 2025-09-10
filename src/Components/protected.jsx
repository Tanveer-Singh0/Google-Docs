import react,{useState,useEffect} from 'react'
import { Navigate } from 'react-router-dom';
function Protected({children}){

    const [autherized,setAuthorized] = useState(null)

    useEffect(()=>{

        const token = localStorage.getItem('token');
        if(!token){
            setAuthorized(false);
            return;
        }
        fetch('http://localhost:3000/login/dash',{
            method:'GET',
            headers:{'Content-Type':'application/json' , 'Authorization' : `Bearer ${token}`},
              }).then((res)=>res.json()).then((data)=>{
                if(data.message == "Token is valid")
                setAuthorized(true);
                else
                setAuthorized(false);
                }).catch((err)=>{console.log(err)});
    },[])
    if (autherized === null) {
    return <div>Loading...</div>; 
}
    if(!autherized){
        return <Navigate to = "/login" />
    }
    return children
}

export default Protected;