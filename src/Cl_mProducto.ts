export default class Cl_mProducto {
    protected _codigo: number = 0;
    protected _proveedor: number = 0; /** (1=nacional, 2=importado)*/
    protected _costoBase: number = 0;
    constructor ({
        codigo,
        proveedor,
        costoBase,
    }: {
        codigo: number;
        proveedor: number
        costoBase: number;
    }) {
    
        this.codigo = codigo;
        this.proveedor = proveedor;
        this.costoBase = costoBase;
  }

  set codigo(codigo: number) {
    this._codigo = +codigo;
  }
  get codigo(): number {
    return this._codigo;
  }
  set proveedor(proveedor: number) {
    this._proveedor = +proveedor;
  }
  get proveedor(): number {
    return this._proveedor;
  }
  set costoBase(costoBase: number) {
    this._costoBase = +costoBase;
  }
  get costoBase(): number {
    return this._costoBase;
  }

  precioVenta(): number {
    return this.costoBase + this.incremento();
  }

  incremento(): number {
    return 0;  
  }

  toJSON() {
    return {
      codigo: this.codigo,
      proveedor: this.proveedor,
      costoBase: this.costoBase,
      precioVenta: this.precioVenta(),
      incremento: this.incremento(),
    };
  }

}