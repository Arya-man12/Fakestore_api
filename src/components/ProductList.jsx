import React,{ useState,useEffect } from 'react';
import { getProducts } from '../api/api';
const ProductList = () => {
//   return (
//     <div>
//     <h1>ProductList</h1>
//     {
//     data.products.map((product) => (
//         <div key={product.id}>
//           <h2>{product.product}</h2>
//           <p>Price: ${product.price}</p> 
//           <p>Category: ${product.category}</p> 
//         </div>
//     )
//   )}
//   </div>
// )
const [products,setProducts]=useState([]);
const [editId,setEditId]=useState(null);
const [editForm,setEditForm]=useState({product: '',price: '',category:''})
useEffect(() => {
  const fetchProducts = async () => {
    try{
      const data= await getProducts();
      setProducts(data);

    } catch(error){
      console.error("Failed to lauch product")
    }
  };
fetchProducts();
},[]);
const handleEditClick = (product) => {
  setEditId(product.id);
  setEditForm({
    product: product.product,
    price: product.price,
    category: product.category,
  });
};

const handleEditChange = (e) => {
  const { name, value } = e.target;
  setEditForm((prev) => ({ ...prev, [name]: value }));
};

const handleEditSubmit = (e) => {
  e.preventDefault();
  setProducts((prevProducts) =>
    prevProducts.map((p) =>
      p.id === editId
        ? { ...p, product: editForm.product, price: editForm.price, category: editForm.category }
        : p
    )
  );
  setEditId(null);
  setEditForm({ product: '', price: '', category: '' });
};

const handleCancelEdit = () => {
  setEditId(null);
  setEditForm({ product: '', price: '', category: '' });
};

const handleDelete = (id) => {
  setProducts(products.filter((p) => p.id !== id));
};

return (
  <div>
    <h1>ProductList</h1>
    {products.length === 0 ? (
      <p>No products available.</p>
    ) : (
      products.map((product) => (
        <div key={product.id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
          {editId === product.id ? (
            <form onSubmit={handleEditSubmit}>
              <div>
                <label>
                  Name: <input name="product" value={editForm.product} onChange={handleEditChange} />
                </label>
              </div>
              <div>
                <label>
                  Price: <input name="price" value={editForm.price} onChange={handleEditChange} />
                </label>
              </div>
              <div>
                <label>
                  Category: <input name="category" value={editForm.category} onChange={handleEditChange} />
                </label>
              </div>
              <button type="submit">Save</button>
              <button type="button" onClick={handleCancelEdit}>Cancel</button>
            </form>
          ) : (
            <>
              <h2>{product.product}</h2>
              <p>Price: ${product.price}</p>
              <p>Category: {product.category}</p>
              <button onClick={() => handleEditClick(product)}>Edit</button>
              <button onClick={() => handleDelete(product.id)}>Delete</button>
            </>
          )}
        </div>
      ))
    )}
  </div>
);
}
export default ProductList