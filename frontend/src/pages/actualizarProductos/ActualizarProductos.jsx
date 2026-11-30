
import { useEffect, useState } from "react";
import FormularioEdicion from "./components/FormularioEdicion";
import TablaEdicion from "./components/TablaEdicion";
import "./ActualizarProductos.css";

function ActualizarProductos() {
  const [productos, setProductos] = useState([]);
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);
  const [mensaje, setMensaje] = useState("");

  const [formulario, setFormulario] = useState({
    nombre: "",
    descripcion: "",
    categoria: "",
    precio: "",
    cantidad: ""
  });

  useEffect(() => {
    const guardados = JSON.parse(
      localStorage.getItem("productos") || "[]"
    );

    setProductos(guardados);
  }, []);

  const seleccionarProducto = (producto) => {
    setProductoSeleccionado(producto.id);

    setFormulario({
      nombre: producto.nombre,
      descripcion: producto.descripcion,
      categoria: producto.categoria,
      precio: producto.precio,
      cantidad: producto.cantidad
    });

    setMensaje("");
  };

  const manejarCambio = (e) => {
    const { name, value } = e.target;

    setFormulario({
      ...formulario,
      [name]: value
    });
  };

  const cancelarEdicion = () => {
    setProductoSeleccionado(null);

    setFormulario({
      nombre: "",
      descripcion: "",
      categoria: "",
      precio: "",
      cantidad: ""
    });
  };

  const guardarCambios = (e) => {
    e.preventDefault();

    if (
      Number(formulario.precio) <= 0 ||
      Number(formulario.cantidad) < 0 ||
      !Number.isInteger(Number(formulario.cantidad))
    ) {
      setMensaje("Verifique el precio y la cantidad ingresados.");
      return;
    }

    const productosActualizados = productos.map((producto) =>
      producto.id === productoSeleccionado
        ? { ...producto, ...formulario }
        : producto
    );

    setProductos(productosActualizados);

    localStorage.setItem(
      "productos",
      JSON.stringify(productosActualizados)
    );

    setProductoSeleccionado(null);

    setFormulario({
      nombre: "",
      descripcion: "",
      categoria: "",
      precio: "",
      cantidad: ""
    });

    setMensaje("¡Producto actualizado correctamente!");
  };

  return (
    <div className="actualizar-productos">
      <div className="mb-4">
        <h2>Actualización de productos</h2>
        <p className="text-muted">
          Modifique la información de los productos registrados.
        </p>
      </div>

      {mensaje && (
        <div className="alert alert-info">
          {mensaje}
        </div>
      )}

      {productoSeleccionado !== null && (
        <FormularioEdicion
          formulario={formulario}
          manejarCambio={manejarCambio}
          guardarCambios={guardarCambios}
          cancelarEdicion={cancelarEdicion}
        />
      )}

      <TablaEdicion
        productos={productos}
        seleccionarProducto={seleccionarProducto}
      />
    </div>
  );
}

export default ActualizarProductos;
