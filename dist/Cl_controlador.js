import Cl_mJuguete from "./Cl_mJuguete.js";
import Cl_mDecoracion from "./Cl_mDecoracion.js";
export default class Cl_controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
    }
    procesarJuguete(data) {
        let mJuguete = new Cl_mJuguete({
            codigo: data.codigo,
            proveedor: data.proveedor,
            costoBase: data.costoBase,
            bateria: data.bateria,
        });
        this.modelo.procesarProducto(mJuguete);
        this.reportarProducto({ mProducto: mJuguete });
    }
    procesarDecoracion(data) {
        let mDecoracion = new Cl_mDecoracion({
            codigo: data.codigo,
            proveedor: data.proveedor,
            costoBase: data.costoBase,
            color: data.color,
        });
        this.modelo.procesarProducto(mDecoracion);
        this.reportarProducto({ mProducto: mDecoracion });
    }
    reportarProducto({ mProducto }) {
        this.vista.reportarProducto({
            dataProducto: Object.assign(Object.assign({}, mProducto.toJSON()), mProducto.toJSON()),
            cantidadProductos: this.modelo.cantidadProductos(),
            totalVentas: this.modelo.totalVentas(),
            gananciaNacional: this.modelo.gananciaNacional(),
            porcentajeImportados: this.modelo.porcentajeImportados(),
        });
        this.vista.show();
    }
}
