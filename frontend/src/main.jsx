import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'flowbite';
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className='min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white'>

    <App />
    </div>
  </StrictMode>,
)
