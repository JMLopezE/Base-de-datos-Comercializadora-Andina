
function TablaPedidos({ pedidos = [], onVerDetalle, onActualizarEstado }) {

  const obtenerColorEstado = (estado) => {
    switch (estado) {
      case 'Pendiente':
        return 'warning';
      case 'En proceso':
        return 'info';
      case 'Entregado':
        return 'success';
      case 'Cancelado':
        return 'danger';
      default:
        return 'secondary';
    }
  };

  return (
    <div className="card shadow-sm mb-4">

      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">Pedidos registrados</h5>
      </div>

      <div className="card-body">

        <div className="table-responsive">
          <table className="table table-hover table-bordered align-middle">

            <thead className="table-light">
              <tr>
                <th>N.º Pedido</th>
                <th>Cliente</th>
                <th>Fecha</th>
                <th>Total</th>
                <th>Estado</th>
                <th>Actualizar estado</th>
                <th>Detalle</th>
              </tr>
            </thead>

            <tbody>

              {pedidos.length > 0 ? (
                pedidos.map((pedido) => (

                  <tr key={pedido.id}>

                    <td>#{String(pedido.id).slice(-6)}</td>

                    <td>{pedido.cliente.nombre}</td>

                    <td>{pedido.fecha}</td>

                    <td>
                      ${Number(pedido.total).toLocaleString('es-CO')}
                    </td>

                    <td>
                      <span className={`badge text-bg-${obtenerColorEstado(pedido.estado)}`}>
                        {pedido.estado}
                      </span>
                    </td>

                    <td>
                      <select
                        className="form-select form-select-sm"
                        value={pedido.estado}
                        onChange={(e) =>
                          onActualizarEstado(pedido.id, e.target.value)
                        }
                      >
                        <option value="Pendiente">Pendiente</option>
                        <option value="En proceso">En proceso</option>
                        <option value="Entregado">Entregado</option>
                        <option value="Cancelado">Cancelado</option>
                      </select>
                    </td>

                    <td>
                      <button
                        type="button"
                        className="btn btn-outline-primary btn-sm"
                        onClick={() => onVerDetalle(pedido)}
                      >
                        Ver detalle
                      </button>
                    </td>

                  </tr>

                ))
              ) : (

                <tr>
                  <td colSpan="7" className="text-center text-muted py-4">
                    No hay pedidos registrados.
                  </td>
                </tr>

              )}

            </tbody>

          </table>
        </div>

        <div className="text-end">
          <strong>Total de pedidos: {pedidos.length}</strong>
        </div>

      </div>
    </div>
  );
}

export default TablaPedidos;
