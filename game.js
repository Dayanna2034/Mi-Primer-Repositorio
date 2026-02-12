let NumRamdom = Math.floor(Math.random() * 20) + 1;
let attempts = 0;
let numUser;

while (numUser !== NumRamdom) {

    numUser = parseInt(prompt("Adivina el número (1-20):"));
    attempts++;

    if (isNaN(numUser)) {
        alert("Ingresa un número válido");
    } 
    else if (numUser === NumRamdom) {
        alert(" ¡Correcto! Intentos: " + attempts);
    } 
    else if (Math.abs(NumRamdom - numUser) <= 3) {
        alert("Caliente");
    } 
    else {
        alert("Frío");
    }
}