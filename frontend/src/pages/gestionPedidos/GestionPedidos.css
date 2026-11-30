
import { useState, useEffect } from 'react';

import FormularioPedido from './components/FormularioPedido';
import TablaPedidos from './components/TablaPedidos';
import DetallePedido from './components/DetallePedido';

import './GestionPedidos.css';

function GestionPedidos() {

  const [productos, setProductos] = useState([]);
  const [pedidos, setPedidos] = useState([]);
  const [pedidoSeleccionado, setPedidoSeleccionado] = useState(null);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  // Cargar información almacenada
  useEffect(() => {
    const productosGuardados = JSON.parse(
      localStorage.getItem('productos') || '[]'
    );

    const pedidosGuardados = JSON.parse(
      localStorage.getItem('pedidos') || '[]'
    );

    setProductos(productosGuardados);
    setPedidos(pedidosGuardados);
  }, []);

  // Registrar un nuevo pedido
  const guardarPedido = (nuevoPedido) => {

    const pedidosActualizados = [...pedidos, nuevoPedido];

    setPedidos(pedidosActualizados);

    localStorage.setItem(
      'pedidos',
      JSON.stringify(pedidosActualizados)
    );

    setMostrarFormulario(false);

    alert('Pedido registrado correctamente.');
  };

  // Actualizar estado de un pedido
  const actualizarEstado = (id, nuevoEstado) => {

    const pedidosActualizados = pedidos.map((pedido) =>
      pedido.id === id
        ? { ...pedido, estado: nuevoEstado }
        : pedido
    );

    setPedidos(pedidosActualizados);

    localStorage.setItem(
      'pedidos',
      JSON.stringify(pedidosActualizados)
    );
  };

  // Mostrar detalle del pedido
  const verDetalle = (pedido) => {
    setPedidoSeleccionado(pedido);
  };

  // Cerrar detalle
  const cerrarDetalle = () => {
    setPedidoSeleccionado(null);
  };

  return (
    <div className="gestion-pedidos container-fluid">

      {/* Encabezado */}
      <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">

        <div>
          <h2 className="fw-bold">Gestión de pedidos</h2>
          <p className="text-muted mb-0">
            Registro, consulta y seguimiento de pedidos.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => {
            setPedidoSeleccionado(null);
            setMostrarFormulario(!mostrarFormulario);
          }}
        >
          {mostrarFormulario ? 'Cerrar formulario' : '+ Nuevo pedido'}
        </button>

      </div>

      {/* Resumen de pedidos */}
      <div className="row g-3 mb-4">

        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <p className="text-muted mb-1">Total pedidos</p>
              <h3 className="fw-bold">{pedidos.length}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <p className="text-muted mb-1">Pendientes</p>
              <h3 className="fw-bold text-warning">
                {pedidos.filter(p => p.estado === 'Pendiente').length}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <p className="text-muted mb-1">En proceso</p>
              <h3 className="fw-bold text-info">
                {pedidos.filter(p => p.estado === 'En proceso').length}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <p className="text-muted mb-1">Entregados</p>
              <h3 className="fw-bold text-success">
                {pedidos.filter(p => p.estado === 'Entregado').length}
              </h3>
            </div>
          </div>
        </div>

      </div>

      {/* Formulario de registro */}
      {mostrarFormulario && (
        <FormularioPedido
          productos={productos}
          onGuardar={guardarPedido}
          onCancelar={() => setMostrarFormulario(false)}
        />
      )}

      {/* Detalle del pedido */}
      {pedidoSeleccionado && (
        <DetallePedido
          pedido={pedidoSeleccionado}
          onCerrar={cerrarDetalle}
        />
      )}

      {/* Tabla de pedidos */}
      <TablaPedidos
        pedidos={pedidos}
        onVerDetalle={verDetalle}
        onActualizarEstado={actualizarEstado}
      />

    </div>
  );
}

export default GestionPedidos;
