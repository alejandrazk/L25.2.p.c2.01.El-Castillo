import Cl_mTienda from "./Cl_mTienda.js";
import Cl_mProducto from "./Cl_mProducto.js";
import Cl_mJuguete from "./Cl_mJuguete.js";
import Cl_mDecoracion from "./Cl_mDecoracion.js";
import Cl_vTienda from "./Cl_vTienda.js";
import { iJuguete } from "./Cl_vJuguete.js";
import { iDecoracion } from "./Cl_vDecoracion.js";

export default class Cl_controlador {
  public modelo: Cl_mTienda;
  public vista: Cl_vTienda;

  constructor(modelo: Cl_mTienda, vista: Cl_vTienda) {
    this.modelo = modelo;
    this.vista = vista;
  }

  procesarJuguete(data: iJuguete) {
    let mJuguete = new Cl_mJuguete({
      codigo: data.codigo,
      proveedor: data.proveedor,
      costoBase: data.costoBase,
      bateria: data.bateria,
    });
    this.modelo.procesarProducto(mJuguete);
    this.reportarProducto({ mProducto: mJuguete });
  }

  procesarDecoracion(data: iDecoracion) {
    let mDecoracion = new Cl_mDecoracion({
      codigo: data.codigo,
      proveedor: data.proveedor,
      costoBase: data.costoBase,
      color: data.color,
    });
    this.modelo.procesarProducto(mDecoracion);
    this.reportarProducto({ mProducto: mDecoracion });
  }

  reportarProducto({ mProducto }: { mProducto: Cl_mProducto }) {
        this.vista.reportarProducto({
            dataProducto: { ...mProducto.toJSON(), ...mProducto.toJSON() },
            cantidadProductos: this.modelo.cantidadProductos(),
            totalVentas: this.modelo.totalVentas(),
            gananciaNacional: this.modelo.gananciaNacional(),
            porcentajeImportados: this.modelo.porcentajeImportados(),
        });
        this.vista.show();
    }
}