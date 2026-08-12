import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import './PaginacionCatalogo.css'

function PaginacionCatalogo({ paginaActual, totalPaginas, onCambiarPagina }) {
  const paginas = Array.from({ length: totalPaginas }, (_, indice) => indice + 1)

  return (
    <nav className="paginacion" aria-label="Paginación">
      <button
        type="button"
        className="paginacion-flecha"
        disabled={paginaActual === 1}
        onClick={() => onCambiarPagina(paginaActual - 1)}
        aria-label="Página anterior"
      >
        <FaChevronLeft />
      </button>
      {paginas.map((pagina) => (
        <button
          type="button"
          key={pagina}
          className={
            pagina === paginaActual ? 'paginacion-numero activo' : 'paginacion-numero'
          }
          onClick={() => onCambiarPagina(pagina)}
        >
          {pagina}
        </button>
      ))}
      <button
        type="button"
        className="paginacion-flecha"
        disabled={paginaActual === totalPaginas}
        onClick={() => onCambiarPagina(paginaActual + 1)}
        aria-label="Página siguiente"
      >
        <FaChevronRight />
      </button>
    </nav>
  )
}

export default PaginacionCatalogo
