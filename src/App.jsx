import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Docs from "./Components/Docs";
import Login from "../public/login";
import Sign from "../public/Sign";
import ShareDoc from "./Components/ShareDoc";
import Documents from "./Components/Documents";
import Protected from "./Components/protected";

function App(){
  return(
   
      <Router>
      <Routes>
        <Route path="/" element={<Sign/>}></Route>
        <Route path="/login" element={<Login/>}></Route>
        <Route path="/document" element={
          <Protected>
            <Documents/>
          </Protected>
        } />
        <Route path="/Docs/:id" element={<Docs/>}></Route>
        {/* <Route path="/document" element={<Documents/>}></Route>     */}
        <Route path="/ShareDoc/:id" element={<ShareDoc/>}></Route>
      </Routes>
      </Router>
    
   
  )
}

export default App;  