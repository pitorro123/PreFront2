import { useState } from 'react'
import { FaCheckCircle, FaStar } from 'react-icons/fa'
import { imagenPlaceholder } from '../../../utils/imagenes.js'
import './TarjetaProducto.css'

function TarjetaProducto({ producto, tipoVista = 'cuadricula', onSeleccionar }) {
  const [imagen, setImagen] = useState(producto.imagen)
  return (
    <article
      className={`tarjeta-producto vista-${tipoVista}`}
      onClick={onSeleccionar}
      role="button"
      tabIndex={0}
      onKeyDown={(evento) => {
        if (evento.key === 'Enter' || evento.key === ' ') {
          evento.preventDefault()
          onSeleccionar()
        }
      }}
    >
      <div className="tarjeta-producto-imagen">
        <img
          src={imagen}
          alt={producto.nombre}
          onError={() =>
            setImagen(imagenPlaceholder(producto.nombre, producto.id))
          }
        />
      </div>
      <div className="tarjeta-producto-info">
        <p className="tarjeta-producto-marca">{producto.marca}</p>
        <h3 className="tarjeta-producto-nombre">{producto.nombre}</h3>
        <p className="tarjeta-producto-talla">
          Talla: {producto.tallas.join(', ')}
        </p>
        <p className="tarjeta-producto-color">{producto.color}</p>
        <p className="tarjeta-producto-precio">
          ${producto.precio.toLocaleString('es-CO')}
        </p>
        <p className="tarjeta-producto-vendedor">
          {producto.vendedor}
          {producto.verificado && (
            <FaCheckCircle className="icono-verificado" aria-label="Verificado" />
          )}
          <span className="tarjeta-producto-calificacion">
            <FaStar className="icono-estrella" /> {producto.calificacion}
          </span>
        </p>
      </div>
    </article>
  )
}

export default TarjetaProducto
