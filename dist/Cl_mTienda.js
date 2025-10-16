export default class Cl_mTienda {
    constructor() {
        this.acGananciaNac = 0;
        this.cntProductos = 0;
        this.cntImportados = 0;
        this.acTotalVentas = 0;
    }
    procesarProducto(producto) {
        this.cntProductos++;
        this.acTotalVentas += producto.precioVenta();
        // Contar productos importados (proveedor = 2)
        if (producto.proveedor === 2) {
            this.cntImportados++;
        }
        // Acumular ganancia de productos nacionales (proveedor = 1)
        if (producto.proveedor === 1) {
            this.acGananciaNac += producto.incremento();
        }
        else {
            this.acGananciaNac += 0;
        }
    }
    porcentajeImportados() {
        if (this.cntProductos) {
            return (this.cntImportados / this.cntProductos) * 100;
        }
        return 0;
    }
    gananciaNacional() {
        return this.acGananciaNac;
    }
    totalVentas() {
        return this.acTotalVentas;
    }
    porcentajeGananciaNacional() {
        if (this.acTotalVentas) {
            return (this.acGananciaNac / this.acTotalVentas) * 100;
        }
        return 0;
    }
    cantidadProductos() {
        return this.cntProductos;
    }
}
