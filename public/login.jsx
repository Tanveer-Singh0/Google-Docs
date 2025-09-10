import React from "react";
import { Navigate, useNavigate } from "react-router-dom";

function Login(){
    const navigate = useNavigate();

    async function handle(){
        let obj = {
            email : document.querySelectorAll("input")[0].value, 
            password : document.querySelectorAll("input")[1].value  
        }    
        let res = await fetch('http://localhost:3000/login/auth',{
            method:'POST',
            headers:{'Content-Type':'application/json'},
             body:JSON.stringify(obj)
            })
        let data = await res.json();
        if(res.status == 200){
            localStorage.setItem('token',data.token);
            localStorage.setItem('current',JSON.stringify(data.user));
            navigate('/document');
        }
        else{
            alert(data.message);
        }
    }

    return(
        <div style={{marginLeft:"35%" , marginTop:"7%", border:"2px solid white" , padding:"5%", width:"200px" , borderRadius:"10px"}}>
        <h1>Login Page</h1>
        <input type="text" placeholder="Enter Username" /><br /><br />
        <input type="password" placeholder="Enter Password" /><br /><br />
        <button onClick={handle}>Login</button>
        </div>
    );
}
export default Login;