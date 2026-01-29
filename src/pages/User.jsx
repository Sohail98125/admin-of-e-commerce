import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Sidebar from '../components/sidebar/Sidebar'
import Navbar from '../components/navbar/Navbar'
import Loader from '../components/loader/Loader'
import './User.css'

const User = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)


  const fetchUser = async () => {
    try {
      setLoading(true)
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/admin/user`);
      setUsers(res.data.users);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => {
    fetchUser();
  }, [])

  //change role
  const changerole = async (id, role) => {
    try {
      const response = await axios.put(`${import.meta.env.VITE_API_URL}/admin/user/${id}/role`, { role })
      setUsers(users.map((u) => u._id === id ? { ...u, role } : u))
      alert("Role changed successfully")
      setLoading(false)
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false)
    }
  }
  //BLOCK /UNBLOCK
  const toggleBlock = async (id, isBlocked) => {
    try {
      const response = await axios.put(`${import.meta.env.VITE_API_URL}/admin/user/${id}/block`, { isBlocked })
      setUsers(users.map((u) => u._id === id ? { ...u, isBlocked } : u));
      alert("User status changed succcessfully")
      setLoading(false)
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false)
    }
  }

  //DELETE user
  const deleteUser = async (id) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/admin/user/${id}`, {
        method: 'DELETE'
      })
      fetchUser();
    } catch (error) {
      console.error(error);
    }
  }
  return (
    <div className='user'>
      <Sidebar />
      <div className=' user-content'>
        <Navbar title="User" />
        <div className='main-content'>
          <h3> Manage Users</h3>
          {loading ? (
            <Loader  text='Loading users...'/>
          ) : (
            <table className='user-table'>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u, index) => (
                  <tr key={u._id} >
                    <td>{index + 1}</td>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td>{u.role}</td>
                    <td>{u.isBlocked}</td>
                    <td>
                      <select value={u.role} onChange={(e) => changerole(u._id, e.target.value)} className='role-btn'>
                        <option value="Admin">Admin</option>
                        <option value="User">User</option>
                      </select>
                      <select value={u.isBlocked} onChange={(e) => toggleBlock(u._id, e.target.value)} className='block-btn'>
                        <option value="Block">Block</option>
                        <option value="Active">Active</option>
                      </select>
                      <button onClick={() => deleteUser(u._id)} className='user-delete-btn'>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}

export default User