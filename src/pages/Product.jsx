import React, { useEffect, useState } from 'react'
import Sidebar from '../components/sidebar/Sidebar'
import Navbar from '../components/navbar/Navbar'
import axios from 'axios'
import Loader from '../components/loader/Loader'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './Product.css'

const Product = () => {
  const [product, setProduct] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({
    name: '',
    image: '',
    new_price: '',
    old_price: '',
    category: '',
  })
  const [editProduct, setEditProduct] = useState(null)
  useEffect(() => {
    fetchProduct()
  }, [])

  const fetchProduct = async () => {
    try {
      setLoading(true)
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/products/allproducts`)
      setProduct(res.data.products)

    } catch (error) {
      console.log("Error to fetched products", error.message)
    } finally {
      setLoading(false)
    }
  };
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleAddProduct = async (e) => {
    e.preventDefault()
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/api/products/addproduct`, form)
      setForm({
        name: '',
        image: '',
        new_price: '',
        old_price: '',
        category: '',
        popular: false
      })
      fetchProduct();
      toast.success("Product added successfully")
    } catch (error) {
      console.log("Error to add product", error.message)
    }
  }

  const handleEdit = async (product) => {
    setEditProduct(product._id)
    setForm({
      id: product._id || product.id,
      name: product.name,
      image: product.image,
      new_price: product.new_price,
      old_price: product.old_price,
      category: product.category,
      popular: product.popular
    })
  }

  const handleUpdateProduct = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.put(`${import.meta.env.VITE_API_URL}/api/products/${editProduct}`, form)
      setEditProduct(null)
      setForm({
        name: '',
        image: '',
        new_price: '',
        old_price: '',
        category: '',
        popular: false
      })
      fetchProduct();
      toast.success("Product updated successfully")
      console.log(res.data);

    } catch (error) {
      console.log("Error to update product", error.message)
    }
  }

  //delete product

  const handleDelete = async (_id) => {
    if (window.confirm("Are you sure you want to delete this product?"))
      try {
        const res = await axios.delete(`${import.meta.env.VITE_API_URL}/api/products/${_id}`)
        fetchProduct();
        toast.success("Product deleted successfully")
      } catch (error) {
        console.log('Error to delete product', error.message);
      }
  }

  return (
    <div className='product-container'>
      <Sidebar />
      <div className='product-content'>
        <Navbar title="Product" />
        <div className='main-content'>
          <h3> Manage Product</h3>
          <form className='product-form' onSubmit={editProduct ? handleUpdateProduct : handleAddProduct}>
            <input type="string" name='id' placeholder='ID' value={form._id} onChange={handleChange} />
            <input type="text" name='name' placeholder='Name' value={form.name || ""} onChange={handleChange} />
            <input type="text" name='image' placeholder='Image' value={form.image || ""} onChange={handleChange} />
            <input type="text" name='new_price' placeholder='New Price' value={form.new_price || ""} onChange={handleChange} />
            <input type="text" name='old_price' placeholder='Old Price' value={form.old_price || ""} onChange={handleChange} />
            <input type="text" name='category' placeholder='Category' value={form.category || ""} onChange={handleChange} />
            <input type="boolean" name='popular' placeholder='Popular' value={form.popular || ""} onChange={handleChange} />
            <button type='submit'> {editProduct ? "Update Product" : "Add Product"}</button>
          </form>
          {/* Product table */}
          {loading ? (
            <Loader  text='Loading products...'/>
          ) : (
            <table className='product-table'>
              <thead>
                <tr>
                  <th>Id</th>
                  <th>Name</th>
                  <th>Image</th>
                  <th>New-price</th>
                  <th>Old-price</th>
                  <th>Category</th>
                  <th>Action</th>
                  <th>Popular</th>
                </tr>
              </thead>
              <tbody>
                {product.map((p) => (
                  <tr key={p._id}>
                    <td>{p._id}</td>
                    <td>{p.name}</td>
                    <td> <img src={p.image} alt={p.name} /></td>
                    <td>{p.new_price}</td>
                    <td>{p.old_price}</td>
                    <td>{p.category}</td>
                    <td>{p.popular}</td>
                    <td>
                      <button onClick={() => handleEdit(p)} className='edit-btn' >Edit</button>
                      <button onClick={() => handleDelete(p._id)} className='delete-btn'>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
        </div>
      </div>
    </div>
  )
}

export default Product