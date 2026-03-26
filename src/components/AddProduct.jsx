import React from 'react'
import data from "../data/db.json"
import { addProducts } from '../api/api'
const AddProduct = () => {
    const [name,setName]=React.useState('')
    const[price,setPrice]=React.useState(0)
    const [category,setCategory]=React.useState('')
    const handleSubmit = async (e) => {
        e.preventDefault()
        const newProduct ={
            id: data.products.length+1,
            product:name,
            price:price,
           category:category
        
        };
        // data.products,push(newProduct)
        try{
            await addProducts(newProduct)
        alert('Product added successfully')
        setName('')
        setPrice(0)
        setCategory('')}
        catch(e){
            alert("Failed to add product")
        }
    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <h1>Add Product</h1>
            <label>Product Name:</label>
            <input type="text" name="product" value={name} onChange={(e)=>setName(e.target.value)}/><br/>
            <label>Category:</label>
            <input type="text" name="category" value={category}onChange={(e)=>setCategory(e.target.value)}/><br/>
             <label>Price:</label>
            <input type="number" name="price" value={price}onChange={(e)=>setPrice(e.target.value)}/><br/>
         <button type="submit">Submit</button>
         </form>
  </div>
  )
}

export default AddProduct