let temperatura;

while (true) {

    temperatura = Number(prompt("Ingresa la temperatura en grados Celsius:"));
    if (!isNaN(temperatura)) {
        break;
    }
    alert("Error. Debes ingresar un número.");
}

let fahrenheit = (temperatura * 9 / 5) + 32;
let kelvin = temperatura + 273.15;

console.log("Temperatura en Celsius:", temperatura);
console.log("Grados Fahrenheit:", fahrenheit);
console.log("Grados Kelvin:", kelvin);

alert(
`Temperatura en Celsius: ${temperatura}°C
Grados Fahrenheit: ${fahrenheit}°F
Grados Kelvin: ${kelvin} K`
);