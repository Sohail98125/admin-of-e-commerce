import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Loader from '../components/loader/Loader'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './Login.css'


const Login = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)

    const handleLogin = (e) => {
        e.preventDefault()
        if (!email || !password) {
            toast.error('All fields are required')
        }
        setLoading(true)
        setTimeout(() => {

            if (email === "sohailjakhal@gmail.com" && password === 'sohail@123') {
                localStorage.setItem('isAdmin', 'true')
                localStorage.setItem('admin', 'true')
                toast.success("Admin is here")
                setTimeout(()=>{
                    navigate('/dashboard')
                },800)
            } else {
                toast.error('Invalid Credentials')
            }
            setLoading(false)
        }, 1000)
    }
    return (
        <div className='login-container'>
            <h2>ADMIN LOGIN</h2>
            {loading ? (
                <Loader text='Logging you in...' />
            ) : (
                <form className='login-box' onSubmit={handleLogin}>
                    <input type="email" value={email} placeholder='Email' onChange={(e) => setEmail(e.target.value)} />
                    <input type="password" value={password} placeholder='Password' onChange={(e) => setPassword(e.target.value)} />
                    <button type='submit'>Login</button>
                </form>
            )}
              <ToastContainer position="top-right" autoClose={3000} />
        </div>
    )
}
export default Login