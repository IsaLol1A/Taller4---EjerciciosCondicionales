//Punto 1//
let altura1 = parseInt(prompt("Digite la altura de la persona"))

if(altura1 <= 150){
    document.writeln("Persona de altura baja")
} 

if(altura1 >=151 && altura1 <= 170){
    document.writeln("Persona de altura media")
}

if(altura1 > 171){
    document.writeln("Persona de altura alta")
}

//punto 2//
let nota1 = parseInt(prompt("Nota de Matematicas "))
let nota2 = parseInt(prompt("Nota de Español "))
let nota3 = parseInt(prompt("Nota de Sociales "))

let promedio = (nota1 + nota2 + nota3) / 3;

if (promedio >= 10) { 
    document.writeln(" Excelente ", promedio);

} else if (promedio >= 7 && promedio < 10) {
    document.writeln(" Bueno ", promedio);
    
} else if (promedio >= 4 && promedio < 7) {
    document.writeln(" Insuficiente ", promedio);
} 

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

//Punto 4//
let precio = parseFloat(prompt("Ingrese el precio por escritorio:"));
let cantidad = parseInt(prompt("Ingrese la cantidad de escritorios:"));

let porcentaje = cantidad < 5 ? 0.10 : (cantidad < 10 ? 0.20 : 0.40);
let descuento = precio * cantidad * porcentaje;
let total = precio * cantidad - descuento; 

document.writeln("Descuento: $" + descuento + "<br>");
document.writeln("Total a pagar: $" + total);