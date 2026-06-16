import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import PrivateRoute from './components/PrivateRoute'
import Login from './pages/Login'
import Register from './pages/Register'
import WeddingList from './pages/WeddingList'
import AddWedding from './pages/AddWedding'
import AddGuest from './pages/AddGuest'
import AddVendor from './pages/AddVendor'
import TaskList from "./pages/TaskList";

function App() {
  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Navigate to="/weddings" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/weddings" element={<PrivateRoute><WeddingList /></PrivateRoute>} />
          <Route path="/weddings/new" element={<PrivateRoute><AddWedding /></PrivateRoute>} />
          <Route path="/weddings/:id/guests/new" element={<PrivateRoute><AddGuest /></PrivateRoute>} />
          <Route path="/weddings/:id/vendors/new" element={<PrivateRoute><AddVendor /></PrivateRoute>} />
          <Route path="/tasks" element={<PrivateRoute><TaskList /></PrivateRoute>} />
        </Routes>
      </div>
    </>
  )
}

export default App
