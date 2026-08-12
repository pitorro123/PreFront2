import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Catalogo from './pages/catalogo/Catalogo.jsx'
import DetalleProducto from './pages/producto/DetalleProducto.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/catalogo" replace />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/producto/:id" element={<DetalleProducto />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
