export default class Cl_vProducto /* extends Cl_vGeneral */ {
    constructor() {
        // Simulación de elementos HTML
        this.inCodigo = {};
        this.inProveedor = {};
        this.inCostoBase = {};
        // super({ formName: "productoForm" });
        // Inicializar elementos y evento de cancelación (similar a Cl_vPoliza.ts)
    }
    get codigo() {
        return +this.inCodigo.value;
    }
    get proveedor() {
        return +this.inProveedor.value;
    }
    get costoBase() {
        return +this.inCostoBase.value;
    }
    show({ ver = true, nombreTipo = "", }) {
        // super.show({ ver });
        // Limpiar campos y establecer título
        // this.inCodigo.value = "";
        // this.inProveedor.value = "";
        // this.inCostoBase.value = "";
    }
}
