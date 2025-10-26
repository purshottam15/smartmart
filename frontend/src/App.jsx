import { useState } from 'react'
import './App.css'
import Register from './pages/Register'
import Login from './pages/Login';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './pages/Home';
import Product from './pages/Product';
import Cart from './pages/Cart';
import OrderConfirmation from './pages/orderConfirmation';
import Order from './pages/Order';
import ComingSoon from './pages/ComingSoon';
import Profile from './pages/Profile';
import Adminpage from './pages/Adminpage';
import AdminOrder from './pages/AdminOrder';
import AdminUsers from './pages/AdminUsers';
import AdminProducts from './pages/AdminProducts';
import { Navigate } from 'react-router-dom';
import AddProduct from './pages/AddProduct';


const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user")); // stored after login

  if (!token) return <Navigate to="/login" />;
  return children;
};

const AdminRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));
  
  if (!token) return <Navigate to="/login" />;
  if (!user?.isAdmin) return <Navigate to="/" />; // non-admins go home

  return children;
};

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
    <Routes>
      
      <Route path='/' element={<ProtectedRoute><Home/></ProtectedRoute>} />
      <Route path='/register' element={<Register/>} />
      <Route path='/login' element={<Login/>} />
      <Route path='/cart' element={<ProtectedRoute><Cart/></ProtectedRoute>} />
      <Route path='/products/:category' element={<ProtectedRoute><Product key={window.location.pathname}/></ProtectedRoute>} />
      <Route path='/orderConfirm/:id' element={<OrderConfirmation/>} />
      <Route path='/myorder' element={<ProtectedRoute><Order/></ProtectedRoute>} />
      <Route path='/comingSoon' element={<ComingSoon/>} />
      <Route path='/profile' element={<ProtectedRoute><Profile/></ProtectedRoute>} />

      <Route path='/admin' element={<AdminRoute><Adminpage/></AdminRoute>} />
      <Route path='/admin/orders' element={<AdminRoute><AdminOrder/></AdminRoute>} />
      <Route path='/admin/alluser' element={<AdminRoute><AdminUsers/></AdminRoute>} />
      <Route path='/admin/products' element={<AdminRoute><AdminProducts/></AdminRoute>} />
      <Route path='/admin/add-product/' element={<AdminRoute><AddProduct/></AdminRoute>} />
      

      
    </Routes>
    
    </BrowserRouter>
     
    </>
  )
}

export default App
