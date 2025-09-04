//punto 2//

let nota1 = parseFloat(prompt("Ingrese la nota de Matematicas"));
let nota2 = parseFloat(prompt("Ingrese la nota de Sociales"));
let nota3 = parseFloat(prompt("Ingrese la nota de Español"));

let promedio = (nota1 + nota2 + nota3) / 3;

if (promedio >= 10) { 
    document.writeln(" Excelente ", promedio);

} else if (promedio >= 7 && promedio < 10) {
    document.writeln(" Bueno ", promedio);

} else if (promedio >= 4 && promedio < 7) {
    document.writeln(" Insuficiente ", promedio);
} 