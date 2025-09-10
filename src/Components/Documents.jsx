import React from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Documents.css";
function Documents() {
  const navigate = useNavigate();
  const [tittle, setTittle] = useState("");
  const [doc, setDoc] = useState([]);
  const [randomString,setRandom] = useState("");
  const [current_id,setCurrent] = useState("");
  const [currentTittle,setcurrentTittle] = useState("");

  let data = localStorage.getItem('current');
  data=JSON.parse(data);

  async function openDocument(id,tittle){
    let data = await fetch("http://localhost:3000/set/docsTittle",{
      method : "POST",
      headers : {'Content-Type':'application/json'},
      body : JSON.stringify({tittle:tittle,id:id})
    })
  data=await data.json();
  console.log(data);
    navigate(`/Docs/${id}`)
  }


  useEffect(() => {
    const getData = async () => {
      
  let datta = localStorage.getItem('current');
  datta=JSON.parse(datta);
      const email = datta.email;
      let res = await fetch("http://localhost:3000/get/tittle",{
        method:"POST",
        headers:{'Content-Type':'application/json'},
        body : JSON.stringify({email})
      });
      let data2 = await res.json();
      if (res.status == 200) setDoc(data2);
      else {
        alert(data2.message);
      }
    };
    getData();
  }, []);
  

  async function shareDocument(id,title){


    setcurrentTittle(title);

    console.log(currentTittle)

function generateRandomString(length = 16){
  const array = new Uint8Array(length)
  crypto.getRandomValues(array);
  return Array.from(array, (byte) => byte.toString(16).padStart(2, '0')).join('');
}
let randomString =`http://localhost:5173/ShareDoc/${generateRandomString()}`
   setCurrent(id);
   setRandom(randomString);
}

  async function createTittle() {
    
  let datta = localStorage.getItem('current');
  datta=JSON.parse(datta);
    alert(tittle);
    let obj = {
        tittle : tittle,
        email : datta.email
    }

    let res = await fetch("http://localhost:3000/set/tittle", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify( obj ),
    });
    let data = await res.json();
    if(res.status == 200)
         setDoc([...doc, obj]);
        refresh();
  }

 async function copyLink(link){

    navigator.clipboard.writeText(link)
    .then(()=>{
         alert('Link is saved');
    })
    .catch(()=>{
      alert('Link is not saved');
    })
  
    console.log(current_id)

   let obj = {
    link : link,
    email : data.email,
    title : currentTittle
   }

   console.log("OBJ",obj);
  
  let res = await fetch("http://localhost:3000/update/link",{
    method : "POST",
    headers : {'Content-Type':'application/json'},
    body : JSON.stringify(obj)
  })
  res = await res.json();
  console.log(res);
  }

  return (
    <div id="main">
      <ul>
        {doc.map((docs,index) => {
          return (
            <li key={docs._id}>
              {docs.tittle}
              <button onClick={(e)=>{shareDocument(docs._id,docs.tittle)}}>Share</button>
              <button onClick={(e)=>{openDocument(docs._id,docs.tittle)}}>Open</button>
            </li>
          );
        })}
          
      </ul>
      <br /><br />
      <div>
        <h3>{randomString}</h3>
        <button onClick={(e)=>copyLink(randomString)}>Copy</button> <br /> <br />
      </div>
      <h1>Welcome {data.name}</h1>
      <h1>Create New Documents</h1>
      <input
        type="text"
        onChange={(e) => setTittle(e.target.value)}
        placeholder="Document Tittle..."
      />
      <br /> <br />
      <button onClick={(e)=>createTittle(e.target.value)}>Create Document</button>
    </div>
  );
}
export default Documents;
