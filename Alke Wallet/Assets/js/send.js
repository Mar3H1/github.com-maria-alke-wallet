/// Obtener elementos del DOM
const saldoElemento = document.getElementById('saldoActual');
const montoEnvioInput = document.getElementById('montoEnvio');
const botonEnvio = document.getElementById('btnEnvio');

// Variable para guardar el saldo 
let saldo = 2132950;
// Actualizar el saldo en pantalla
function actualizarSaldoEnPantalla() {
    saldoElemento.textContent = `Saldo: $${saldo.toFixed(0)}`;
}

// Evento al hacer clic.
botonEnvio.addEventListener('click', function() {
    // 1. Obtener el valor del depósito y convertirlo a número decimal
    const monto = parseFloat(montoEnvioInput.value);

    // 2. Validar que sea un número válido y mayor que cero
    if (!isNaN(monto) && monto > 0) {
        // 3. Sumar el depósito al saldo
        saldo -= monto; // ¡Suma correctamente los números!
        alert('Envío realizado...Actualizando Saldo!'); 

        // 4. Actualizar la vista
        actualizarSaldoEnPantalla();

        // 5. Limpiar el campo de entrada (opcional)
        montoEnvioInput.value = '';
    } else {
        alert('Por favor, ingrese un monto válido para depositar.');
    }
});

// Inicializar la pantalla con el saldo actual al cargar la página
actualizarSaldoEnPantalla();


// Supongamos que 'nuevoSaldo' es tu variable

localStorage.setItem('saldoActual', montoEnvio);


