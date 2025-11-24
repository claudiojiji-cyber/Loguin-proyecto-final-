// clave base para ingresar

const USUARIO_CORRECTO = "admin";
const PASSWORD_CORRECTA = "1234";

// Creamos un array para guardar nuevos usuarios
let usuariosRegistrados = [
    { usuario: USUARIO_CORRECTO, password: PASSWORD_CORRECTA, nombre: "Administrador" }
];

//  todos los elementos que necesitamos usar.

const loginForm = document.getElementById("loginForm");
const loginBox = document.getElementById("loginBox");
const registerBox = document.getElementById("registerBox");
const registerForm = document.getElementById("registerform"); 

// Elementos para el cambio de pantalla
const crearCuentaBtn = document.getElementById("crearCuentaBtn");
const volverLoginBtn = document.getElementById("volverLoginBtn");

// Mensajes de Error
const mensajeErrorLogin = document.getElementById("mensajeError"); 
const mensajeErrorRegistro = document.getElementById("mensajeErrorRegistro"); 
//  GESTIÓN DEL LOGIN 
// Implementa la validación específica solicitada: primero busca el usuario, luego comprueba la clave.
loginForm.addEventListener("submit", function(event) {
    event.preventDefault();
    mensajeErrorLogin.textContent = "";
    const usuarioIngresado = document.getElementById("usuarioLogin").value.trim();
    const passwordIngresada = document.getElementById("passwordLogin").value.trim();
    // 1. Buscamos si el usuario existe en nuestro listado
    const usuarioEncontrado = usuariosRegistrados.find(user =>
        user.usuario === usuarioIngresado
    );
    if (!usuarioEncontrado) {
        // error 1: El usuario no existe.
        mensajeErrorLogin.textContent = "Usuario incorrecto.";
        return;
    }
    // 2. Si el usuario fue encontrado, validamos la contraseña
    if (usuarioEncontrado.password === passwordIngresada) {
        // si esta todo validado me manda a la pagina que le pide primer proyecto
        console.log("Credenciales correctas. Redirigiendo a la página del proyecto...");
        // REDIRECCIÓN A TU PROYECTO
        window.location.href = "https://claudiojiji-cyber.github.io/aprendiendo-asesorar-1/";
    } else {

        // error 2: El usuario existe, pero la contraseña no coincide.
        mensajeErrorLogin.textContent = "Contraseña incorrecta.";
    }
});
// registro nuevo
// Valida los datos y añade un nuevo usuario al array 'usuariosRegistrados'.
registerForm.addEventListener("submit", function(event) {
    event.preventDefault();
    // Aseguramos que el elemento exista antes de intentar manipularlo
    if (mensajeErrorRegistro) {
        mensajeErrorRegistro.textContent = "";
    }

    // Captura de datos del formulario de registro
    const nombre = document.getElementById("nombre").value.trim();
    const apellido = document.getElementById("apellido").value.trim();
    const edad = document.getElementById("edad").value.trim();
    const nuevoPassword = document.getElementById("nuevoPassword").value.trim();
    // se usa  el nombre como nombre de usuario (todo en minúsculas y sin espacios)

    const nuevoUsuario = nombre.toLowerCase().replace(/\s/g, '');
    // Validación simple de campos obligatorios

    if (!nombre || !apellido || !edad || !nuevoPassword) {
        if (mensajeErrorRegistro) mensajeErrorRegistro.textContent = "Todos los campos son obligatorios.";
      return;
    }

    // Comprueba si el usuario (nombre) ya existe

    const usuarioExistente = usuariosRegistrados.find(user => user.usuario === nuevoUsuario);
    if (usuarioExistente) {
        if (mensajeErrorRegistro) mensajeErrorRegistro.textContent = "El nombre de usuario ya existe. Intente con otro.";
        return;
    }
    //Guardar el nuevo usuario
    const nuevoRegistro = {
        usuario: nuevoUsuario,
        password: nuevoPassword,
        nombre: nombre,
        apellido: apellido,
        edad: parseInt(edad)
    };

    usuariosRegistrados.push(nuevoRegistro);
    console.log("Nuevo usuario registrado:", nuevoRegistro);
    // envia mensaje de exito 
    alert("Usuario creado con éxito! Tu nombre de usuario es: " + nuevoUsuario);

    // Vuelve automáticamente a la pantalla de login para que ingrese
    loginBox.style.display = "block";
    registerBox.style.display = "none";
});

// --- 5. GESTIÓN DE CAMBIO DE PANTALLA ---
// Botón "Crear Usuario" (muestra Registro, oculta Login)
crearCuentaBtn.addEventListener("click", function() {
    loginBox.style.display = "none";
    registerBox.style.display = "block";
});

// Botón "Volver al login" (muestra Login, oculta Registro)

volverLoginBtn.addEventListener("click", function() {
    loginBox.style.display = "block";
    registerBox.style.display = "none";
});