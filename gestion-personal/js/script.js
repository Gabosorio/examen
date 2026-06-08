// =====================================
// ARREGLO DONDE SE GUARDARÁN LOS USUARIOS
// =====================================
let usuarios = [];
// =====================================
// OBTENER EL FORMULARIO
// =====================================

const formulario = document.getElementById("formulario");
// =====================================
// EVENTO SUBMIT
// SE EJECUTA AL PRESIONAR EL BOTÓN
// =====================================
formulario.addEventListener("submit", function (evento) {
     // EVITA QUE LA PÁGINA SE RECARGUE
    evento.preventDefault();
    // LLAMAR FUNCIÓN
    agregarUsuario();
    });
// =====================================
// FUNCIÓN PARA AGREGAR USUARIO
// =====================================

function agregarUsuario() {
    // OBTENER DATOS DEL FORMULARIO
    const nombre =
    document.getElementById("nombre").value;
    const apellido =
    document.getElementById("apellido").value;
    const fechaNacimiento =
    document.getElementById("fechaNacimiento").value;
    const correo =
    document.getElementById("correo").value;
    const cargo =
    document.getElementById("cargo").value;
    const fechaIngreso =
    document.getElementById("fechaIngreso").value;
    // ======================================
    // VALIDAR CAMPOS VACÍOS
    // ======================================
    if (
        (nombre === "") ||
        (apellido === "") ||
        (fechaNacimiento === "") ||
        (correo === "") ||
        (cargo === "") ||
        (fechaIngreso === "")
    ) {
        alert("Debe completar todos los campos");
        return;
    }
// ======================================
// VALIDAR MAYOR DE 18 AÑOS
// ======================================

const edad = calcularEdad(fechaNacimiento);

if(edad < 18){

    alert("El trabajador debe ser mayor de 18 años");

    return;

}
// ======================================
// VALIDAR FECHA DE INGRESO
// ======================================

const fechaNacDate = new Date(fechaNacimiento);
const fechaIngDate = new Date(fechaIngreso);

if (fechaIngDate <= fechaNacDate) {

    alert("La fecha de ingreso debe ser posterior a la fecha de nacimiento");

    return;
}
// ======================================
// VALIDAR CORREO REPETIDO
// ======================================

const correoExiste = usuarios.some(function(usuario) {
    return usuario.correo === correo;
});

if (correoExiste) {

    alert("Este correo ya está registrado");

    return;
}
// ======================================
// CREAR OBJETO USUARIO
// ======================================

const nuevoUsuario = {
    nombre: nombre,
    apellido: apellido,
    fechaNacimiento: fechaNacimiento,
    correo: correo,
    cargo: cargo,
    fechaIngreso: fechaIngreso
};

// GUARDAR USUARIO EN EL ARREGLO
usuarios.push(nuevoUsuario);
// ======================================
// MOSTRAR USUARIOS EN LA TABLA
// ======================================

mostrarUsuarios();
// LIMPIAR FORMULARIO
formulario.reset();
//mensaje de éxito
alert("Trabajador registrado correctamente");

    // MOSTRAR EN CONSOLA

    console.log(nombre);
    console.log(apellido);
    console.log(fechaNacimiento);
    console.log(correo);
    console.log(cargo);
    console.log(fechaIngreso);

}

// ======================================
// FUNCIÓN PARA CALCULAR EDAD
// ======================================
function calcularEdad(fechaNacimiento) {
    const hoy = new Date();
    const fechaNac = new Date(fechaNacimiento);
    let edad = hoy.getFullYear() - fechaNac.getFullYear();
    const mes = hoy.getMonth() - fechaNac.getMonth();
    if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNac.getDate())) {
        edad--;
    }
    return edad;
}
// ======================================
// MOSTRAR USUARIOS EN TABLA
// ======================================

function mostrarUsuarios() {

    // OBTENER EL TBODY

    const tabla =
    document.getElementById("tablaUsuarios");

    // LIMPIAR TABLA

    tabla.innerHTML = "";

    // RECORRER ARREGLO

    usuarios.forEach(function(usuario, indice) {

        tabla.innerHTML += `
            <tr>

                <td>${usuario.nombre}</td>

                <td>${usuario.apellido}</td>

                <td>${usuario.correo}</td>

                <td>${usuario.cargo}</td>

                <td>${usuario.fechaIngreso}</td>

                <td>
                    <button
                        class="btn btn-danger btn-sm"
                        onclick="eliminarUsuario(${indice})">

                        Eliminar

                    </button>
                </td>

            </tr>
        `;

    });

}
// ======================================
// ELIMINAR USUARIO
// ======================================

function eliminarUsuario(indice) {

    const confirmar = confirm(
        "¿Está seguro que desea eliminar este trabajador?"
    );

    if (!confirmar) {
        return;
    }

    usuarios.splice(indice, 1);

    mostrarUsuarios();

}