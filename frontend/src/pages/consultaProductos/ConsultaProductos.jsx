
import { useEffect, useState } from "react";
import BuscadorProductos from "./components/BuscadorProductos";
import TablaConsulta from "./components/TablaConsulta";
import "./ConsultaProductos.css";

function ConsultaProductos() {
  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    const productosGuardados = JSON.parse(
      localStorage.getItem("productos") || "[]"
    );

    setProductos(productosGuardados);
  }, []);

  const productosFiltrados = productos.filter((producto) =>
    producto.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="consulta-productos">
      <div className="mb-4">
        <h2>Consulta de productos</h2>
        <p className="text-muted">
          Consulte la información y disponibilidad de los productos.
        </p>
      </div>

      <BuscadorProductos
        busqueda={busqueda}
        setBusqueda={setBusqueda}
      />

      <div className="mb-3 text-muted">
        Productos encontrados: {productosFiltrados.length}
      </div>

      <TablaConsulta productos={productosFiltrados} />
    </div>
  );
}

export default ConsultaProductos;
