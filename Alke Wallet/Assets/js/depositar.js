/// Obtener elementos del DOM
const saldoElemento = document.getElementById('saldoActual');
const montoDepositoInput = document.getElementById('montoDeposito');
const botonDepo = document.getElementById('btnDepo');

// Variable para guardar el saldo 
let saldo = 2132950;
// Actualizar el saldo en pantalla
function actualizarSaldoEnPantalla() {
    saldoElemento.textContent = `Saldo: $${saldo.toFixed(0)}`;
}

// Evento al hacer clic.
botonDepo.addEventListener('click', function() {
    // 1. Obtener el valor del depósito y convertirlo a número decimal
    const montoDeposito = parseFloat(montoDepositoInput.value);

    // 2. Validar que sea un número válido y mayor que cero
    if (!isNaN(montoDeposito) && montoDeposito > 0) {
        // 3. Sumar el depósito al saldo
        saldo += montoDeposito; // ¡Suma correctamente los números!
        alert('Depósito realizado...Actualizando Saldo!'); 

        // 4. Actualizar la vista
        actualizarSaldoEnPantalla();

        // 5. Limpiar el campo de entrada (opcional)
        montoDepositoInput.value = '';
    } else {
        alert('Por favor, ingrese un monto válido para depositar.');
    }
});

// Inicializar la pantalla con el saldo actual al cargar la página
actualizarSaldoEnPantalla();


// Supongamos que 'nuevoSaldo' es tu variable

localStorage.setItem('saldoActual', montoDeposito);


