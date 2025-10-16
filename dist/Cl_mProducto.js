export default class Cl_mProducto {
    constructor({ codigo, proveedor, costoBase, }) {
        this._codigo = 0;
        this._proveedor = 0; /** (1=nacional, 2=importado)*/
        this._costoBase = 0;
        this.codigo = codigo;
        this.proveedor = proveedor;
        this.costoBase = costoBase;
    }
    set codigo(codigo) {
        this._codigo = +codigo;
    }
    get codigo() {
        return this._codigo;
    }
    set proveedor(proveedor) {
        this._proveedor = +proveedor;
    }
    get proveedor() {
        return this._proveedor;
    }
    set costoBase(costoBase) {
        this._costoBase = +costoBase;
    }
    get costoBase() {
        return this._costoBase;
    }
    precioVenta() {
        return this.costoBase + this.incremento();
    }
    incremento() {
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
