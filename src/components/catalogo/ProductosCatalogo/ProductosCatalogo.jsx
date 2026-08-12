import TarjetaProducto from '../../shared/TarjetaProducto/TarjetaProducto.jsx'
import './ProductosCatalogo.css'

function ProductosCatalogo({ productos, tipoVista, onSeleccionarProducto }) {
  if (productos.length === 0) {
    return (
      <p className="sin-resultados">
        No se encontraron productos con los filtros seleccionados.
      </p>
    )
  }

  return (
    <div
      className={
        tipoVista === 'cuadricula' ? 'productos-cuadricula' : 'productos-lista'
      }
    >
      {productos.map((producto) => (
        <TarjetaProducto
          key={producto.id}
          producto={producto}
          tipoVista={tipoVista}
          onSeleccionar={() => onSeleccionarProducto(producto)}
        />
      ))}
    </div>
  )
}

export default ProductosCatalogo
