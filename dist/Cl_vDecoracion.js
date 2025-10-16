import Cl_vProducto from "./Cl_vProducto.js";
export default class Cl_vDecoracion extends Cl_vProducto {
    constructor() {
        super();
        // Simulación de elementos HTML
        this.inColor = {};
        this.btAceptar = {};
        // Inicializar inColor y btAceptar (similar a Cl_vVehiculo.ts)
        // El onclick debe llamar a this.controlador?.procesarDecoracion(...)
    }
    get color() {
        return +this.inColor.value;
    }
    show({ ver = true } = { ver: true }) {
        super.show({ ver, nombreTipo: "Decoración" });
        // Lógica para mostrar/ocultar campos específicos (similar a Cl_vVehiculo.ts)
    }
}
