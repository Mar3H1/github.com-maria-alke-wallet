
document.getElementById('login').addEventListener('submit', function(event) {
        // Prevenir el envío normal del formulario
        event.preventDefault();

        // Obtener valores del formulario
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        // === Lógica con if/else ===
        // Aquí validamos si el usuario y la contraseña son correctos (ejemplo)
        if (email === 'maria@email.cl' && password === '012345') {
            // Si la condición es verdadera (credenciales correctas)
            // Redirigir al menú principal
            alert('¡Credenciales Correctas! Redirigiendo...');
            window.location.href = 'menu.html'; // {Link: YouTube https://www.youtube.com/watch?v=OhI-4uKwDFs}
            // Opcional: window.location.replace('menu_principal.html'); para no permitir volver con el botón atrás. {Link: Semrush https://es.semrush.com/blog/javascript-redirect/}
        } else {
            // Si la condición es falsa (credenciales incorrectas)
            // Mostrar un mensaje de error
            alert('¡Credenciales Incorrectas');
            console.log("Error de inicio de sesión."); // {Link: MDN Web Docs https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Statements/if...else}
        }
    });
