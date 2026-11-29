
function FormularioProducto({ formulario, manejarCambio, registrarProducto }) {
  return (
    <div className="card shadow-sm mb-4">
      <div className="card-header bg-white">
        <h5 className="mb-0">Registrar nuevo producto</h5>
      </div>

      <div className="card-body">
        <form onSubmit={registrarProducto}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Nombre del producto</label>
              <input
                type="text"
                className="form-control"
                name="nombre"
                value={formulario.nombre}
                onChange={manejarCambio}
                placeholder="Ej. Cuaderno argollado"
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
                placeholder="Descripción del producto"
                required
              ></textarea>
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Precio ($)</label>
              <input
                type="number"
                className="form-control"
                name="precio"
                value={formulario.precio}
                onChange={manejarCambio}
                min="1"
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

          <button type="submit" className="btn btn-primary">
            Registrar producto
          </button>
        </form>
      </div>
    </div>
  );
}

export default FormularioProducto;
