import Cl_mProducto from "./Cl_mProducto.js";
export default class Cl_mDecoracion extends Cl_mProducto {
    constructor({ codigo, proveedor, costoBase, color = 0, }) {
        super({ codigo, proveedor, costoBase });
        this._color = 0; // 1=Verde, 2=Rojo, 3=Azul
        this.color = color;
    }
    set color(color) {
        this._color = +color;
    }
    get color() {
        return this._color;
    }
    incremento() {
        let porcentaje = 0.4; // 40% por defecto
        // Si es importado (proveedor=2) Y de color rojo (color=2), el incremento es 60%
        if (this.proveedor === 2 && this.color === 2) {
            porcentaje = 0.6;
        }
        return this.costoBase * porcentaje;
    }
    toJSON() {
        return Object.assign(Object.assign({}, super.toJSON()), { color: this.color });
    }
}
