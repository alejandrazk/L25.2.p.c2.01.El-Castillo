interface iJugueteData {
  codigo: number;
  proveedor: number;
  costoBase: number;
  bateria: string;
}

interface iDecoracionData {
  codigo: number;
  proveedor: number;
  costoBase: number;
  color: number;
}

// Juguete (codigo, proveedor, costoBase, bateria):
export const productosJuguete: iJugueteData[] = [
  { codigo: 11, proveedor: 1, costoBase: 10, bateria: "NO" }, // Nacional, 30% incremento ($3), PVP $13.00
  { codigo: 77, proveedor: 1, costoBase: 20, bateria: "SI" }, // Nacional, 50% incremento ($10), PVP $30.00
  { codigo: 55, proveedor: 1, costoBase: 25, bateria: "SI" }, // Nacional, 50% incremento ($12.5), PVP $37.50
  { codigo: 66, proveedor: 2, costoBase: 15, bateria: "NO" }, // Importado, 30% incremento ($4.5), PVP $19.50
];

// Decoración (codigo, proveedor, costoBase, color):
export const productosDecoracion: iDecoracionData[] = [
  { codigo: 22, proveedor: 2, costoBase: 30, color: 3 }, // Importado, 40% incremento ($12), PVP $42.00
  { codigo: 44, proveedor: 1, costoBase: 20, color: 2 }, // Nacional, 40% incremento ($8), PVP $28.00
  { codigo: 33, proveedor: 1, costoBase: 15, color: 2 }, // Nacional, 40% incremento ($6), PVP $21.00
  { codigo: 88, proveedor: 2, costoBase: 25, color: 1 }, // Importado, 40% incremento ($10), PVP $35.00
];