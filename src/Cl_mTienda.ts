import Cl_mProducto from "./Cl_mProducto.js";

export default class Cl_mTienda {
  private acGananciaNac: number = 0;
  private cntProductos: number = 0;
  private cntImportados: number = 0;
  private acTotalVentas: number = 0;

  procesarProducto(producto: Cl_mProducto) {
    this.cntProductos++;
    this.acTotalVentas += producto.precioVenta();

    // Contar productos importados (proveedor = 2)
    if (producto.proveedor === 2) {
      this.cntImportados++;
    }

    // Acumular ganancia de productos nacionales (proveedor = 1)
    if (producto.proveedor === 1) {
      this.acGananciaNac += producto.incremento();
    } else {
      this.acGananciaNac += 0;
  }
    }

  porcentajeImportados(): number {
    if (this.cntProductos) {
      return (this.cntImportados / this.cntProductos) * 100;
    }
    return 0;
  }

    gananciaNacional(): number {
    return this.acGananciaNac;
  }
    totalVentas(): number {
    return this.acTotalVentas;
  }

  porcentajeGananciaNacional(): number {
    if (this.acTotalVentas) {
      return (this.acGananciaNac / this.acTotalVentas) * 100;
    }
    return 0;
  }

  cantidadProductos(): number {
    return this.cntProductos;
  }
}