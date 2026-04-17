import { Link, Route, Routes } from "react-router-dom"
import ProductForm from "./components/ProductForm.jsx"
import ProductList from "./components/ProductList.jsx"


function App() {

  return (
    <>
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      
      <nav className="bg-white shadow-sm border-b border-gray-200 px-8 py-4 flex justify-between items-center mb-6">
        <Link to="/" className="text-2xl font-extrabold text-blue-600 tracking-tight">
          📦 SmartInventory
        </Link>
        <div className="space-x-4">
          <Link to="/" className="text-gray-600 hover:text-blue-600 font-medium">Dashboard</Link>
          <Link to="/add" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">Add New</Link>
        </div>
      </nav>

      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/add" element={<ProductForm />} />
          <Route path="/edit/:id" element={<ProductForm />} />
        </Routes>
      </main>
      
      <footer className="mt-12 py-6 text-center text-gray-400 text-sm">
        © 2024 Inventory Management System Task
      </footer>
    </div>
   
      
          </>
  )
}

export default App
