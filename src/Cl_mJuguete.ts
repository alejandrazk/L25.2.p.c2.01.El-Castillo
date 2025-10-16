import Cl_mProducto from "./Cl_mProducto.js";

export default class Cl_mJuguete extends Cl_mProducto {
  private _bateria: string = "NO"; // "SI" o "NO"

  constructor({
    codigo,
    proveedor,
    costoBase,
    bateria = "NO",
  }: {
    codigo: number;
    proveedor: number;
    costoBase: number;
    bateria: string;
  }) {
    super({ codigo, proveedor, costoBase });
    this.bateria = bateria;
  }

  set bateria(bateria: string) {
    this._bateria = bateria.toUpperCase();
  }
  get bateria(): string {
    return this._bateria;
  }

  incremento(): number {
    // 50% si es a batería ("SI"), 30% en otro caso ("NO")
    if (this.bateria === "SI") {
      return this.costoBase * 0.5;
    } else {
      return this.costoBase * 0.3;
    }
  }

  toJSON() {
    return {
      ...super.toJSON(),
      bateria: this.bateria,
    };
  }
}