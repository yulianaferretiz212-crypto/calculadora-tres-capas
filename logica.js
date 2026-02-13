
// Capa: Lógica de negocio

// Aquí se procesa la información que el usuario ingresa.
// Se conecta con la capa de datos (datos.js) para guardar
// o recuperar información.

function sumar(){

    // Se obtiene los valores que el usuario ingreso
    let a = parseInt(document.getElementById("num1").value);
    let b = parseInt(document.getElementById("num2").value);

    // llama a la funcion que se encuentra en la capa de datos para realizar la suma
    let resultado = obtenerResultado(a, b);

    // Muestra el resultado al ususario
    document.getElementById("resultado").innerText = "Resultado: " + resultado;
}