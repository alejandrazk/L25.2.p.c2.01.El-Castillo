/**
 * EL CASTILLO
 * Castillo Real C.A. es una tienda que maneja para todos sus productos un código,
 * el proveedor (1=nacional, 2=importado) y un costo base.
 * Básicamente dispone de 2 líneas: 1=juguetes y 2=decoración.
 * Para efectos de cálculo del precio de venta, en el caso de los juguetes se considera
 * si es a batería y se le incrementa un 50% al costo base, y un 30% en otro caso;
 * para la decoración, cuando se trata de productos importados de color rojo
 * el incremento es de un 60% (sólo venden 3 colores: 1=verde, 2=rojo, 3=azul),
 * siendo un 40% de incremento para el resto de los casos.
 * Por cada producto que se registre en la tienda se desea determinar su PVP,
 * y para la tienda se requiere calcular el porcentaje de productos importados que dispone
 * y la ganancia que representa la venta de productos nacionales del total vendido.
 * Se tienen los siguientes datos de prueba:
 * Juguete (codigo, proveedor, costoBase, bateria):
 * (11, 1, 10, "NO")
 * (77, 1, 20, "SI")
 * (55, 1, 25, "SI")
 * (66, 2, 15, "NO")
 * Decoración (codigo, proveedor, costoBase, color):
 * (22, 2, 30, 3)
 * (44, 1, 20, 2)
 * (33, 1, 15, 2)
 * (88, 2, 25, 1)
 */

import Cl_mTienda from "./Cl_mTienda.js";
import Cl_controlador from "./Cl_controlador.js";
import Cl_vTienda from "./Cl_vTienda.js";
import Cl_mJuguete from "./Cl_mJuguete.js";
import Cl_mDecoracion from "./Cl_mDecoracion.js";

// Datos de Prueba (Simulación de un archivo _data.ts)
const productosJuguete = [
  { codigo: 11, proveedor: 1, costoBase: 10, bateria: "NO" }, // Nacional, PVP 13
  { codigo: 77, proveedor: 1, costoBase: 20, bateria: "SI" }, // Nacional, PVP 30
  { codigo: 55, proveedor: 1, costoBase: 25, bateria: "SI" }, // Nacional, PVP 37.5
  { codigo: 66, proveedor: 2, costoBase: 15, bateria: "NO" }, // Importado, PVP 19.5
];

const productosDecoracion = [
  { codigo: 22, proveedor: 2, costoBase: 30, color: 3 }, // Importado, PVP 42
  { codigo: 44, proveedor: 1, costoBase: 20, color: 2 }, // Nacional, PVP 28
  { codigo: 33, proveedor: 1, costoBase: 15, color: 2 }, // Nacional, PVP 21
  { codigo: 88, proveedor: 2, costoBase: 25, color: 1 }, // Importado, PVP 35
];

export default class Cl_index {
  private controlador: Cl_controlador;

  constructor() {
    let vista = new Cl_vTienda();
    let modelo = new Cl_mTienda();
    this.controlador = new Cl_controlador(modelo, vista);
    vista.controlador = this.controlador;
    this.iniciarData();
  }

  iniciarData() {
    console.log("--- PROCESANDO PRODUCTOS ---");
    // Procesar Juguetes
    productosJuguete.forEach((data) => this.controlador.procesarJuguete(data));
    // Procesar Decoración
    productosDecoracion.forEach((data) =>
      this.controlador.procesarDecoracion(data)
    );

    console.log("\n--- REPORTE FINAL ---");
    // Simular reporte final forzando el procesamiento del último producto
    this.controlador.reportarProducto({
      mProducto: new Cl_mDecoracion(productosDecoracion[productosDecoracion.length - 1]),
    });
  }
}
// new Cl_index(); // Línea para la ejecución de la demo.