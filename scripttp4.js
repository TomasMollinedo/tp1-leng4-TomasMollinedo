//variables que se usarán en múltiples funciones
let cajainfo, cajaimg, archivos;

function comenzar(){
    // Asigno los elementos del DOM a las variables
    cajainfo = document.getElementById("cajainfo");
    cajaimg = document.getElementById("cajaimg");
    archivos = document.getElementById("archivos");
    archivos.addEventListener("change", procesar, false);
}

function procesar(e){
    // Limpio el contenido previo de ambas columnas
    cajainfo.innerHTML = "";
    cajaimg.innerHTML = "";

    const archivos = e.target.files;
    const archivo = archivos[0];

    if(!archivo || !archivo.type.match(/image.*/i)){
        alert("El archivo seleccionado no es una imagen");
        return; // Detiene la ejecución si no es una imagen o no hay archivo
    }
    
    // Agrego la información del archivo a la columna de información
    cajainfo.innerHTML += `<strong>Nombre:</strong> ${archivo.name}<br>`;
    cajainfo.innerHTML += `<strong>Tamaño:</strong> ${Math.round(archivo.size / 1024)} KB<br>`;

    const lector = new FileReader();
    
    // Esta función se ejecuta cuando el lector termina de leer el archivo
    lector.onload = function(e){
        const img = document.createElement("img");
        img.src = e.target.result;
        // Agrego la imagen a la columna de imagen
        cajaimg.appendChild(img);
    }

    // Inicia la lectura del archivo para disparar el evento onload
    lector.readAsDataURL(archivo);
}

window.addEventListener("load", comenzar, false);