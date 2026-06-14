# IATE: Información de Accidentes de Tráfico de Euskadi

- [📝 Documentación](#-Información-de-Accidentes-de-Tráfico-de-Euskadi)
    - [❓ Origen:](#-Origen)
    - [💡 Propósito:](#️-Propósito)
    - [⚙️ Funcionamiento:](#-Funcionamiento)
    - [📊 Datos:](#️-Datos)
    - [🛠️ Construcción](#-Construcción)

### ❓ Origen:

IATE es un proyecto estudiantil elaborado durante el primer año del ciclo formativo profesional de grado superior de **Desarrollo de Aplicaciones Web** DAW para la materia de **Digitalización aplicada a los sectores productivos** por el alumno Luis Padua. 

El objetivo de este proyecto es el aprender a trabajar con datos reales y usarlos para obtener una valor aportado, para ello se ha utilizado la pagina de **Open Data Euskadi**, la cual es es el resultado del compromiso del Gobierno Vasco a exponer los datos públicos que obran en su poder de forma reutilizable, con el fin de que terceros puedan crear servicios derivados de los mismos.

---

### 💡 Propósito:

El propósito de IATE es hacer más fácil e intuitivo el acceso y la visualización de la información de los accidentes de trafico para todas la personas independientemente de su habilidades tecnológicas y/o características personales, ya que si bien es cierto que los datos existen y son de libre acceso la forma de llegar hasta ellos puede ser confusa, compleja o difícil para ciertos sectores de la población, tristemente esta barrera invisible impide que información valiosa llegue a las personas. 

---

### ⚙️ Funcionamiento:

La página de IATE posee una breve sección informativa acerca de la misma y después ofrece varias opciones de búsqueda de accidentes, actualmente posee 3 opciones: 

* Buscar Accidentes más Recientes
* Buscar Accidentes por Mes
* Buscar Accidentes por Fecha

Una vez que el usuario pulsa una opción se hace una llamada a la API de tráfico de Open Data Euskadi para obtener los datos, los cuales después son trabajados y finalmente mostrados al usuario final para su fácil lectura. 

---

- **Buscar Accidentes más Recientes:**

Es las más sencilla de las tres, no requiere parámetros y muestras los accidentes más recientes de la base de datos de accidentes de trafico del gobierno vasco, utiliza la siguiente url: `https://api.euskadi.eus/traffic/v1.0/incidences`. 

- **Buscar Accidentes por Mes:**

Requiere de 2 parámetros el año y el mes y buscara todos los accidente de ese mes en ese año y utiliza la siguiente url: `https://api.euskadi.eus/traffic/v1.0/incidences/byMonth/${año}/${mes}`. En la pagina de IATE solo es necesario introducir el mes y si el mes introducido no ha ocurrido todavia en el año actual se usara el año anterior.

- **Buscar Accidentes por Fecha:**

Requiere de 3 parámetros el año, el mes y el día  y buscara todos los accidente de esa fecha y utiliza la siguiente url: `https://api.euskadi.eus/traffic/v1.0/incidences/byDate/${anio}/${mes}/${dia}`. En la pagina de IATE si alguno de los tres valores es incorrecto salta una alerta que indica que los valores introducidos son inválidos.

---

### 📊 Datos:

A continuación se muestra un ejemplo genérico de los datos contenidos en un accidente, ejemplo sacado de una consulta a la api de tráfico de open data ueskadi:

{

    autonomousRegion: "Euskadi"
    carRegistration: "BI"
    cause: "Desprendimiento"
    cityTown: "Ibarrangelu"
    direction: "IBARRANGELUA"
    incidenceId: "344285"
    incidenceLevel: "Amarillo"
    incidenceType: "Seguridad vial"
    latitude: "43.40338"
    longitude: "-2.65023"
    pkEnd: "49.0"
    pkStart: "49.0"
    province: "BIZKAIA"
    road: "BI-3234"
    sourceId: "1"
    startDate: "2026-02-16T12:02:34"
}

Después de trabajar los datos se procede a mostrar los datos más importantes en cards, una para cada accidente ademas estas poseen un borde y sombreado del mismo color que el nivel de accidente para su fácil identificación, un mapa que muestra la zona geográfica donde ocurrió el accidente y la fecha y la hora en campos separados.

---

### 🛠️ Construcción

Todo el proyecto esta hecho utilizando HTML, CSS y JavaScript, entre los frameworks y librerías utilizadas tenemos Boostrap, Leaflet, MapTiler y Toastify, sin embargo este proyecto no utiliza dependencias externas que requieran instalación, por lo que una vez descargado solo en necesario abrir el Index.html en un navegador para su funcionamiento. 
