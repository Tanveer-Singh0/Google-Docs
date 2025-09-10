import React from "react";
import {useState,useEffect} from "react";
import { useParams } from "react-router-dom";

import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";

function ShareDoc(){

    const[value,setValue] = useState(0);

    const {id} = useParams();
 
useEffect(()=>{

    async function shared(){
        try{
        console.log(id);
       let res = await fetch(`http://localhost:3000/share/${id}`)
        res = await res.json();
        setValue(res)
        }  
        catch(err){
            console.log(err);
        }
    }
    shared();

},[])

async function saveData(id){

    let temp = `http://localhost:5173/ShareDoc/${id}`;

    const obj = {
        idd : temp,
        docs : value,
    }
    console.log(obj)
    let data = await fetch("http://localhost:3000/share/setdata",{
        method : "POST",
        headers : {'Content-Type':'application/json'},
        body : JSON.stringify(obj)
    })
    data = await data.json();
    alert("Data is saved successfully");
}

return(
    <div>

        <h1>Google Docs</h1> 
            <button onClick={(e)=>{saveData(id)}}>Save</button>
            <ReactQuill theme="snow" value={value} onChange={setValue} style={{height:"500px" , margin:"50px"}}/>

    </div>

);

}

export default ShareDoc;