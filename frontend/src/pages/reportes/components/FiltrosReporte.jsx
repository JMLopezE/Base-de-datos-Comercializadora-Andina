
function FiltrosReporte({
  productos = [],
  categoriaSeleccionada,
  setCategoriaSeleccionada,
  estadoSeleccionado,
  setEstadoSeleccionado
}) {

  // Obtener las categorías existentes sin repetirlas
  const categorias = [
    ...new Set(
      productos
        .map((producto) => producto.categoria)
        .filter(Boolean)
    )
  ];

  const limpiarFiltros = () => {
    setCategoriaSeleccionada('');
    setEstadoSeleccionado('');
  };

  return (
    <div className="card shadow-sm mb-4">

      <div className="card-header bg-light">
        <h5 className="mb-0">Filtros de búsqueda</h5>
      </div>

      <div className="card-body">

        <div className="row g-3 align-items-end">

          {/* Filtro por categoría */}
          <div className="col-md-5">

            <label className="form-label">
              Categoría
            </label>

            <select
              className="form-select"
              value={categoriaSeleccionada}
              onChange={(e) => setCategoriaSeleccionada(e.target.value)}
            >

              <option value="">Todas las categorías</option>

              {categorias.map((categoria) => (
                <option key={categoria} value={categoria}>
                  {categoria}
                </option>
              ))}

            </select>

          </div>

          {/* Filtro por estado */}
          <div className="col-md-5">

            <label className="form-label">
              Estado del inventario
            </label>

            <select
              className="form-select"
              value={estadoSeleccionado}
              onChange={(e) => setEstadoSeleccionado(e.target.value)}
            >

              <option value="">Todos los estados</option>
              <option value="Disponible">Disponible</option>
              <option value="Stock bajo">Stock bajo</option>
              <option value="Agotado">Agotado</option>

            </select>

          </div>

          {/* Limpiar filtros */}
          <div className="col-md-2">

            <button
              type="button"
              className="btn btn-outline-secondary w-100"
              onClick={limpiarFiltros}
            >
              Limpiar
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}

export default FiltrosReporte;
