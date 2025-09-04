//Punto 3//

let estatura = parseFloat(prompt("Ingrese su estatura en centimetros"));
let velocidad = parseFloat(prompt("Ingrese su velocidad en m/s"));
let edad = parseInt(prompt("Ingrese su edad"));

if (estatura >= 170 && velocidad >= 100) {
    document.writeln("Puedes entrar al equipo");
if (edad < 18) {
    document.writeln(" Seras asignado al equipo de menores ");
} else {
    document.writeln(" Seras asignado al equipo de mayores ");
}
} else {
    document.writeln("No puedes entrar al equipo");
}
