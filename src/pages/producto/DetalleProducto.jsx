import { Link, useParams } from 'react-router-dom'
import './DetalleProducto.css'

function DetalleProducto() {
  const { id } = useParams()

  return (
    <div className="detalle-producto">
      <h1>Detalle del producto</h1>
      <p>Producto seleccionado: {id}</p>
      <Link to="/catalogo">Volver al catálogo</Link>
    </div>
  )
}

export default DetalleProducto
