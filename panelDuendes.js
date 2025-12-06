"use strict";
// Activa el modo estricto de JavaScript.
// Esto ayuda a evitar errores comunes y hace que el código sea más seguro.

const KEY_DUENDE = "duende";
const KEY_NINIOS = "ninios";

let duende = null;
let ninios = [];

//  FUNCIONES AUXILIARES
const $ = (id) => document.getElementById(id);

window.addEventListener("DOMContentLoaded", () => {
  // Este evento se ejecuta cuando TODO el HTML ya ha sido cargado.
  // Es el momento ideal para inicializar la página.

  // TODO: Recuperar duende del localStorage o pedirlo con prompt()
  // Aquí deberíamos comprobar si en localStorage existe un duende guardado.
  // Si no existe, se le pide al usuario (con prompt) que escriba su nombre.
  // Luego lo guardamos en localStorage.

  function cargarEstado() {
    duende = localStorage.getItem(KEY_DUENDE) || null;
    const niniosGuardados = localStorage.getItem(KEY_NINIOS);
    ninios = niniosGuardados ? JSON.parse(niniosGuardados) : [];
  }

  function pedirDuende() {
    if (!duende) {
      duende = prompt("Introduce el nombre del operario");
      if (duende === "" || duende === null) {
        duende = "Anónimo";
      }
      establecerDuende(duende);
    } else {
      establecerDuende(duende);
    }
  }

  // TODO: Mostrar el nombre del duende
  // Después de conseguir el nombre del duende, lo mostramos en el <h2 id="duende">.

  function establecerDuende(nombre) {
    localStorage.setItem("duende", nombre);
    duende = nombre;
    let nombreDuende = $("duende");
    nombreDuende.textContent = `Bienvenido/a, ${duende}`;
  }

  // TODO: Asignar eventos a los botones
  // Aquí se añadirán los eventos de click:
  // - botón "Registrar"
  // - botón "Ver listado"
  // - botón "Enviar al Polo Norte"
  // - botón "Cambiar duende"

  $("registrar").addEventListener("click", registrarNinio);
  $("ver").addEventListener("click", () => verListado());
  $("enviar").addEventListener("click", () =>
    window.open("https://santaclausvillage.info", "_blank")
  );
  $("cambiar").addEventListener("click", () => cambiarDuende());

  // TODO: Iniciar cuenta atrás a Navidad
  // En esta parte se llamará a una función que calcule
  // cuántos días, horas y minutos faltan para Navidad
  // y lo muestre en el elemento con id="cuentaAtras".

  function cuentaAtras() {
    let fechaHoy = new Date();
    let fechaNavidad = new Date(2025, 12, 25, 0, 0, 0);
    let cuentaAtras = fechaNavidad - fechaHoy;
    
    // Convertir
    let segundosTotales = Math.floor(cuentaAtras / 1000);
    let minutosTotales = Math.floor(segundosTotales / 60);
    let horasTotales = Math.floor(minutosTotales / 60);
    let dias = Math.floor(horasTotales / 24);

    let horas = horasTotales % 24;
    let minutos = minutosTotales % 60;
    let segundos = segundosTotales % 60;

    // Mostrar
    $("cuentaAtras").innerHTML = `Faltan: ${dias} días, ${horas} horas, ${minutos} minutos y ${segundos} segundos para Navidad`;
    //$("cuentaAtras").innerHTML = `Faltan: ${cuentaAtras} para Navidad`;
  }

  //GENERAR LOS JUGUETES DE FORMA DINÁMICA SI ES BUENO
  //Localizamos el evento que genera el select
  let cambioComportamiento = $("comportamiento");
  cambioComportamiento.addEventListener("change", () => mostrarJuguetes());

  //  REGISTRAR NIÑO
  function registrarNinio(e) {
    e.preventDefault();
    let formulario = $("registro");
    let nombre = $("nombre");
    let comportamiento = $("comportamiento");
    let juguete = $("campoJuguetes");

    // VALIDAR NOMBRE VACIO
    if (nombre.value.trim() === "") {
      alert("Debes introducir un nombre.");
      return;
    }

    // CREAR EL NIÑO
    let ninio = {
      nombre: nombre.value.trim(),
      comportamiento: comportamiento.value.trim(),
      juguete: juguete.value.trim(),
    };

    // AÑADIMOS AL ARRAY
    ninios.push(ninio);

    // AÑADIMOS A LOCALSTORAGE
    guardarNinio();

    // MOSTRAMOS POR PANTALLA QUE EL VEHÍCULO SE HA GUARDADO
    alert("Niño registrado correctamente");

    // RESETEAMOS EL FORMULARIO
    //formulario.reset();

    // VOLVEMOS A LA HOME
    //iniciar();
  }

  function cambiarDuende() {
    duende = prompt("Introduce el nombre del nuevo operario");
    if (duende === "" || duende === null) {
      duende = "Anónimo";
    }
    establecerDuende(duende);
  }

  function mostrarJuguetes() {
    if (cambioComportamiento.value === "bueno") {
      // Localizamos donde vamos a incluir el select
      let juguetes = $("jugueteContainer");

      // Crear campo juguetes
      let campoJuguetes = document.createElement("select");
      campoJuguetes.id = "campoJuguetes";

      // Contenido del select
      campoJuguetes.innerHTML = `
        <option value="game_boy" selected>Game Boy</option>
        <option value="mega_drive">Mega Drive</option>
        <option value="super_nintendo">Super Nintendo</option>
        <option value="halcon_milenario">Halcon Milenario</option>
        <option value="gijoe">G.I.JOE</option>
    `;

      // Insertarlo en el formulario
      juguetes.appendChild(campoJuguetes);
    } else {
      let juguetes = $("jugueteContainer");
      juguetes.innerHTML = "";
    }
  }

  function guardarNinio() {
    localStorage.setItem("ninios", JSON.stringify(ninios));
  }

  function verListado() {
    const cont = $("ver");

    if (!ninios.length) {
      alert("No hay niños registrados");
      return;
    }

    const tabla = document.createElement("table");
    tabla.classList.add("listado-ninios");

    const thead = document.createElement("thead");
    thead.innerHTML = `
    <tr>
      <th>Nombre</th>
      <th>Comportamiento</th>
      <th>Jueguete</th>
    </tr>
  `;
    tabla.appendChild(thead);

    const tbody = document.createElement("tbody");

    ninios.forEach((v) => {
      const fila = document.createElement("tr");
      fila.innerHTML = `
      <td>${v.nombre}</td>
      <td>${v.comportamiento}</td>
      <td>${v.juguete}</td>
    `;
      tbody.appendChild(fila);
    });

    tabla.appendChild(tbody);
    cont.appendChild(tabla);
  }

  console.log(localStorage);
  cargarEstado();
  pedirDuende();
  cuentaAtras();
});

