import Cl_vJuguete, { iJuguete } from "./Cl_vJuguete.js";
import Cl_vDecoracion, { iDecoracion } from "./Cl_vDecoracion.js";
import Cl_controlador from "./Cl_controlador.js";
import Cl_vGeneral from "./Cl_vGeneral.js";

// Interfaz que representa los datos de un producto para el reporte
interface iProductoReporte {
  codigo: number;
  proveedor: number; // 1=nacional, 2=importado
  costoBase: number;
  precioVenta: number;
  incremento: number;
  bateria?: string; // Específicos de Juguete
  color?: number;   // Específicos de Decoración
}

export default class Cl_vTienda extends Cl_vGeneral {
  // Declaración de propiedades del DOM (simuladas)
  private _vJuguete: Cl_vJuguete;
  private _vDecoracion: Cl_vDecoracion;
  private dataProductos: HTMLElement;
  private lblPorcentajeImportados: HTMLElement;
  private lblGananciaNac: HTMLElement;
  private lblCantidadProductos: HTMLElement;
  private lblTotalVentas: HTMLElement;
  private btAgregarJuguete: HTMLElement;
  private btAgregarDecoracion: HTMLElement;
  
  public _controlador: Cl_controlador | undefined;

  constructor() {
    super({ formName: "mainForm" }); // Corresponde al <section id="mainForm"> del HTML

    // 1. Inicialización de Vistas de Ingreso
    this._vJuguete = new Cl_vJuguete();
    this._vDecoracion = new Cl_vDecoracion();

    // 2. Inicialización de Elementos de Reporte (Usando IDs del HTML)
    this.dataProductos = this.crearHTMLElement({ elementName: "mainForm_dataProductos" });
    this.lblPorcentajeImportados = this.crearHTMLElement({ elementName: "mainForm_lblPorcentajeImportados" });
    this.lblGananciaNac = this.crearHTMLElement({ elementName: "mainForm_lblGananciaNac" });
    this.lblCantidadProductos = this.crearHTMLElement({ elementName: "mainForm_lblCantidadProductos" });
    this.lblTotalVentas = this.crearHTMLElement({ elementName: "mainForm_lblTotalVentas" });

    // 3. Inicialización de Botones y Eventos (Usando IDs del HTML)
    this.btAgregarJuguete = this.crearHTMLButtonElement({ 
      elementName: "mainForm_btAgregarJuguete",
      onclick: () => { 
        this.show({ ver: false }); // Oculta la vista principal
        this.vJuguete.show();       // Muestra la vista de Juguete
      }
    });
    this.btAgregarDecoracion = this.crearHTMLButtonElement({ 
      elementName: "mainForm_btAgregarDecoracion",
      onclick: () => { 
        this.show({ ver: false });   // Oculta la vista principal
        this.vDecoracion.show();     // Muestra la vista de Decoración
      }
    });
  }

  // Setter para inyectar el controlador y pasarlo a las vistas anidadas
  set controlador(controlador: Cl_controlador | undefined) {
    this._controlador = controlador;
    this._vJuguete.controlador = controlador;
    this._vDecoracion.controlador = controlador;
  }
  get vJuguete(): Cl_vJuguete { return this._vJuguete; }
  get vDecoracion(): Cl_vDecoracion { return this._vDecoracion; }

  reportarProducto({
    dataProducto,
    cantidadProductos,
    totalVentas,
    porcentajeImportados,
    gananciaNacional,
  }: {
    dataProducto: iProductoReporte;
    cantidadProductos: number;
    totalVentas: number;
    porcentajeImportados: number;
    gananciaNacional: number;
  }): void {
    const proveedorStr = dataProducto.proveedor === 1 ? "Nacional" : "Importado";
    const tipo = dataProducto.bateria !== undefined ? "Juguete" : "Decoración";
    
    // Determinar la columna "Esp." (Específico)
    let especifico = '--';
    if (dataProducto.bateria !== undefined) {
        especifico = `Batería: ${dataProducto.bateria}`;
    } else if (dataProducto.color !== undefined) {
        especifico = `Color: ${dataProducto.color}`;
    }

    // Calcular el porcentaje de incremento
    const porcentajeInc = (dataProducto.incremento / dataProducto.costoBase) * 100;

    // Inserción de la fila en la tabla (simulación de DOM)
    // El HTML espera: Código | Tipo | Proveedor | Costo Base | Inc. (%) | Incremento ($) | PVP ($) | Esp.
    this.dataProductos.innerHTML += `
      <tr>
        <td>${dataProducto.codigo}</td>
        <td>${tipo}</td>
        <td>${proveedorStr}</td>
        <td class="colCurrency">${dataProducto.costoBase.toFixed(2)}</td>
        <td>${porcentajeInc.toFixed(0)}%</td>
        <td class="colCurrency">${dataProducto.incremento.toFixed(2)}</td>
        <td class="colCurrency">${dataProducto.precioVenta.toFixed(2)}</td>
        <td>${especifico}</td>
      </tr>
    `;

    // Actualizar resultados globales
    this.lblCantidadProductos.innerHTML = String(cantidadProductos);
    this.lblTotalVentas.innerHTML = totalVentas.toFixed(2);
    this.lblGananciaNac.innerHTML = gananciaNacional.toFixed(2);
    this.lblPorcentajeImportados.innerHTML = porcentajeImportados.toFixed(2);
  }

  public show({ ver = true }: { ver?: boolean } = { ver: true }) {
    super.show({ ver });
    if (ver) {
      // Al mostrar la vista principal, aseguramos que las vistas de ingreso estén ocultas
      this.vDecoracion.show({ ver: false });
      this.vJuguete.show({ ver: false });
    }
    // console.log(`[VISTA TIENDA] Mostrando vista principal: ${ver}`);
  }
}