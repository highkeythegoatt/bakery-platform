import { useState } from 'react'
import { Route, Routes } from "react-router-dom";
import './App.css'
import Navbar from './components/Navbar'
import Layout from './components/Layout';
import Home from './pages/Home';
import Menu from './pages/Menu';
import ProductDetails from './pages/ProductDetails';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';
import AdminDashboard from './pages/AdminDashboard';

function App() {


  return (
    <div>

      <Routes>

        <Route path='/' element={<Layout />}>

          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/menu/:id" element={<ProductDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path='/admin' element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
          />
        </Route>


      </Routes>

    </div>
  )
}

export default App
