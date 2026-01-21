const leyenda = document.querySelector('#leyenda');
const leyendaUno = document.querySelector('#leyendaUno');
const leyendaDos = document.querySelector('#leyendaDos');

const tiempo = 1000; 

$("#btnDeposit").on("click", function(){
    console.log("redirigiendo a página de depósito");
     leyenda.style.display = 'block';
            setTimeout(() => {
            window.location.href = 'deposit.html'; 
              }, tiempo);
});

$("#btnEnviar").on("click", function(){
    console.log("redirigiendo a página de Enviar dinero");
     leyendaUno.style.display = 'block';
            setTimeout(() => {
            window.location.href = 'sendmoney.html'; 
              }, tiempo);
});

$("#btnultimosMovimientos").on("click", function(){
    console.log("redirigiendo a página de Últimos movimientos");
     leyendaDos.style.display = 'block';
            setTimeout(() => {
            window.location.href = 'transactions.html'; 
              }, tiempo);
});


