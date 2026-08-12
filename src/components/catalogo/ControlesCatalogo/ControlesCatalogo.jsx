import { FaList, FaThLarge, FaTimes } from 'react-icons/fa'
import './ControlesCatalogo.css'

const opcionesOrden = [
  { id: 'mas_recientes', nombre: 'Más recientes' },
  { id: 'precio_menor_mayor', nombre: 'Precio: menor a mayor' },
  { id: 'precio_mayor_menor', nombre: 'Precio: mayor a menor' },
  { id: 'mejor_calificados', nombre: 'Mejor calificados' },
]

function ControlesCatalogo({
  filtros,
  filtrosActivos,
  ordenSeleccionado,
  tipoVista,
  onCancelarFiltro,
  onCambiarOrden,
  onCambiarVista,
}) {
  const filtrosConSeleccion = filtros.filter(
    (filtro) => (filtrosActivos[filtro.id] || []).length > 0,
  )

  const nombreOpcion = (filtro, opcionId) =>
    filtro.opciones.find((opcion) => opcion.id === opcionId)?.nombre || opcionId

  return (
    <div className="controles-catalogo">
      <div className="filtros-activos">
        {filtrosConSeleccion.length === 0 ? (
          <span className="indicador-filtro todos">Todos</span>
        ) : (
          filtrosConSeleccion.map((filtro) => (
            <span className="indicador-filtro" key={filtro.id}>
              {filtro.nombre}:{' '}
              {filtrosActivos[filtro.id]
                .map((opcionId) => nombreOpcion(filtro, opcionId))
                .join(', ')}
              <button
                type="button"
                className="boton-cancelar-filtro"
                onClick={() => onCancelarFiltro(filtro.id)}
                title={`Quitar filtro ${filtro.nombre}`}
                aria-label={`Quitar filtro ${filtro.nombre}`}
              >
                <FaTimes />
              </button>
            </span>
          ))
        )}
      </div>
      <div className="controles-derecha">
        <div className="control-vista">
          <span className="etiqueta-control">Vista</span>
          <button
            type="button"
            className={
              tipoVista === 'cuadricula' ? 'boton-vista activo' : 'boton-vista'
            }
            onClick={() => onCambiarVista('cuadricula')}
            title="Vista en cuadrícula"
            aria-label="Vista en cuadrícula"
          >
            <FaThLarge />
          </button>
          <button
            type="button"
            className={tipoVista === 'lista' ? 'boton-vista activo' : 'boton-vista'}
            onClick={() => onCambiarVista('lista')}
            title="Vista en lista"
            aria-label="Vista en lista"
          >
            <FaList />
          </button>
        </div>
        <div className="control-orden">
          <span className="etiqueta-control">Ordenar por</span>
          {opcionesOrden.map((opcion) => (
            <button
              type="button"
              key={opcion.id}
              className={
                ordenSeleccionado === opcion.id
                  ? 'orden-opcion activa'
                  : 'orden-opcion'
              }
              onClick={() => onCambiarOrden(opcion.id)}
            >
              {opcion.nombre}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ControlesCatalogo
