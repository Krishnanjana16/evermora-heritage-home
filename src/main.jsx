import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App.jsx'
import Booking from './Booking.jsx'
import Gallery from './Gallery.jsx'
import RoomDetails from './RoomDetails.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/rooms/:slug" element={<RoomDetails />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
)