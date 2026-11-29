
function BuscadorProductos({ busqueda, setBusqueda }) {
  return (
    <div className="mb-4">
      <label className="form-label fw-semibold">
        Buscar producto
      </label>

      <input
        type="text"
        className="form-control"
        placeholder="Escriba el nombre del producto..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />
    </div>
  );
}

export default BuscadorProductos;
