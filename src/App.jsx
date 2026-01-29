import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
// import './App.css'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
// import AdminRoute from './pages/AdminRoute'
import User from './pages/User'
import Product from './pages/Product'
import Order from './pages/Order'
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path = '/' element = {<Login />} />
        <Route path = '/dashboard' element = {<Dashboard/>}/>
        <Route path = '/dashboard/user' element = {<User />} />
        <Route path = '/dashboard/product' element = {<Product />} />
        <Route path = '/dashboard/order' element = {<Order />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App