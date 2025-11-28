
const CLAVE_LOCALSTORAGE = "sige_estudiantes_db";


function obtenerEstudiantes() {

    let datos = localStorage.getItem(CLAVE_LOCALSTORAGE);
    
    if (datos) {
        return JSON.parse(datos); 
    } else {
        return []; 
    }
}

function guardarEstudiante(nuevoEstudiante) {
    let estudiantes = obtenerEstudiantes();
    
    estudiantes.push(nuevoEstudiante);
    
    localStorage.setItem(CLAVE_LOCALSTORAGE, JSON.stringify(estudiantes));
}

function eliminarEstudiante(cedulaParaBorrar) {
    let estudiantes = obtenerEstudiantes();
    
    let nuevosEstudiantes = estudiantes.filter(est => String(est.cedula) !== String(cedulaParaBorrar));
    
    localStorage.setItem(CLAVE_LOCALSTORAGE, JSON.stringify(nuevosEstudiantes));
}

function obtenerUnEstudiante(cedula) {
    let estudiantes = obtenerEstudiantes();
    return estudiantes.find(est => est.cedula === cedula);
}

function actualizarEstudiante(estudianteActualizado) {
    let estudiantes = obtenerEstudiantes();
    
    let indice = estudiantes.findIndex(est => est.cedula === estudianteActualizado.cedula);
    
    if (indice !== -1) {
        estudiantes[indice] = estudianteActualizado; 
        localStorage.setItem(CLAVE_LOCALSTORAGE, JSON.stringify(estudiantes));
    }
}