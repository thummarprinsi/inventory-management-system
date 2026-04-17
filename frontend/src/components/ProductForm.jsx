
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const ProductForm = () => {
  const [product, setProduct] = useState({ productname: '', price: '', quantity: '', imageurl: '' });
  const { id } = useParams(); // To check if we are editing
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      axios.get(`http://localhost:5000/api/product/${id}`)
        .then(res => setProduct(res.data))
        .catch(err => console.log(err));
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) {
        await axios.put(`http://localhost:5000/api/product/update/${id}`, product);
      } else {
        await axios.post('http://localhost:5000/api/product/create', product);
      }
      navigate('/'); 
    } catch (err) {
      console.error("Error saving product", err);
    }
  };

 return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">
          {id ? 'Update Product' : 'Add New Product'}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Product Name</label>
            <input 
              type="text" 
              className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:ring-blue-500 focus:border-blue-500"
              value={product.productname} 
              onChange={(e) => setProduct({...product, productname: e.target.value})} 
              required 
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Price</label>
              <input 
                type="number" 
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                value={product.price} 
                onChange={(e) => setProduct({...product, price: e.target.value})} 
                required 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Quantity</label>
              <input 
                type="number" 
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                value={product.quantity} 
                onChange={(e) => setProduct({...product, quantity: e.target.value})} 
                required 
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Image URL</label>
            <input 
              type="text" 
              className="mt-1 block w-full border border-gray-300 rounded-md p-2"
              value={product.imageurl} 
              onChange={(e) => setProduct({...product, imageurl: e.target.value})} 
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
              {id ? 'Save Changes' : 'Add to Inventory'}
            </button>
            <button type="button" onClick={() => navigate('/')} className="w-full bg-gray-200 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-300 transition">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;