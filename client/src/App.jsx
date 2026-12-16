import { useState } from 'react'
import { Route , Routes } from "react-router-dom";
import './App.css'
import Navbar from './components/Navbar'
import Layout from './components/Layout';
import Home from './pages/Home';
import Menu from './pages/Menu';


function App() {
 

  return (
    <div>

      <Routes>

         <Route path='/'  element={<Layout/>}>

            <Route path="/" element={<Home/>}/> 
            <Route path="/Menu" element={<Menu/>}/> 

         </Route>


      </Routes>
     
    </div>
  )
}

export default App
