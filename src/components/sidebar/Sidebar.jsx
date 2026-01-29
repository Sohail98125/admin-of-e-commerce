import React from 'react'
import './Sidebar.css'
import { useNavigate,Link } from 'react-router-dom'
const Sidebar = () => {
const navigate = useNavigate()

const handleLogOut= ()=>{
    localStorage.removeItem('admin')
    navigate('/')
}
  return (
    <div className='sidebar'>
        <div className='sidebar-title'>ADMIN PANEL</div>
        <ul>
            <li> <Link to ='/dashboard'> Dashboard</Link></li>
            <li> <Link to='/dashboard/user'> User</Link> </li>
            <li> <Link to='/dashboard/product'> Product</Link> </li>
            <li> <Link to = '/dashboard/order'> Order</Link> </li>
        </ul>
        <button className='logout-btn' onClick={handleLogOut}>LOGOUT</button>
    </div>
  )
}

export default Sidebar