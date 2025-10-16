import Cl_mProducto from "./Cl_mProducto.js";
export default class Cl_mJuguete extends Cl_mProducto {
    constructor({ codigo, proveedor, costoBase, bateria = "NO", }) {
        super({ codigo, proveedor, costoBase });
        this._bateria = "NO"; // "SI" o "NO"
        this.bateria = bateria;
    }
    set bateria(bateria) {
        this._bateria = bateria.toUpperCase();
    }
    get bateria() {
        return this._bateria;
    }
    incremento() {
        // 50% si es a batería ("SI"), 30% en otro caso ("NO")
        if (this.bateria === "SI") {
            return this.costoBase * 0.5;
        }
        else {
            return this.costoBase * 0.3;
        }
    }
    toJSON() {
        return Object.assign(Object.assign({}, super.toJSON()), { bateria: this.bateria });
    }
}
