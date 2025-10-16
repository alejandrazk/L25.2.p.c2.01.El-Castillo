import Cl_vProducto from "./Cl_vProducto.js";
import Cl_controlador from "./Cl_controlador.js";

export interface iDecoracion {
  codigo: number;
  proveedor: number;
  costoBase: number;
  color: number;
}

export default class Cl_vDecoracion extends Cl_vProducto {
  // Simulación de elementos HTML
  private inColor: HTMLInputElement = {} as HTMLInputElement;
  private btAceptar: HTMLElement = {} as HTMLElement;

  constructor() {
    super();
    // Inicializar inColor y btAceptar (similar a Cl_vVehiculo.ts)
    // El onclick debe llamar a this.controlador?.procesarDecoracion(...)
  }

  get color(): number {
    return +this.inColor.value;
  }

  show({ ver = true }: { ver?: boolean } = { ver: true }) {
    super.show({ ver, nombreTipo: "Decoración" });
    // Lógica para mostrar/ocultar campos específicos (similar a Cl_vVehiculo.ts)
  }
}