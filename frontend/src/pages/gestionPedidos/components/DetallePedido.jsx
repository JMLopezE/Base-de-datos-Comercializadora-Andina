
function DetallePedido({ pedido, onCerrar }) {

  if (!pedido) {
    return null;
  }

  return (
    <div className="card shadow-sm mb-4">

      <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Detalle del pedido #{String(pedido.id).slice(-6)}</h5>

        <button
          type="button"
          className="btn btn-outline-light btn-sm"
          onClick={onCerrar}
        >
          Cerrar
        </button>
      </div>

      <div className="card-body">

        <h6 className="text-primary mb-3">
          Información del cliente
        </h6>

        <div className="row mb-4">

          <div className="col-md-6 mb-2">
            <strong>Nombre:</strong> {pedido.cliente.nombre}
          </div>

          <div className="col-md-6 mb-2">
            <strong>Documento:</strong> {pedido.cliente.documento}
          </div>

          <div className="col-md-6 mb-2">
            <strong>Teléfono:</strong> {pedido.cliente.telefono || 'No registrado'}
          </div>

          <div className="col-md-6 mb-2">
            <strong>Dirección:</strong> {pedido.cliente.direccion || 'No registrada'}
          </div>

        </div>

        <hr />

        <h6 className="text-primary mb-3">
          Productos del pedido
        </h6>

        <div className="table-responsive">

          <table className="table table-bordered table-striped align-middle">

            <thead className="table-light">
              <tr>
                <th>Producto</th>
                <th>Precio unitario</th>
                <th>Cantidad</th>
                <th>Subtotal</th>
              </tr>
            </thead>

            <tbody>

              {pedido.productos.map((producto, index) => (

                <tr key={`${producto.id}-${index}`}>

                  <td>{producto.nombre}</td>

                  <td>
                    ${Number(producto.precio).toLocaleString('es-CO')}
                  </td>

                  <td>{producto.cantidad}</td>

                  <td>
                    ${Number(producto.subtotal).toLocaleString('es-CO')}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        <div className="row mt-3">

          <div className="col-md-6">
            <p>
              <strong>Fecha del pedido:</strong> {pedido.fecha}
            </p>

            <p>
              <strong>Estado:</strong>{' '}
              <span className="badge text-bg-primary">
                {pedido.estado}
              </span>
            </p>
          </div>

          <div className="col-md-6 text-md-end">
            <h4 className="text-success">
              Total: ${Number(pedido.total).toLocaleString('es-CO')}
            </h4>
          </div>

        </div>

      </div>
    </div>
  );
}

export default DetallePedido;
