
import { useState } from 'react';

function FormularioPedido({ productos = [], onGuardar, onCancelar }) {
  const [cliente, setCliente] = useState({
    nombre: '',
    documento: '',
    telefono: '',
    direccion: ''
  });

  const [productoSeleccionado, setProductoSeleccionado] = useState('');
  const [cantidad, setCantidad] = useState(1);
  const [detalles, setDetalles] = useState([]);

  // Calcular el total del pedido
  const total = detalles.reduce(
    (acumulado, item) => acumulado + item.subtotal,
    0
  );

  // Agregar producto al pedido
  const agregarProducto = () => {
    const producto = productos.find(
      (p) => String(p.id) === String(productoSeleccionado)
    );

    if (!producto) {
      alert('Selecciona un producto.');
      return;
    }

    if (cantidad <= 0 || cantidad > producto.cantidad) {
      alert(`La cantidad disponible es ${producto.cantidad}.`);
      return;
    }

    const existente = detalles.find(
      (item) => String(item.id) === String(producto.id)
    );

    const cantidadFinal = existente
      ? existente.cantidad + Number(cantidad)
      : Number(cantidad);

    if (cantidadFinal > producto.cantidad) {
      alert('No hay suficiente inventario para esta cantidad.');
      return;
    }

    if (existente) {
      setDetalles(detalles.map((item) =>
        String(item.id) === String(producto.id)
          ? {
              ...item,
              cantidad: cantidadFinal,
              subtotal: cantidadFinal * producto.precio
            }
          : item
      ));
    } else {
      setDetalles([
        ...detalles,
        {
          id: producto.id,
          nombre: producto.nombre,
          precio: Number(producto.precio),
          cantidad: Number(cantidad),
          subtotal: Number(producto.precio) * Number(cantidad)
        }
      ]);
    }

    setProductoSeleccionado('');
    setCantidad(1);
  };

  // Eliminar producto del pedido
  const eliminarProducto = (id) => {
    setDetalles(detalles.filter(
      (item) => String(item.id) !== String(id)
    ));
  };

  // Registrar pedido
  const registrarPedido = (e) => {
    e.preventDefault();

    if (!cliente.nombre.trim() || !cliente.documento.trim()) {
      alert('Completa los datos del cliente.');
      return;
    }

    if (detalles.length === 0) {
      alert('Debes agregar al menos un producto.');
      return;
    }

    const nuevoPedido = {
      id: Date.now(),
      cliente: { ...cliente },
      productos: detalles,
      total,
      fecha: new Date().toLocaleDateString('es-CO'),
      estado: 'Pendiente'
    };

    onGuardar(nuevoPedido);

    setCliente({
      nombre: '',
      documento: '',
      telefono: '',
      direccion: ''
    });

    setDetalles([]);
  };

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">Registrar nuevo pedido</h5>
      </div>

      <div className="card-body">
        <form onSubmit={registrarPedido}>

          <h6 className="mb-3">Información del cliente</h6>

          <div className="row g-3 mb-4">
            <div className="col-md-6">
              <label className="form-label">Nombre del cliente *</label>
              <input
                type="text"
                className="form-control"
                value={cliente.nombre}
                onChange={(e) =>
                  setCliente({ ...cliente, nombre: e.target.value })
                }
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Documento *</label>
              <input
                type="text"
                className="form-control"
                value={cliente.documento}
                onChange={(e) =>
                  setCliente({ ...cliente, documento: e.target.value })
                }
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Teléfono</label>
              <input
                type="tel"
                className="form-control"
                value={cliente.telefono}
                onChange={(e) =>
                  setCliente({ ...cliente, telefono: e.target.value })
                }
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Dirección</label>
              <input
                type="text"
                className="form-control"
                value={cliente.direccion}
                onChange={(e) =>
                  setCliente({ ...cliente, direccion: e.target.value })
                }
              />
            </div>
          </div>

          <hr />

          <h6 className="mb-3">Productos del pedido</h6>

          <div className="row g-3 align-items-end mb-3">
            <div className="col-md-7">
              <label className="form-label">Seleccionar producto</label>
              <select
                className="form-select"
                value={productoSeleccionado}
                onChange={(e) => setProductoSeleccionado(e.target.value)}
              >
                <option value="">Seleccione un producto</option>

                {productos.map((producto) => (
                  <option key={producto.id} value={producto.id}>
                    {producto.nombre} - ${Number(producto.precio).toLocaleString('es-CO')} 
                    (Disponible: {producto.cantidad})
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-3">
              <label className="form-label">Cantidad</label>
              <input
                type="number"
                className="form-control"
                min="1"
                value={cantidad}
                onChange={(e) => setCantidad(Number(e.target.value))}
              />
            </div>

            <div className="col-md-2">
              <button
                type="button"
                className="btn btn-success w-100"
                onClick={agregarProducto}
                disabled={productos.length === 0}
              >
                + Agregar
              </button>
            </div>
          </div>

          {productos.length === 0 && (
            <div className="alert alert-warning">
              No hay productos registrados para agregar al pedido.
            </div>
          )}

          <div className="table-responsive">
            <table className="table table-bordered table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>Producto</th>
                  <th>Precio</th>
                  <th>Cantidad</th>
                  <th>Subtotal</th>
                  <th>Acción</th>
                </tr>
              </thead>

              <tbody>
                {detalles.map((item) => (
                  <tr key={item.id}>
                    <td>{item.nombre}</td>
                    <td>${item.precio.toLocaleString('es-CO')}</td>
                    <td>{item.cantidad}</td>
                    <td>${item.subtotal.toLocaleString('es-CO')}</td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => eliminarProducto(item.id)}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}

                {detalles.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center text-muted">
                      No hay productos agregados.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="text-end mb-4">
            <h5>
              Total del pedido:
              <span className="text-success ms-2">
                ${total.toLocaleString('es-CO')}
              </span>
            </h5>
          </div>

          <div className="d-flex justify-content-end gap-2">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancelar}
            >
              Cancelar
            </button>

            <button type="submit" className="btn btn-primary">
              Registrar pedido
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default FormularioPedido;
