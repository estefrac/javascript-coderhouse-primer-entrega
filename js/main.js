// ----> Importamos funciones

import { procesarCompra } from './functions.js'

// ----> Constantes y Variables

const payasos = [
    {nombre: "Binky", edad: 245, altura: 1.75, precio: 500},
    {nombre: "Stitches", edad: 333, altura: 1.80, precio: 650},
    {nombre: "Krampus", edad: 666, altura: 1.65, precio: 750},
    {nombre: "Kent", edad: 450, altura: 1.90, precio: 800},
    {nombre: "Twisty", edad: 560, altura: 1.70, precio: 850},
    {nombre: "Pennywise", edad: 770, altura: 1.85, precio: 1200},
];

const carrito = [];

let opc

let totalCompra = 0;

// ----> Obtenemos la opción del usuario

while (opc != 0 ) {
    opc = parseInt(prompt(`🤡 CLOWNBLACK - Tienda de Payasos 🤡\n
    QUE PAYASO DESEA COMPRAR? (0 ➜ FINALIZAR COMPRA):
    ---------------------------------------------------------------
    1 ➜ Binky | Edad: 245 años | Altura: 1.75 cm | Precio: $500
    ---------------------------------------------------------------
    2 ➜ Stitches | Edad: 333 años | Altura: 1.80 cm | Precio: $650
    ---------------------------------------------------------------
    3 ➜ Krampus | Edad: 666 años | Altura: 1.65 cm | Precio: $750
    ---------------------------------------------------------------
    4 ➜ Kent | Edad: 450 años | Altura: 1.90 cm | Precio: $800
    ---------------------------------------------------------------
    5 ➜ Twisty | Edad: 560 años | Altura: 1.70 cm | Precio: $850
    ---------------------------------------------------------------
    6 ➜ Pennywise | Edad: 770 años | Altura: 1.85 cm | Precio: $1200
    ---------------------------------------------------------------
    `));

    procesarCompra(opc, payasos, carrito, totalCompra);
}