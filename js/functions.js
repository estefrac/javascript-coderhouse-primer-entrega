
// Función para procesar la compra según opción del usuario
export function procesarCompra(opc, payasos, carrito, totalCompra){

    if (opc === 0) {
        if(carrito.length === 0){
            alert("No compraste nada!, LA PAGARÁS CARO!")
        } else {
            totalCompra = calcularTotal(carrito);
            alert(`¡Gracias por tu compra!\nTotal gastado: $${totalCompra}`);
            envio();
        }
        return;
    }

    if (opc >= 1 && opc <= 6) {
        let yaExiste = false;
        
        for(let i = 0; i < carrito.length; i++){
            if(carrito[i].nombre === payasos[opc-1].nombre){
                yaExiste = true;
                break;
            }
        }
        
        if (!yaExiste) {
            alert(`¡Has agregado ${payasos[opc-1].nombre} al carrito por $${payasos[opc-1].precio}!`);
            agregarAlCarrito(opc, payasos, carrito);
        } else{
            alert (`El payaso ya esta en el carrito!, Elije otro!`)
        } 

        return;
    }
    
    alert("Por favor, ingrese una opción válida (0-6)");
}

// Función para agregar el payaso al Array del Carrito (Inicialmente Vacio)
export function agregarAlCarrito(opc, payasos, carrito) {
    carrito.push(payasos[opc-1])
}

// Función para calcular el total de la compra según cantidad de Payasos seleccionados
export function calcularTotal(carrito){
    let total = 0
    for(const producto of carrito ){
        total += producto.precio
    }
    return total
}

// Funcion que pide la dirección si hay contenido en el Carrito 
export function envio(){
    let dir = prompt("Ingresa Dirección de envió")
    alert(`El Payaso será enviado a ${dir}\n¡Ten cuidado NO ABRAS LA PUERTA!`)
}