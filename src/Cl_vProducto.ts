// import Cl_vGeneral from "./Cl_vGeneral.js"; // Se asume su existencia
import Cl_controlador from "./Cl_controlador.js";

export default class Cl_vProducto /* extends Cl_vGeneral */ {
  public controlador: Cl_controlador | undefined;
  // Simulación de elementos HTML
  private inCodigo: HTMLInputElement = {} as HTMLInputElement;
  private inProveedor: HTMLInputElement = {} as HTMLInputElement;
  private inCostoBase: HTMLInputElement = {} as HTMLInputElement;

  constructor() {
    // super({ formName: "productoForm" });
    // Inicializar elementos y evento de cancelación (similar a Cl_vPoliza.ts)
  }

  get codigo(): number {
    return +this.inCodigo.value;
  }
  get proveedor(): number {
    return +this.inProveedor.value;
  }
  get costoBase(): number {
    return +this.inCostoBase.value;
  }

  show({
    ver = true,
    nombreTipo = "",
  }: {
    ver?: boolean;
    nombreTipo?: string;
  }): void {
    // super.show({ ver });
    // Limpiar campos y establecer título
    // this.inCodigo.value = "";
    // this.inProveedor.value = "";
    // this.inCostoBase.value = "";
  }
}