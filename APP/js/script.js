
async function getAccidentes(){
    //llamamos a la api con la url 
    const url = new URL("https://api.euskadi.eus/traffic/v1.0/incidences");

    //si la llamada es exito seguimos adelante, si no avisamos que no funciono
    const response = await fetch(url.toString());

    if(response.ok) {
        //guardamos los datos y la pasamos a la funcion de mostar
        const data =  await response.json();
        validacionTrue();
        mostrarAccidentes(data.incidences);
    }else{
        validacionFalse();
    } 
}

async function getPorMes(){
    let mes = document.getElementById("Mes1").value;
    
    //obtengo el mes y el año actual 
    const d1 = new Date();
    let year = d1.getFullYear();

    const d2 = new Date();
    let month = d2.getMonth();

    let url;

    //compruebo si el mes introducido es menor o igual al mes actual, si lo es busco en ese mes en este año, si no lo es busco ese mes en el año anterior
    if (mes <= month) {
        url = new URL(`https://api.euskadi.eus/traffic/v1.0/incidences/byMonth/${year}/${mes}`)
    } else {
        url = new URL(`https://api.euskadi.eus/traffic/v1.0/incidences/byMonth/${year - 1}/${mes}`)
    }

    //si la llamada es exito seguimos adelante, si no avisamos que no funciono
    const response = await fetch(url.toString());
    if(response.ok) {
        const data =  await response.json();
        validacionTrue();
        mostrarAccidentes(data.incidences);
    }else{
        validacionFalse();
    } 
}

async function getPorFecha(){
    let anio = document.getElementById("Anio").value;    
    let mes = document.getElementById("Mes2").value;    
    let dia = document.getElementById("Dia").value;

    //obtengo la fecha actual
    const d1 = new Date();
    let day = d1.getDate();

    const d2 = new Date();
    let month = d2.getMonth();

    const d3 = new Date();
    let year = d3.getFullYear();

    let valido = true;

    if (dia > day) {
        valido = false;
    }

    if (mes > month) {
        valido = false;
    }

    if (anio > year) {
        valido = false;
    }

    if (valido == false) {
        validacionFalse();
        return;
    }

    //llamamos a la api con la url 
    const url = new URL(`https://api.euskadi.eus/traffic/v1.0/incidences/byDate/${anio}/${mes}/${dia}`);

    //si la llamada es exito seguimos adelante, si no avisamos que no funciono
    const response = await fetch(url.toString());
    if(response.ok) {
        const data =  await response.json();
        validacionTrue();     
        mostrarAccidentes(data.incidences);        
    }else{
        validacionFalse();
    } 

}

function mostrarAccidentes(accidents){
    //seleciono y limpio la seccion donde se van a mostrar los accidentes
    const panel = document.getElementById("resultados");
    panel.innerHTML = "";

    //rocorro todos los datos
    for (let index = 0; index < accidents.length; index++) {
        const element = accidents[index];
        
        // obtengo la fecha y hora
        let fechaYhora = element.startDate.split("T");
        
        // determino la clase CSS según el nivel de incidencia
        let cardClass = "card";
        if (element.incidenceLevel == "Blanco") {
            cardClass = "card border-secondary-subtle sombraBlanca";
        }
        if (element.incidenceLevel == "Amarillo") {
            cardClass = "card border-warning sombraAmarilla";
        }
        if (element.incidenceLevel == "Rojo") {
            cardClass = "card border-danger sombraRoja";
        }
        
        // determino si debo ocultar la tarjeta
        let displayClass = element.latitude < 1 ? "d-none" : "";
        
        // creo el template HTML
        const cardHTML = `
            <div class="${cardClass} ${displayClass}">
                <div id="map${index}" class="mapa">
                    <a href="https://www.maptiler.com"></a>
                </div>
                <div class="card-body">
                    <h6 class="card-title">Numero del accidente: ${element.incidenceId}</h6>
                    <p class="card-text">Nivel: ${element.incidenceLevel}</p>
                    <p class="card-text">Fecha: ${fechaYhora[0]}</p>
                    <p class="card-text">Hora: ${fechaYhora[1]}</p>
                    <p class="card-text">Calle o Carretera: ${element.road}</p>
                    <p class="card-text">Causa: ${element.cause}</p>
                    <p class="card-text">Ubicación: ${element.cityTown}</p>
                    <p class="card-text">Dirección: ${element.direction}</p>
                    <p class="card-text">Tipo: ${element.incidenceType}</p>
                    <p class="card-text">Latitud: ${element.latitude}</p>
                    <p class="card-text">Longitud: ${element.longitude}</p>
                    <p class="card-text">Provincia: ${element.province}</p>
                </div>
            </div>
        `;
        
        // agrego el HTML al panel
        panel.insertAdjacentHTML("beforeend", cardHTML);
        
        // configuro el mapa
        configurarMapa(`map${index}`, element.latitude, element.longitude);
    }
}

function configurarMapa(id, x, y) {
    const key = 'Ep7KDWsuSq3wRdc1DLuf';
    const map = L.map(id).setView([x, y], 12);
    L.tileLayer(`https://api.maptiler.com/maps/streets-v2/{z}/{x}/{y}.png?key=${key}`,{
    tileSize: 512,
    zoomOffset: -1,
    minZoom: 1,
    attribution: "\u003ca href=\"https://www.maptiler.com/copyright/\" target=\"_blank\"\u003e\u0026copy; MapTiler\u003c/a\u003e \u003ca href=\"https://www.openstreetmap.org/copyright\" target=\"_blank\"\u003e\u0026copy; OpenStreetMap contributors\u003c/a\u003e",
    crossOrigin: true
    }).addTo(map);  
    
    L.marker([x, y]).addTo(map);
}

function validacionTrue() {
    Toastify({
        text: "Datos cargados correctamente.",
        gravity: "bottom",
        position: "right",
        backgroundColor: "linear-gradient(to right, rgb(0, 176, 155), rgb(150, 201, 61))",
        ariaLive: "Los datos han sido cargados correctamente",   
        duration: 2000

    }).showToast();
}

function validacionFalse() {
    Toastify({
        text: "Ha habido un error al llamar a la api.",
        gravity: "bottom",
        position: "right",
        backgroundColor: "linear-gradient(to right, rgb(255, 95, 109), rgb(255, 195, 113))",
        ariaLive: "Ha habido un error al cargar los datos",        
        duration: 2000

    }).showToast();
}