
function TablaInventario({ productos = [] }) {

  const obtenerEstado = (cantidad) => {
    if (Number(cantidad) <= 0) {
      return {
        texto: 'Agotado',
        color: 'danger'
      };
    }

    if (Number(cantidad) <= 5) {
      return {
        texto: 'Stock bajo',
        color: 'warning'
      };
    }

    return {
      texto: 'Disponible',
      color: 'success'
    };
  };

  return (
    <div className="card shadow-sm mb-4">

      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">Inventario de productos</h5>
      </div>

      <div className="card-body">

        <div className="table-responsive">

          <table className="table table-hover table-bordered align-middle">

            <thead className="table-light">
              <tr>
                <th>Producto</th>
                <th>Categoría</th>
                <th>Precio unitario</th>
                <th>Existencias</th>
                <th>Valor total</th>
                <th>Estado</th>
              </tr>
            </thead>

            <tbody>

              {productos.length > 0 ? (

                productos.map((producto) => {

                  const cantidad = Number(producto.cantidad || 0);
                  const precio = Number(producto.precio || 0);

                  const estado = obtenerEstado(cantidad);

                  return (

                    <tr key={producto.id}>

                      <td className="fw-semibold">
                        {producto.nombre}
                      </td>

                      <td>
                        {producto.categoria || 'Sin categoría'}
                      </td>

                      <td>
                        ${precio.toLocaleString('es-CO')}
                      </td>

                      <td>
                        {cantidad}
                      </td>

                      <td className="fw-semibold">
                        ${(precio * cantidad).toLocaleString('es-CO')}
                      </td>

                      <td>
                        <span className={`badge text-bg-${estado.color}`}>
                          {estado.texto}
                        </span>
                      </td>

                    </tr>

                  );
                })

              ) : (

                <tr>
                  <td colSpan="6" className="text-center text-muted py-4">
                    No hay productos registrados en el inventario.
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

        <div className="text-end">
          <strong>Productos encontrados: {productos.length}</strong>
        </div>

      </div>
    </div>
  );
}

export default TablaInventario;
