// app.js - Este archivo hace que la página funcione e interactúe con el usuario

// ---  CAMBIAR TEMA  DE CLARO / OSCURO ---
const btnTema = document.getElementById('btnTema');

if (btnTema) {
    btnTema.textContent = 'Modo Oscuro';

    btnTema.addEventListener('click', () => {
        document.body.classList.toggle('tema-oscuro');

        const oscuro = document.body.classList.contains('tema-oscuro');

        btnTema.textContent = oscuro
            ? 'Modo Claro'
            : ' Modo Oscuro';
    });
}

// --- GESTOR DE TAREAS ---
const formTarea = document.getElementById('formTarea');
const inputTarea = document.getElementById('inputTarea');
const selectMateria = document.getElementById('selectMateria');
const listaTareas = document.getElementById('listaTareas');
const mensajeTareas = document.getElementById('mensajeTareas');

if (formTarea) {
    formTarea.addEventListener('submit', (e) => {
        e.preventDefault();

        const texto = inputTarea.value.trim();

        if (texto === '') return;

        const li = document.createElement('li');
        const span = document.createElement('span');

        span.textContent = `${selectMateria.value}: ${texto}`;

        const btnHecho = document.createElement('button');
        btnHecho.textContent = 'Hecha';
        btnHecho.className = 'btn btn-primario btn-pequeno';

        btnHecho.addEventListener('click', () => {
            span.classList.toggle('tarea-completada');
        });

        const btnBorrar = document.createElement('button');
        btnBorrar.textContent = 'Borrar';
        btnBorrar.className = 'btn btn-peligro btn-pequeno';

        btnBorrar.addEventListener('click', () => {
            li.remove();
        });

        const divBtns = document.createElement('div');
        divBtns.append(btnHecho, btnBorrar);

        li.append(span, divBtns);
        listaTareas.appendChild(li);

        mensajeTareas.textContent = 'Tarea agregada correctamente ';

        inputTarea.value = '';
        inputTarea.focus();
    });
}

// ---  CALCULADORA DE PROMEDIO ---
const formCalificacion = document.getElementById('formCalificacion');
const inputAsignatura = document.getElementById('inputAsignatura');
const inputCalificacion = document.getElementById('inputCalificacion');
const listaNotas = document.getElementById('listaNotas');
const valorPromedio = document.getElementById('valorPromedio');
const estadoAcademico = document.getElementById('estadoAcademico');
const mensajePromedio = document.getElementById('mensajePromedio');
const btnLimpiarNotas = document.getElementById('btnLimpiarNotas');

let notas = [];

function actualizarPromedio() {
    if (notas.length === 0) {
        valorPromedio.textContent = '0.00';
        estadoAcademico.textContent = 'Sin resultado';
        estadoAcademico.className = 'insignia';
        return;
    }

    const suma = notas.reduce((a, b) => a + b.calificacion, 0);
    const promedio = suma / notas.length;

    valorPromedio.textContent = promedio.toFixed(2);

    if (promedio >= 6) {
        estadoAcademico.textContent = 'Aprobado ';
        estadoAcademico.className = 'insignia aprobado';
    } else {
        estadoAcademico.textContent = 'Reprobado ';
        estadoAcademico.className = 'insignia reprobado';
    }
}

if (formCalificacion) {
    formCalificacion.addEventListener('submit', (e) => {
        e.preventDefault();

        const materia = inputAsignatura.value.trim();
        const calif = parseFloat(inputCalificacion.value);

        if (
            materia === '' ||
            isNaN(calif) ||
            calif < 0 ||
            calif > 10
        ) {
            mensajePromedio.textContent =
                'Escribe una materia y una calificación entre 0 y 10';
            return;
        }

        notas.push({
            materia,
            calificacion: calif
        });

        const li = document.createElement('li');
        li.textContent = `${materia}: ${calif}`;

        const btnBorrar = document.createElement('button');
        btnBorrar.textContent = 'BORRAR';
        btnBorrar.className = 'btn btn-peligro btn-pequeno';

        btnBorrar.addEventListener('click', () => {
            const index = notas.findIndex(
                n =>
                    n.materia === materia &&
                    n.calificacion === calif
            );

            if (index !== -1) {
                notas.splice(index, 1);
            }

            li.remove();
            actualizarPromedio();
        });

        li.appendChild(btnBorrar);
        listaNotas.appendChild(li);

        mensajePromedio.textContent =
            'Nota añadida correctamente ';

        actualizarPromedio();

        inputAsignatura.value = '';
        inputCalificacion.value = '';
    });
}

if (btnLimpiarNotas) {
    btnLimpiarNotas.addEventListener('click', () => {
        notas = [];
        listaNotas.innerHTML = '';
        mensajePromedio.textContent = 'Notas limpiadas';
        actualizarPromedio();
    });
}