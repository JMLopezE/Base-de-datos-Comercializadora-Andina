
function ResumenInventario({ productos = [] }) {

  const totalProductos = productos.length;

  const totalUnidades = productos.reduce(
    (total, producto) => total + Number(producto.cantidad || 0),
    0
  );

  // Se considera stock bajo cuando hay 5 unidades o menos
  const productosStockBajo = productos.filter(
    (producto) =>
      Number(producto.cantidad || 0) <= 5
  ).length;

  const valorInventario = productos.reduce(
    (total, producto) =>
      total +
      (Number(producto.precio || 0) *
      Number(producto.cantidad || 0)),
    0
  );

  const indicadores = [
    {
      titulo: 'Total de productos',
      valor: totalProductos,
      color: 'primary',
      icono: 'bi-box-seam'
    },
    {
      titulo: 'Unidades disponibles',
      valor: totalUnidades.toLocaleString('es-CO'),
      color: 'success',
      icono: 'bi-collection'
    },
    {
      titulo: 'Productos con stock bajo',
      valor: productosStockBajo,
      color: 'warning',
      icono: 'bi-exclamation-triangle'
    },
    {
      titulo: 'Valor del inventario',
      valor: `$${valorInventario.toLocaleString('es-CO')}`,
      color: 'info',
      icono: 'bi-currency-dollar'
    }
  ];

  return (
    <div className="row g-3 mb-4">

      {indicadores.map((indicador, index) => (

        <div className="col-md-6 col-lg-3" key={index}>

          <div className={`card shadow-sm border-start border-4 border-${indicador.color} h-100`}>

            <div className="card-body">

              <div className="d-flex justify-content-between align-items-center">

                <div>
                  <p className="text-muted mb-2">
                    {indicador.titulo}
                  </p>

                  <h4 className="fw-bold mb-0">
                    {indicador.valor}
                  </h4>
                </div>

                <i className={`bi ${indicador.icono} fs-2 text-${indicador.color}`}></i>

              </div>

            </div>

          </div>

        </div>

      ))}

    </div>
  );
}

export default ResumenInventario;
