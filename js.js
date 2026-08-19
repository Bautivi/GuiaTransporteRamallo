let links = [ "https://drive.google.com/drive/folders/1UgaN_U2laH1iYxgYNOmhnH8cr11jp11F", // 500
              "https://drive.google.com/drive/folders/10JiCHCnHDJsw1K2UldvUO8asNeZjdr1x", // 342
              "https://drive.google.com/drive/folders/1DFgXFWE1xtqcvtJUL6h3EPgIuPFptZBE", //228
              "https://drive.google.com/drive/folders/1Zh7Mx1TKqoNkpH4hTWhrb4UU5rCmAzIR", // Trenes
              "https://drive.google.com/drive/folders/1zbotwtE8GC7Vp0C4auTLA4OAeAvEzVAk" // Chevallier
            ]

let lines = [ "Línea 500", // 500
              "Línea 342", // 342
              "Línea 228", // 228
              "Trenes", // Trenes
              "Chevallier" // Chevallier
            ]

const dropbox = document.getElementById("dropbox");
const lineLink = document.getElementById("lineLink");
const textSelectedLine = document.getElementById("textSelectedLine");
const container = document.getElementById("container");
const containerInfo = document.getElementById("containerInfo");

const buttonBusLines = document.getElementById("buttonBusLines");
const buttonBenefitsAndConditions = document.getElementById("buttonBenefitsAndConditions");
const conbuttonHistory = document.getElementById("buttonHistory");
const buttonCoverage = document.getElementById("buttonCoverage");
const buttonActualState = document.getElementById("buttonActualState");
const buttonClose = document.getElementById("buttonClose");

dropbox.addEventListener("change", () => {
    let value = dropbox.value;
    lineLink.href = links[value];
    textSelectedLine.textContent = lines[value];
});

const buttons = [buttonBusLines, buttonBenefitsAndConditions, conbuttonHistory, buttonCoverage, buttonActualState];

const txtButtonBusLines = ["LÍNEAS DE COLECTIVO", "Línea 500", "Línea urbana que conecta las localidades de Ramallo y Villa Ramallo.",
                           "Línea 500 a Pérez Millán", "Línea interurbana que conecta las localidades de Ramallo, Villa Ramallo, La Violeta y Pérez Millán.", 
                           "Línea 342A", "Línea provincial que conecta las localidades de San Nicolás, Villa Ramallo y Ramallo.",
                           "Línea 342C", "Línea provincial que conecta las localidades de San Nicolás, Villa General Savio, Villa Ramallo, Ramallo y Paraíso."
                          ];

const txtbuttonBenefitsAndConditions = ["BENEFICIOS Y CONDICIONES", 
                                        "Paradas durante días de lluvia y horario nocturno: los días de lluvia y todos los días entre las 22:00 y las 06:00, cualquier esquina puede utilizarse como punto de ascenso o descenso para las líneas de colectivos, con el fin de brindar mayor seguridad y comodidad a los pasajeros.", 
                                        "Personas con discapacidad: las personas que cuenten con el correspondiente certificado o pase habilitante viajan sin cargo, de acuerdo con la normativa vigente.",
                                        "Personal policial: los policías uniformados pueden viajar sin cargo, conforme a la normativa aplicable.",
                                        "Pago del boleto: el boleto debe abonarse a partir de los 3 años de edad."
                                       ];

