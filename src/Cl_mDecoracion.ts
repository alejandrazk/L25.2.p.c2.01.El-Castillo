import Cl_mProducto from "./Cl_mProducto.js";

export default class Cl_mDecoracion extends Cl_mProducto {
  private _color: number = 0; // 1=Verde, 2=Rojo, 3=Azul

  constructor({
    codigo,
    proveedor,
    costoBase,
    color = 0,
  }: {
    codigo: number;
    proveedor: number;
    costoBase: number;
    color: number;
  }) {
    super({ codigo, proveedor, costoBase });
    this.color = color;
  }

  set color(color: number) {
    this._color = +color;
  }
  get color(): number {
    return this._color;
  }

  incremento(): number {
    let porcentaje = 0.4; // 40% por defecto

    // Si es importado (proveedor=2) Y de color rojo (color=2), el incremento es 60%
    if (this.proveedor === 2 && this.color === 2) {
      porcentaje = 0.6;
    }

    return this.costoBase * porcentaje;
  }

  toJSON() {
    return {
      ...super.toJSON(),
      color: this.color,
    };
  }
}