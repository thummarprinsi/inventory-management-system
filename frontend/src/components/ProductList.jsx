import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const ProductList = () => {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    const res = await axios.get('http://localhost:5000/api/product');
    setProducts(res.data);
  };

  const deleteProduct = async (id) => {
    if (window.confirm("Are you sure?")) {
      await axios.delete(`http://localhost:5000/api/product/delete/${id}`);
      fetchProducts();
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Inventory Dashboard</h1>
        <Link to="/add" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
          + Add Product
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <div key={p._id} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition">
            <img src={p.imageurl} alt={p.productname} className="h-48 w-full object-cover" />
            <div className="p-4">
              <h3 className="text-xl font-semibold text-gray-800">{p.productname}</h3>
              <div className="flex justify-between mt-2">
                <span className="text-gray-500">Qty: {p.quantity}</span>
                <span className="text-green-600 font-bold">₹{p.price}</span>
              </div>
              <div className="mt-4 flex gap-2">
                <Link to={`/edit/${p._id}`} className="flex-1 text-center bg-gray-100 text-gray-700 py-2 rounded hover:bg-gray-200">Edit</Link>
                <button onClick={() => deleteProduct(p._id)} className="flex-1 bg-red-50 text-red-600 py-2 rounded hover:bg-red-100">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;