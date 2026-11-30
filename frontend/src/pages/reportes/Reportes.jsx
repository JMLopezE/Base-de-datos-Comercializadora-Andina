
import { useState, useEffect } from 'react';

import ResumenInventario from './components/ResumenInventario';
import TablaInventario from './components/TablaInventario';
import FiltrosReporte from './components/FiltrosReporte';

import './Reportes.css';

function Reportes() {

  const [productos, setProductos] = useState([]);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('');
  const [estadoSeleccionado, setEstadoSeleccionado] = useState('');

  // Consultar productos almacenados
  useEffect(() => {
    const productosGuardados = JSON.parse(
      localStorage.getItem('productos') || '[]'
    );

    setProductos(productosGuardados);
  }, []);

  // Determinar el estado de cada producto
  const obtenerEstado = (cantidad) => {
    if (Number(cantidad) <= 0) {
      return 'Agotado';
    }

    if (Number(cantidad) <= 5) {
      return 'Stock bajo';
    }

    return 'Disponible';
  };

  // Aplicar filtros
  const productosFiltrados = productos.filter((producto) => {

    const coincideCategoria =
      !categoriaSeleccionada ||
      producto.categoria === categoriaSeleccionada;

    const coincideEstado =
      !estadoSeleccionado ||
      obtenerEstado(producto.cantidad) === estadoSeleccionado;

    return coincideCategoria && coincideEstado;
  });

  return (
    <div className="reportes-container container-fluid">

      {/* Encabezado */}
      <div className="mb-4">
        <h2 className="fw-bold">Reportes de inventario</h2>

        <p className="text-muted">
          Consulta las existencias, cantidades y valor de los productos registrados.
        </p>
      </div>

      {/* Resumen general */}
      <ResumenInventario productos={productos} />

      {/* Filtros */}
      <FiltrosReporte
        productos={productos}
        categoriaSeleccionada={categoriaSeleccionada}
        setCategoriaSeleccionada={setCategoriaSeleccionada}
        estadoSeleccionado={estadoSeleccionado}
        setEstadoSeleccionado={setEstadoSeleccionado}
      />

      {/* Tabla de inventario */}
      <TablaInventario productos={productosFiltrados} />

    </div>
  );
}

export default Reportes;
