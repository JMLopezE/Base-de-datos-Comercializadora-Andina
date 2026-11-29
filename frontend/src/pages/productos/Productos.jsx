
import { useState } from "react";
import FormularioProducto from "./components/FormularioProducto";
import TablaProductos from "./components/TablaProductos";
import "./Productos.css";

function Productos() {
  const [productos, setProductos] = useState([]);

  const [formulario, setFormulario] = useState({
    nombre: "",
    descripcion: "",
    categoria: "",
    precio: "",
    cantidad: ""
  });

  const [mensaje, setMensaje] = useState("");

  const manejarCambio = (e) => {
    const { name, value } = e.target;

    setFormulario({
      ...formulario,
      [name]: value
    });
  };

  const registrarProducto = (e) => {
    e.preventDefault();

    if (
      Number(formulario.precio) <= 0 ||
      Number(formulario.cantidad) < 0
    ) {
      setMensaje("Verifique el precio y la cantidad ingresados.");
      return;
    }

    const nuevoProducto = {
      id: Date.now(),
      ...formulario
    };

    setProductos([...productos, nuevoProducto]);

    setFormulario({
      nombre: "",
      descripcion: "",
      categoria: "",
      precio: "",
      cantidad: ""
    });

    setMensaje("¡Producto registrado correctamente!");
  };

  const eliminarProducto = (id) => {
    setProductos(productos.filter((producto) => producto.id !== id));
    setMensaje("Producto eliminado correctamente.");
  };

  return (
    <div className="productos-page">
      <div className="productos-header mb-4">
        <h2>Gestión de productos</h2>
        <p className="text-muted">
          Registre y administre los productos de Comercializadora Andina.
        </p>
      </div>

      {mensaje && (
        <div className="alert alert-info alert-dismissible">
          {mensaje}
          <button
            type="button"
            className="btn-close"
            onClick={() => setMensaje("")}
          ></button>
        </div>
      )}

      <FormularioProducto
        formulario={formulario}
        manejarCambio={manejarCambio}
        registrarProducto={registrarProducto}
      />

      <TablaProductos
        productos={productos}
        eliminarProducto={eliminarProducto}
      />
    </div>
  );
}

export default Productos;
