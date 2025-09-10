import React from "react";
import { Navigate, useNavigate } from "react-router-dom";
function Sign(){
    const navigate = useNavigate();
   async function handle(){
        let obj = {
            name : document.querySelectorAll("input")[0].value,
            username : document.querySelectorAll("input")[1].value, 
            password : document.querySelectorAll("input")[2].value  
        }  
        console.log(obj);
        let responce = await fetch('http://localhost:3000/sign/auth',{
            method : 'POST',
            headers : {
                'Content-Type' : 'application/json'
            },
            body : JSON.stringify(obj)
        })
        let data = await responce.json();
        if(responce.status == 200){
            alert(data.message);
          navigate('/login');
        }

    }
    return(
        <div style={{marginLeft:"35%" , marginTop:"7%", border:"2px solid white" , padding:"5%", width:"200px" , borderRadius:"10px"}}>
        <h1>Sign Up </h1>
        <input type="text" placeholder="Enter Name ..." /><br /><br />
        <input type="text" placeholder="Enter Username" /><br /><br />
        <input type="password" placeholder="Enter Password" /><br /><br />
        <button onClick={handle}>Sign Up</button>
        </div>
    );
}
export default Sign;