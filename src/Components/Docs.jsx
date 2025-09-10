import React from "react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import {useParams} from "react-router-dom"
import { useEffect } from "react";
import socket from "./socket";
function Docs(){
    const [value, setValue] = React.useState('');
    const {id} = useParams();
   
    useEffect(()=>{
        socket.emit("join-doc",id);

    },[id]);
    useEffect(()=>{

        getData();

    async function getData(){
        let res = await fetch('http://localhost:3000/get/data',{
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body:JSON.stringify({id:id})
        })
        let data = res.json();
        data.then((d)=>setValue(d.docs));
    }
},[]);

    async function saveData(){
        console.log(value);
        let obj = {
            docs : value,
            idd : id
        }
        let res = await fetch('http://localhost:3000/set/data',{
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body:JSON.stringify(obj)     
        })
        let data = res.json();
        data.then((d)=>console.log(d));
        console.log(data);
    }
    return(
        <div>
            <div>
            <h1>Google Docs</h1> 
            <button onClick={saveData}>Save</button>
            </div>
            <ReactQuill theme="snow" value={value} onChange={setValue} style={{height:"500px" , margin:"50px"}}/>
        </div>
    );
}
export default Docs;
