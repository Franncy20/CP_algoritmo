
const calcularPromedio = (n1, n2, n3) => {
    let suma = Number(n1) + Number(n2) + Number(n3);
    let promedio = suma / 3;
    return parseFloat(promedio.toFixed(2));
};


function determinarEstado(promedio) {
    if (promedio >= 7) {
        return "Aprobado";
    } else {
        return "Reprobado";
    }
}


function mostrarMensaje(elementoID, texto, tipo) {
    const div = document.getElementById(elementoID);
    div.textContent = texto;
    div.className = tipo;
    
    setTimeout(() => {
        div.textContent = "";
        div.className = "";
    }, 3000);
}