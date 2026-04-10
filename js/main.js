AOS.init({
    duration: 1000,
    once: true
});

const formulario = document.getElementById("miFormulario");

formulario.addEventListener("submit", function(evento){
    evento.preventDefault();
    alert("Mensaje enviado correctamente. Esta es una simulación en frontend.");
    formulario.reset();
});