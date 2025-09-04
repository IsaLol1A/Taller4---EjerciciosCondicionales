//Punto 2//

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