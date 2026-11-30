
function FormularioEdicion({
  formulario,
  manejarCambio,
  guardarCambios,
  cancelarEdicion
}) {
  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-header bg-white">
        <h5 className="mb-0">Actualizar información del producto</h5>
      </div>

      <div className="card-body">
        <form onSubmit={guardarCambios}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Nombre</label>
              <input
                type="text"
                className="form-control"
                name="nombre"
                value={formulario.nombre}
                onChange={manejarCambio}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Categoría</label>
              <select
                className="form-select"
                name="categoria"
                value={formulario.categoria}
                onChange={manejarCambio}
                required
              >
                <option value="">Seleccione una categoría</option>
                <option value="Papelería">Papelería</option>
                <option value="Útiles escolares">Útiles escolares</option>
                <option value="Oficina">Oficina</option>
                <option value="Otros">Otros</option>
              </select>
            </div>

            <div className="col-12 mb-3">
              <label className="form-label">Descripción</label>
              <textarea
                className="form-control"
                name="descripcion"
                value={formulario.descripcion}
                onChange={manejarCambio}
                rows="2"
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Precio</label>
              <input
                type="number"
                className="form-control"
                name="precio"
                value={formulario.precio}
                onChange={manejarCambio}
                min="0.01"
                step="0.01"
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Cantidad disponible</label>
              <input
                type="number"
                className="form-control"
                name="cantidad"
                value={formulario.cantidad}
                onChange={manejarCambio}
                min="0"
                step="1"
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary me-2">
            Guardar cambios
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={cancelarEdicion}
          >
            Cancelar
          </button>
        </form>
      </div>
    </div>
  );
}

export default FormularioEdicion;
