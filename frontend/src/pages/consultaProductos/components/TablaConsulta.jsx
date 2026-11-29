
function TablaConsulta({ productos }) {
  return (
    <div className="card shadow-sm border-0">
      <div className="card-header bg-white">
        <h5 className="mb-0">Listado de productos</h5>
      </div>

      <div className="card-body">
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>Nombre</th>
                <th>Descripción</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Cantidad</th>
              </tr>
            </thead>

            <tbody>
              {productos.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center text-muted py-4">
                    No se encontraron productos.
                  </td>
                </tr>
              ) : (
                productos.map((producto) => (
                  <tr key={producto.id}>
                    <td className="fw-semibold">{producto.nombre}</td>
                    <td>{producto.descripcion}</td>
                    <td>{producto.categoria}</td>
                    <td>
                      ${Number(producto.precio).toLocaleString("es-CO")}
                    </td>
                    <td>{producto.cantidad}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default TablaConsulta;
