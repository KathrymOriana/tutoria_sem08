// Calculadora
let info = "=========================\n";
info += "Bienvenido a la calculadora\n";
info += "=========================\n";
info += "1. Sumar\n";
info += "2. Restar\n";
info += "3. Multiplicar\n";
info += "4. Dividir\n";
info += "5. Salir\n";
info += "=========================\n";

let opc = 0;

do {
    opc = parseInt(prompt(info));
    let num1 = 0;
    let num2 = 0;

    switch(opc) {
        case 1:
            num1 = parseFloat(prompt("Ingrese el primer numero: "));
            num2 = parseFloat(prompt("Ingrese el segundo numero: "));
            alert(`La suma de ${num1} + ${num2} es: ${num1 + num2}`);
            break;
        case 2:
            num1 = parseFloat(prompt("Ingrese el primer numero: "));
            num2 = parseFloat(prompt("Ingrese el segundo numero: "));
            alert(`La resta de ${num1} - ${num2} es: ${num1 - num2}`);
            break;
        case 3:
            num1 = parseFloat(prompt("Ingrese el primer numero: "));
            num2 = parseFloat(prompt("Ingrese el segundo numero: "));
            alert(`La multiplicación de ${num1} x ${num2} es: ${num1 * num2}`);
            break;
        case 4:
            num1 = parseFloat(prompt("Ingrese el primer numero: "));
            num2 = parseFloat(prompt("Ingrese el segundo numero: "));
            alert(`La división de ${num1} ÷ ${num2} es: ${num1 / num2}`);
            break;
        case 5: 
            alert("Saliendo de la calculadora :C ...");
            break
        default:
            alert("Opcion no valida, por favor intente de nuevo.");
            break
    }

}while(opc != 5);