// ===========================================
//      OTRAS FUNCIONES A IMPLEMENTAR
// ===========================================

// TODO: Función para registrar niño (guardar en localStorage)
// Esta función debe tomar el nombre, comportamiento y juguetes,
// crear un objeto y guardarlo en un array dentro de localStorage.
// Puede llamarse registrarNino().

// TODO: Función para mostrar juguetes si es bueno
// Cuando el usuario selecciona "bueno" en el select,
// aquí se generarán inputs o desplegables de juguetes.
// Si el comportamiento es "malo", no se muestran juguetes.

// TODO: Función para ver listado
// Aquí se recuperan todos los niños guardados en localStorage,
// se genera HTML y se muestra dentro del <section id="listado">.

// TODO: Función para enviar al Polo Norte (window.open)
// Simula un envío abriendo una nueva ventana con un diseño navideño,
// o mostrando los datos enviados mediante query params.

// TODO: Función para cambiar duende
// Borra el duende actual del localStorage,
// vuelve a pedir uno con prompt() y lo muestra en pantalla.

// TODO: Función para actualizar cuenta atrás
// Calcula la fecha actual y la compara con el 25 de diciembre.
// Muestra cuántos días, horas y minutos faltan.
// También se puede hacer que se actualice cada segundo con setInterval().
