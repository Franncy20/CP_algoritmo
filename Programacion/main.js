

document.addEventListener('DOMContentLoaded', () => {

    const formulario = document.getElementById('formEstudiante');

    if (formulario) {
        verificarEdicion();

        formulario.addEventListener('submit', function(evento) {
            evento.preventDefault();

            const cedula = document.getElementById('cedula').value;
            const nombre = document.getElementById('nombre').value;
            const n1 = document.getElementById('nota1').value;
            const n2 = document.getElementById('nota2').value;
            const n3 = document.getElementById('nota3').value;

            const promedio = calcularPromedio(n1, n2, n3);
            const estado = determinarEstado(promedio);

            const estudianteObj = {
                cedula: cedula,
                nombre: nombre,
                n1: n1,
                n2: n2,
                n3: n3,
                promedio: promedio,
                estado: estado
            };

            if (document.getElementById('cedula').disabled) {
                actualizarEstudiante(estudianteObj);
                mostrarMensaje('mensajeAlerta', 'Estudiante actualizado correctamente', 'exito');
                

                localStorage.removeItem('cedula_editar');
                
                setTimeout(() => {
                    window.location.href = 'vista2.html';
                }, 1500);

            } else {
                guardarEstudiante(estudianteObj);
                mostrarMensaje('mensajeAlerta', 'Estudiante guardado con éxito', 'exito');
                formulario.reset();
            }
        });
    }

    const cuerpoTabla = document.getElementById('tablaCuerpo');

    if (cuerpoTabla) {
        cargarTabla();
    }

    function cargarTabla() {
        const estudiantes = obtenerEstudiantes();
        cuerpoTabla.innerHTML = '';

        let sumaPromedios = 0;
        let contAprobados = 0;
        let contReprobados = 0;

        estudiantes.forEach((est) => {
            sumaPromedios += est.promedio;
            if(est.estado === "Aprobado") contAprobados++;
            else contReprobados++;

            const fila = document.createElement('tr');
            fila.innerHTML = `
                <td>${est.cedula}</td>
                <td>${est.nombre}</td>
                <td>${est.n1}</td>
                <td>${est.n2}</td>
                <td>${est.n3}</td>
                <td><b>${est.promedio}</b></td>
                <td style="color: ${est.estado === 'Aprobado' ? 'green' : 'red'}">${est.estado}</td>
                <td>
                    <button class="btn-editar" onclick="irAEditar('${est.cedula}')" style="background-color: #3498db;">Editar</button>
                    <button class="btn-eliminar" onclick="borrar('${est.cedula}')">Eliminar</button>
                </td>
            `;
            cuerpoTabla.appendChild(fila);
        });

        actualizarEstadisticas(estudiantes.length, sumaPromedios, contAprobados, contReprobados);
    }

    function actualizarEstadisticas(total, sumaProm, aprobados, reprobados) {
        document.getElementById('totalEstudiantes').textContent = total;
        document.getElementById('totalAprobados').textContent = aprobados;
        document.getElementById('totalReprobados').textContent = reprobados;
        let promGlobal = total > 0 ? (sumaProm / total).toFixed(2) : 0;
        document.getElementById('promedioGeneral').textContent = promGlobal;
    }
});


function borrar(cedula) {
    if(confirm("¿Estás seguro de eliminar este estudiante?")) {
        eliminarEstudiante(cedula);
        location.reload();
    }
}

function irAEditar(cedula) {
    localStorage.setItem('cedula_editar', cedula);
    window.location.href = 'index.html';
}

function verificarEdicion() {
    const cedulaEditar = localStorage.getItem('cedula_editar');
    
    if (cedulaEditar) {
        const est = obtenerUnEstudiante(cedulaEditar);
        
        if (est) {
            document.getElementById('cedula').value = est.cedula;
            document.getElementById('nombre').value = est.nombre;
            document.getElementById('nota1').value = est.n1;
            document.getElementById('nota2').value = est.n2;
            document.getElementById('nota3').value = est.n3;

            document.getElementById('cedula').disabled = true;
            
            document.getElementById('btnGuardar').textContent = "Actualizar Estudiante";
        }
    }
}