const txtconbuttonHistory = [ "HISTORIA", 
                              "Guía Transporte Ramallo nació a fines de 2025 con el objetivo de centralizar en un solo lugar toda la información sobre los servicios de transporte público que circulan por el Partido de Ramallo.", "",
                              "El proyecto fue creado para facilitar el acceso a horarios, recorridos, tarifas e información útil de las distintas líneas de colectivos y otros medios de transporte, evitando que los usuarios deban consultar múltiples fuentes.", "",
                              "En 2026, como parte de una actividad educativa realizada en la Escuela de Educación Secundaria Técnica N.º 3 de Ramallo, se desarrolló la página web oficial de Guía Transporte Ramallo y se diseñó el logotipo que actualmente identifica a la plataforma. Estos trabajos permitieron reunir toda la información de manera más organizada, facilitar el acceso a los contenidos desde cualquier dispositivo y consolidar una identidad visual propia para el proyecto.", "",
                              "Los horarios publicados en la plataforma son aproximados y se ofrecen únicamente como referencia para los usuarios. Las empresas programan los servicios desde sus cabeceras, por lo que los horarios de paso por las distintas paradas pueden adelantarse o retrasarse según el recorrido, la cantidad de pasajeros, el tránsito u otras condiciones operativas.", "",
                              "Desde su creación, la plataforma continúa actualizándose e incorporando nuevos contenidos con el propósito de brindar un servicio informativo claro, accesible y de fácil consulta para vecinos, estudiantes, trabajadores y visitantes que utilizan el transporte público en la región.", "",
                              "Guía Transporte Ramallo es una plataforma de carácter informativo e independiente. No pertenece ni representa a ninguna empresa de transporte, por lo que no se responsabiliza por modificaciones de horarios, recorridos o servicios realizadas por las empresas prestatarias."
                            ];

const txtCoverture = ["COBERTURA", 
                      "Guía Transporte Ramallo brinda información actualizada sobre los servicios de transporte público del Partido de Ramallo, incluyendo las localidades de Ramallo, Villa Ramallo, Villa General Savio, Pérez Millán, El Paraíso y La Violeta.", "",
                      "La plataforma mantiene un seguimiento permanente de los servicios que circulan dentro del Partido de Ramallo, por lo que la información publicada sobre estas líneas se actualiza de manera frecuente para ofrecer datos lo más precisos posible.", "",
                      "Además, a través de nuestras redes sociales también se comparte información sobre líneas de transporte de localidades y ciudades cercanas, como San Nicolás de los Arroyos y otros servicios de la región. Sin embargo, estos contenidos tienen carácter complementario y pueden no reflejar las modificaciones más recientes, ya que no cuentan con el mismo nivel de actualización que las líneas del Partido de Ramallo.", "",
                      "En la página web se encuentra disponible únicamente la información correspondiente a las líneas del Partido de Ramallo, mientras que las novedades y publicaciones sobre otros servicios de la zona se difunden exclusivamente a través de nuestras redes sociales."
                     ];

const txtActualState = ["ESTADO ACTUAL",
                        "En la actualidad, Guía Transporte Ramallo continúa ampliando sus contenidos y desarrollando nuevas herramientas con el propósito de consolidarse como la principal plataforma informativa sobre el transporte público del partido de Ramallo. Entre sus proyectos se encuentran la incorporación de mapas interactivos, buscadores de recorridos, sistemas de consulta de horarios, mejoras en la información sobre combinaciones y nuevos recursos digitales destinados a facilitar la experiencia de los usuarios."
                       ];

txts = [txtButtonBusLines, txtbuttonBenefitsAndConditions, txtconbuttonHistory, txtCoverture, txtActualState];

function deleteInfo() {
    while (containerInfo.firstChild) {
        containerInfo.firstChild.remove();
    }

    container.style.opacity = 0;
    container.style.pointerEvents = "none";
    buttonClose.style.opacity = 0;
    buttonClose.style.pointerEvents = "none";
};

function mouseDown(b) {
        container.style.opacity = 0.7;
        container.style.pointerEvents = "all";
        buttonClose.style.opacity = 1;
        buttonClose.style.pointerEvents = "all";


        let infoBackground = document.createElement("div");
        let txt = document.createElement("p");

        buttonClose.textContent = "X";

        infoBackground.classList.add("infoBackground");
        txt.classList.add("txt");

containerInfo.appendChild(infoBackground);
containerInfo.appendChild(txt);

        let y = 5;
        let yy = y + "%";

        let index = buttons.indexOf(b);

        for (const text of txts[index]) {
            let txt = document.createElement("p");
            txt.classList.add("txt");
            yy = y + "%";       
            txt.style.top = yy;

            txt.textContent = text;
            containerInfo.appendChild(txt);
            y += 6;
        }
buttonClose.addEventListener("click", () => {
    console.log("JUANPITO");
    deleteInfo();
});
}

buttons.forEach((b) => {
    b.addEventListener("mousedown", (e) => {
        mouseDown(b);
    })
})

let txtSearchRamallo = document.getElementById("txtSearchRamallo");

console.log(txtSearchRamallo);