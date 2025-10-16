import Cl_vProducto from "./Cl_vProducto.js";
import Cl_controlador from "./Cl_controlador.js";

export interface iJuguete {
  codigo: number;
  proveedor: number;
  costoBase: number;
  bateria: string;
}

export default class Cl_vJuguete extends Cl_vProducto {
  // Simulación de elementos HTML
  private inBateria: HTMLInputElement = {} as HTMLInputElement;
  private btAceptar: HTMLElement = {} as HTMLElement;

  constructor() {
    super();
    // Inicializar inBateria y btAceptar (similar a Cl_vVida.ts)
    // El onclick debe llamar a this.controlador?.procesarJuguete(...)
  }

  get bateria(): string {
    return this.inBateria.value;
  }

  show({ ver = true }: { ver?: boolean } = { ver: true }) {
    super.show({ ver, nombreTipo: "Juguete" });
    // Lógica para mostrar/ocultar campos específicos (similar a Cl_vVida.ts)
  }
}