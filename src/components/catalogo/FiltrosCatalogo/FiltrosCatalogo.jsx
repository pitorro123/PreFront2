import { FaChevronLeft } from 'react-icons/fa'
import './FiltrosCatalogo.css'

function FiltrosCatalogo({
  filtros,
  filtrosActivos,
  onCambioFiltro,
  onOcultar,
}) {
  return (
    <aside className="filtros-catalogo">
      <div className="filtros-cabecera">
        <h2 className="filtros-titulo">Filtros</h2>
        <button
          type="button"
          className="boton-ocultar-filtros"
          onClick={onOcultar}
          title="Ocultar filtros"
          aria-label="Ocultar filtros"
        >
          <FaChevronLeft />
        </button>
      </div>
      {filtros.map((filtro) => (
        <div className="filtro-seccion" key={filtro.id}>
          <h3 className="filtro-seccion-titulo">{filtro.nombre}</h3>
          <div className="filtro-opciones">
            {filtro.opciones.map((opcion) => {
              const activa = (filtrosActivos[filtro.id] || []).includes(
                opcion.id,
              )
              return (
                <button
                  type="button"
                  key={opcion.id}
                  className={activa ? 'filtro-opcion activa' : 'filtro-opcion'}
                  onClick={() => onCambioFiltro(filtro.id, opcion.id)}
                >
                  {opcion.nombre}
                </button>
              )
            })}
          </div>
        </div>
      ))}
    </aside>
  )
}

export default FiltrosCatalogo
