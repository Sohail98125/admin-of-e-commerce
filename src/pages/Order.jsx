import React, { useEffect, useState } from 'react'
import './Order.css'
import axios from 'axios'
import Navbar from '../components/navbar/Navbar'
import Sidebar from '../components/sidebar/Sidebar'
import { ToastContainer, toast } from 'react-toastify';
import Loader from '../components/loader/Loader.jsx'
import 'react-toastify/dist/ReactToastify.css';

const Order = () => {
    const [order, setOrder] = useState([])
    const [loading, setLoading] = useState(true)

    const fetchOrders = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/all/orders`)
            setOrder(res.data.order)
            setLoading(false)
        } catch (error) {
            console.error("Error fetching orders", error)
        } finally {
            setLoading(false)
        }
    }
    //order update by id

    const handleUpdateOrder = async (id, newStatus) => {
        try {
            const res = await axios.put(`${import.meta.env.VITE_API_URL}/${id}`, { status: newStatus })
            setOrder(order.map((o) => o._id === id ? { ...o, status: newStatus } : o))
            if (res.data) {
                toast.success("order updated successfully")
            } else {
                alert("order not updated")
            }
            setLoading(false)
        } catch (error) {
            console.error("Error update order", error)
        } finally {
            setLoading(false)
        }
    }
    //delete order by id 

    const handleDeleteOrder = async (id) => {
        try {
            const res = await axios.delete(`${import.meta.env.VITE_API_URL}/${id}`)
            if (res.data) {
                toast.success("Order deleted successfully")
            } else {
                console.error("Order not deleted")
            }
            setLoading(false)
        } catch (error) {
            console.error("Error delete order", error)
        } finally {
            setLoading(false)
        }
    }
    useEffect(() => {
        fetchOrders()
    }, [])

    return (
        <div className='order'>
            <Sidebar />
            <div className='order-content'>
                <Navbar title='Orders' />
                <div className='main-content'>
                    <h3>Manage Orders</h3>
                    {loading ?
                        (<Loader text='Loading orders...'/>)
                        : order.length === 0 ? (
                            <p>No orders found</p>
                        ) : (
                            <table className='order-table'>
                                <thead>
                                    <tr>
                                        <th>USER ID</th>
                                        <th> CUSTOMER NAME</th>
                                        <th>ITEM</th>
                                        <th>AMOUNT</th>
                                        <th>STATUS</th>
                                        <th>PAYMENT</th>
                                        <th>CREATED AT</th>
                                        <th>SHIPPING ADDRESS</th>
                                        <th>PHONE</th>
                                        <th>ACTION</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {order.map((order) => {
                                        return (
                                            <tr key={order._id}>
                                                <td>{order.userId}</td>
                                                <td>{order.shippingInfo?.name}</td>
                                                <td>
                                                    <ul>{order.items.map((i, index) => (
                                                        <li key={index}>
                                                            PRODUCT ID :{i.productid},
                                                            QUANTITY : {i.quantity}
                                                        </li>
                                                    )
                                                    )}
                                                    </ul>
                                                </td>
                                                <td>{order.cartTotal}</td>
                                                <td>{order.status}</td>
                                                <td>{order.paymentMethod}</td>
                                                <td>{new Date(order.createdAt).toLocaleString()}</td>
                                                <td>{order.shippingInfo?.address}</td>
                                                <td>{order.shippingInfo?.phone}</td>
                                                <td>
                                                    <select className="update-btn" value={order.status} onChange={(e) => handleUpdateOrder(order._id, e.target.value)} >
                                                        <option value="pending">Pending</option>
                                                        <option value="processing">Processing</option>
                                                        <option value="shipped">Shipped</option>
                                                        <option value="delivered">Delivered</option>
                                                        <option value="cancelled">Cancelled</option>
                                                    </select>

                                                    <button className='order-delete-btn' onClick={() => handleDeleteOrder(order._id)}>Delete </button>
                                                </td>
                                            </tr>
                                        )
                                    })}
                                </tbody>
                            </table>
                        )}
                    <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />

                </div>
            </div>
        </div>
    )
}

export default Order