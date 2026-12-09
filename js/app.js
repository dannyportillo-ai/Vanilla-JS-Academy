// DOCUMENTACION HTML
const categoriasHTML = {

    estructura: {
        nombre: "Estructura del documento",
        etiquetas: [
            {
                nombre: "<!DOCTYPE html>",
                titulo: "DOCTYPE",
                queEs: "Es una declaración que indica al navegador qué versión de HTML utiliza el documento.",
                paraQueSirve: "Permite que el navegador interprete el documento utilizando el modo estándar de HTML.",
                funcionamiento: "Se escribe al principio del documento, antes de la etiqueta html. No necesita etiqueta de cierre.",
                sintaxis: "<!DOCTYPE html>",
                ejemplo: "<!DOCTYPE html>",
                buenasPracticas: "Colocarla siempre al inicio del documento HTML."
            },
            {
                nombre: "<html>",
                titulo: "HTML",
                queEs: "Es el elemento raíz de un documento HTML.",
                paraQueSirve: "Contiene todos los elementos que forman parte de la página web.",
                funcionamiento: "Dentro de esta etiqueta se encuentran head y body. También puede incluir atributos como lang.",
                sintaxis: '<html lang="es"> ... </html>',
                ejemplo: '<html lang="es">\n    <!-- Contenido -->\n</html>',
                buenasPracticas: "Utilizar el atributo lang para indicar el idioma principal del documento."
            },
            {
                nombre: "<head>",
                titulo: "HEAD",
                queEs: "Es el elemento que contiene información y configuraciones del documento.",
                paraQueSirve: "Permite definir metadatos, el título de la página y los archivos externos que utiliza.",
                funcionamiento: "Se coloca dentro de html y antes de body. Su contenido normalmente no se muestra directamente en la página.",
                sintaxis: "<head> ... </head>",
                ejemplo: "<head>\n    <title>Mi página</title>\n</head>",
                buenasPracticas: "Colocar aquí los metadatos y las referencias a recursos externos."
            },
            {
                nombre: "<meta>",
                titulo: "META",
                queEs: "Es un elemento que proporciona información adicional sobre el documento HTML.",
                paraQueSirve: "Permite configurar aspectos como la codificación de caracteres y la adaptación a diferentes pantallas.",
                funcionamiento: "Utiliza atributos para definir la información. No necesita etiqueta de cierre.",
                sintaxis: '<meta charset="UTF-8">',
                ejemplo: '<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">',
                buenasPracticas: "Utilizar UTF-8 para admitir correctamente diferentes caracteres y configurar viewport para dispositivos móviles."
            },
            {
                nombre: "<title>",
                titulo: "TITLE",
                queEs: "Es el elemento que define el título del documento HTML.",
                paraQueSirve: "Muestra el nombre de la página en la pestaña del navegador.",
                funcionamiento: "Se coloca dentro de head y su contenido es el texto que identifica la página.",
                sintaxis: "<title>Mi página</title>",
                ejemplo: "<title>Vanilla JS Academy</title>",
                buenasPracticas: "Utilizar un título claro y descriptivo para cada página."
            },
            {
                nombre: "<link>",
                titulo: "LINK",
                queEs: "Es un elemento que establece una relación entre el documento actual y un recurso externo.",
                paraQueSirve: "Se utiliza frecuentemente para conectar archivos CSS externos.",
                funcionamiento: "Se coloca normalmente dentro de head y utiliza atributos como rel y href.",
                sintaxis: '<link rel="stylesheet" href="css/styles.css">',
                ejemplo: '<link rel="stylesheet" href="css/styles.css">',
                buenasPracticas: "Comprobar que la ruta del archivo externo sea correcta."
            }
        ]
    },

    semantica: {
        nombre: "Estructura semántica",
        etiquetas: [
            {
                nombre: "<header>",
                titulo: "HEADER",
                queEs: "Es un elemento semántico que representa el encabezado de una página o sección.",
                paraQueSirve: "Agrupa contenido introductorio, como logotipos, títulos y elementos de navegación.",
                funcionamiento: "Puede utilizarse en la página principal o dentro de otros elementos que admitan contenido de flujo.",
                sintaxis: "<header> ... </header>",
                ejemplo: "<header>\n    <h1>Mi página</h1>\n</header>",
                buenasPracticas: "Utilizarlo para contenido introductorio, no simplemente como un contenedor genérico."
            },
            {
                nombre: "<nav>",
                titulo: "NAV",
                queEs: "Es un elemento semántico que representa una sección de navegación.",
                paraQueSirve: "Agrupa enlaces importantes que permiten desplazarse por la página o hacia otras páginas.",
                funcionamiento: "Contiene normalmente enlaces creados con la etiqueta a.",
                sintaxis: "<nav> ... </nav>",
                ejemplo: '<nav>\n    <a href="#inicio">Inicio</a>\n</nav>',
                buenasPracticas: "Reservarlo para bloques importantes de navegación."
            },
            {
                nombre: "<main>",
                titulo: "MAIN",
                queEs: "Representa el contenido principal de una página.",
                paraQueSirve: "Identifica el contenido central y único de la página.",
                funcionamiento: "Agrupa el contenido principal del documento. Normalmente se utiliza un solo main visible.",
                sintaxis: "<main> ... </main>",
                ejemplo: "<main>\n    <h2>Contenido principal</h2>\n</main>",
                buenasPracticas: "No utilizarlo para encabezados, menús o contenido secundario."
            },
            {
                nombre: "<section>",
                titulo: "SECTION",
                queEs: "Es un elemento semántico que representa una sección temática de contenido.",
                paraQueSirve: "Permite organizar una página en diferentes partes relacionadas.",
                funcionamiento: "Agrupa contenido relacionado y normalmente incluye un encabezado que identifica el tema.",
                sintaxis: "<section> ... </section>",
                ejemplo: "<section>\n    <h2>Aprende HTML</h2>\n    <p>Contenido de HTML.</p>\n</section>",
                buenasPracticas: "Utilizarlo cuando el contenido forme una sección temática, no solamente para aplicar estilos."
            },
            {
                nombre: "<article>",
                titulo: "ARTICLE",
                queEs: "Es un elemento semántico que representa contenido independiente.",
                paraQueSirve: "Permite organizar contenido que puede tener sentido por sí mismo.",
                funcionamiento: "Puede contener títulos, párrafos, imágenes y otros elementos relacionados.",
                sintaxis: "<article> ... </article>",
                ejemplo: "<article>\n    <h3>Aprende CSS</h3>\n    <p>Contenido del artículo.</p>\n</article>",
                buenasPracticas: "Utilizarlo para contenido que pueda identificarse como una unidad independiente."
            },
            {
                nombre: "<footer>",
                titulo: "FOOTER",
                queEs: "Es un elemento semántico que representa el pie de página o de una sección.",
                paraQueSirve: "Agrupa información complementaria como derechos de autor, enlaces y datos relacionados.",
                funcionamiento: "Se coloca al final de una página o de una sección.",
                sintaxis: "<footer> ... </footer>",
                ejemplo: "<footer>\n    <p>Mi página © 2026</p>\n</footer>",
                buenasPracticas: "Utilizarlo para información de cierre y contenido complementario."
            }
        ]
    },

    texto: {
        nombre: "Texto y encabezados",
        etiquetas: [
            ...["h1", "h2", "h3", "h4", "h5", "h6"].map((tag, index) => ({
                nombre: `<${tag}>`,
                titulo: tag.toUpperCase(),
                queEs: `Es un encabezado HTML de nivel ${index + 1}.`,
                paraQueSirve: "Permite organizar el contenido mediante una jerarquía de títulos y subtítulos.",
                funcionamiento: "El nivel 1 representa el encabezado de mayor jerarquía y el nivel 6 el de menor jerarquía.",
                sintaxis: `<${tag}>Título</${tag}>`,
                ejemplo: `<${tag}>Mi encabezado</${tag}>`,
                buenasPracticas: "Elegir el nivel según la importancia y jerarquía del contenido, no solamente por su tamaño visual."
            })),
            {
                nombre: "<p>",
                titulo: "P",
                queEs: "Es el elemento que representa un párrafo.",
                paraQueSirve: "Permite organizar textos y explicaciones en bloques de contenido.",
                funcionamiento: "El texto se coloca entre la etiqueta de apertura y la de cierre.",
                sintaxis: "<p>Texto</p>",
                ejemplo: "<p>Aprende desarrollo web.</p>",
                buenasPracticas: "Utilizarlo para párrafos de texto y no para crear espacios entre elementos."
            }
        ]
    },

    enlaces: {
        nombre: "Enlaces y navegación",
        etiquetas: [
            {
                nombre: "<a>",
                titulo: "A",
                queEs: "Es el elemento que crea un enlace o hipervínculo.",
                paraQueSirve: "Permite navegar hacia otras páginas, archivos o secciones del mismo documento.",
                funcionamiento: "Utiliza principalmente el atributo href para indicar el destino.",
                sintaxis: '<a href="URL">Texto del enlace</a>',
                ejemplo: '<a href="#inicio">Volver al inicio</a>',
                buenasPracticas: "Utilizar textos descriptivos que expliquen a dónde conduce el enlace."
            }
        ]
    },

    codigo: {
        nombre: "Código y contenido",
        etiquetas: [
            {
                nombre: "<pre>",
                titulo: "PRE",
                queEs: "Es un elemento que representa texto preformateado.",
                paraQueSirve: "Permite conservar los espacios y saltos de línea del contenido.",
                funcionamiento: "El navegador mantiene la distribución del texto, normalmente utilizando una fuente monoespaciada.",
                sintaxis: "<pre>Contenido</pre>",
                ejemplo: "<pre>\n    Línea 1\n    Línea 2\n</pre>",
                buenasPracticas: "Utilizarlo para bloques de texto donde los espacios y saltos de línea sean importantes."
            },
            {
                nombre: "<code>",
                titulo: "CODE",
                queEs: "Es un elemento que representa un fragmento de código informático.",
                paraQueSirve: "Permite identificar semánticamente código dentro de un documento.",
                funcionamiento: "Puede utilizarse para código corto dentro de un párrafo o junto a pre para bloques de código.",
                sintaxis: "<code>código</code>",
                ejemplo: "<pre><code>console.log('Hola');</code></pre>",
                buenasPracticas: "Combinarlo con pre cuando quieras mostrar bloques de código."
            }
        ]
    },

    listas: {
        nombre: "Listas",
        etiquetas: [
            {
                nombre: "<ul>",
                titulo: "UL",
                queEs: "Es el elemento que representa una lista desordenada.",
                paraQueSirve: "Permite agrupar elementos cuando el orden no es importante.",
                funcionamiento: "Contiene elementos li que representan cada punto de la lista.",
                sintaxis: "<ul><li>Elemento</li></ul>",
                ejemplo: "<ul>\n    <li>HTML</li>\n    <li>CSS</li>\n</ul>",
                buenasPracticas: "Utilizarlo cuando los elementos no necesiten un orden numérico."
            },
            {
                nombre: "<li>",
                titulo: "LI",
                queEs: "Es el elemento que representa un elemento de una lista.",
                paraQueSirve: "Permite agregar cada elemento dentro de una lista.",
                funcionamiento: "Se utiliza dentro de ul o de ol.",
                sintaxis: "<li>Elemento</li>",
                ejemplo: "<ul>\n    <li>HTML</li>\n</ul>",
                buenasPracticas: "Colocarlo dentro de una lista y no utilizarlo de forma independiente."
            }
        ]
    },

    contenedores: {
        nombre: "Contenedores generales",
        etiquetas: [
            {
                nombre: "<div>",
                titulo: "DIV",
                queEs: "Es un contenedor genérico sin significado semántico propio.",
                paraQueSirve: "Permite agrupar elementos para organizarlos o aplicarles estilos.",
                funcionamiento: "Puede contener diferentes elementos HTML y se puede identificar mediante class o id.",
                sintaxis: '<div class="contenedor"> ... </div>',
                ejemplo: '<div class="tarjeta">\n    <h2>HTML</h2>\n    <p>Aprende HTML.</p>\n</div>',
                buenasPracticas: "Preferir elementos semánticos cuando el contenido tenga un significado específico."
            }
        ]
    }

};

// ELEMENTOS DEL HTML
const exploradorHTML = document.querySelector("#html");
const botonesCategorias = exploradorHTML.querySelectorAll("[data-category]");
const listaEtiquetas = document.querySelector("#lista-etiquetas");
const detalleEtiqueta = document.querySelector("#detalle-etiqueta");
const mensajeInicial = document.querySelector("#mensaje-inicial");

// MOSTRAR CATEGORIAS

function mostrarCategoria(categoriaSeleccionada) {

    const categoria = categoriasHTML[categoriaSeleccionada];
    if (!categoria) return;

    listaEtiquetas.innerHTML = "";
    detalleEtiqueta.innerHTML = "";
    mensajeInicial.textContent = "Selecciona una etiqueta para conocer su documentación.";
    botonesCategorias.forEach(boton => {
        boton.classList.remove("active");
    });

    const botonSeleccionado = exploradorHTML.querySelector(
        `[data-category="${categoriaSeleccionada}"]`
    );

    botonSeleccionado.classList.add("active");

    categoria.etiquetas.forEach(etiqueta => {

        const boton = document.createElement("button");

        boton.type = "button";

        boton.textContent = etiqueta.nombre;

        boton.addEventListener("click", () => {
            mostrarExplicacion(etiqueta, boton);
        });

        listaEtiquetas.appendChild(boton);

    });

}

// EXPLICACION

function escaparHTML(texto) {
    return texto
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;");
}

function mostrarExplicacion(etiqueta, botonSeleccionado) {

    const botonesEtiquetas = listaEtiquetas.querySelectorAll("button");

    botonesEtiquetas.forEach(boton => {
        boton.classList.remove("active");
    });

    botonSeleccionado.classList.add("active");

    mensajeInicial.textContent = "";

    detalleEtiqueta.innerHTML = `
        <h2>${escaparHTML(etiqueta.nombre)}</h2>

        <h4>¿Qué es?</h4>
        <p>${etiqueta.queEs}</p>

        <h4>¿Para qué sirve?</h4>
        <p>${etiqueta.paraQueSirve}</p>

        <h4>¿Cómo funciona?</h4>
        <p>${etiqueta.funcionamiento}</p>

        <h4>Sintaxis</h4>
        <pre><code>${escaparHTML(etiqueta.sintaxis)}</code></pre>

        <h4>Ejemplo práctico</h4>
        <pre><code>${escaparHTML(etiqueta.ejemplo)}</code></pre>

        <h4>Buenas prácticas</h4>
        <p>${etiqueta.buenasPracticas}</p>
    `;

}

// EVENTOS DE CATEGORIAS

botonesCategorias.forEach(boton => {

    boton.addEventListener("click", () => {

        const categoria = boton.dataset.category;

        mostrarCategoria(categoria);

    });

});

// CATEGORIA INICIAL

mostrarCategoria("estructura");

// =============================================
// DOCUMENTACIÓN CSS
// =============================================

const categoriasCSS = {

    // =================================
    // 1. FUNDAMENTOS
    // =================================

    fundamentos: [

        {
            nombre: "¿Qué es CSS?",
            titulo: "Hojas de estilo en cascada",
            queEs: "CSS es un lenguaje que permite controlar la apariencia visual de una página web.",
            paraQueSirve: "Sirve para modificar colores, tamaños, espacios, posiciones y distribución de los elementos HTML.",
            funcionamiento: "HTML crea la estructura de la página y CSS aplica estilos a esa estructura. El navegador lee las reglas CSS y las aplica a los elementos seleccionados.",
            sintaxis: "h1 {\n    color: green;\n    font-size: 30px;\n}",
            valores: "Las reglas CSS contienen selectores, propiedades y valores. En el ejemplo, h1 es el selector, color es una propiedad y green es su valor.",
            comparacion: "Imagina que HTML es una casa: construye las paredes, puertas y ventanas. CSS es la pintura, los acabados y la decoración.",
            ejemplo: "HTML:\n<h1>Mi página web</h1>\n\nCSS:\nh1 {\n    color: green;\n    font-size: 30px;\n}",
            erroresComunes: "Pensar que CSS reemplaza a HTML. CSS necesita elementos HTML para aplicarles estilos.",
            buenasPracticas: "Organiza los estilos por secciones y utiliza nombres de clases descriptivos."
        },

        {
            nombre: "Sintaxis CSS",
            titulo: "Cómo se escribe CSS",
            queEs: "Es el conjunto de reglas que debemos seguir para escribir correctamente código CSS.",
            paraQueSirve: "Permite indicarle al navegador qué elementos queremos modificar y cómo queremos que se vean.",
            funcionamiento: "Una regla CSS tiene un selector y un bloque de declaraciones. Cada declaración contiene una propiedad y un valor.",
            sintaxis: "selector {\n    propiedad: valor;\n}",
            valores: "Selector: identifica el elemento. Propiedad: indica qué queremos modificar. Valor: indica cómo queremos modificarlo.",
            comparacion: "Es como dar una instrucción: primero identificas a quién va dirigida y después explicas qué debe cambiar.",
            ejemplo: "h1 {\n    color: blue;\n    font-size: 24px;\n}",
            erroresComunes: "Olvidar las llaves, los dos puntos o escribir incorrectamente el nombre de una propiedad.",
            buenasPracticas: "Escribe cada declaración en una línea diferente y utiliza sangría."
        },

        {
            nombre: "Selectores",
            titulo: "Cómo seleccionar elementos",
            queEs: "Los selectores son patrones que permiten identificar los elementos HTML a los que queremos aplicar estilos.",
            paraQueSirve: "Sirven para elegir qué elementos queremos modificar.",
            funcionamiento: "El navegador busca los elementos que coinciden con el selector y aplica las reglas correspondientes.",
            sintaxis: "selector {\n    propiedad: valor;\n}",
            valores: "Podemos seleccionar elementos mediante etiquetas, clases, ID, atributos y relaciones entre elementos.",
            comparacion: "Imagina un salón con muchas personas. Puedes seleccionar a todos, a un grupo o a una sola persona.",
            ejemplo: "p {\n    color: gray;\n}\n\n.destacado {\n    color: green;\n}\n\n#titulo {\n    color: blue;\n}",
            erroresComunes: "Utilizar un selector que no coincide con el elemento HTML que queremos modificar.",
            buenasPracticas: "Elige selectores claros y evita utilizar selectores demasiado complicados cuando una clase es suficiente."
        },

        {
            nombre: "Selector de etiqueta",
            titulo: "Seleccionar por nombre de etiqueta",
            queEs: "Es un selector que utiliza el nombre de una etiqueta HTML para seleccionar todos los elementos de ese tipo.",
            paraQueSirve: "Sirve para aplicar el mismo estilo a todos los elementos de una etiqueta.",
            funcionamiento: "Si escribimos p, el navegador selecciona todos los párrafos de la página.",
            sintaxis: "p {\n    color: gray;\n}",
            valores: "Puedes utilizar etiquetas como p, h1, h2, button, section y article.",
            comparacion: "Es como dar una instrucción a todos los integrantes de un mismo grupo.",
            ejemplo: "p {\n    color: gray;\n}\n\nh1 {\n    font-size: 32px;\n}",
            erroresComunes: "Utilizarlo cuando solamente querías modificar un párrafo específico.",
            buenasPracticas: "Úsalo para estilos generales que deban compartir todos los elementos de una etiqueta."
        },

        {
            nombre: "Selector de clase (.)",
            titulo: "Seleccionar mediante clases",
            queEs: "Es un selector que identifica elementos HTML que comparten el mismo atributo class.",
            paraQueSirve: "Permite reutilizar los mismos estilos en diferentes elementos.",
            funcionamiento: "En HTML asignamos una clase con class y en CSS escribimos un punto seguido del nombre de la clase.",
            sintaxis: ".nombre-clase {\n    propiedad: valor;\n}",
            valores: "El nombre de la clase lo elige el desarrollador. Puede utilizarse en varios elementos.",
            comparacion: "Una clase es como una etiqueta que colocamos en varias cajas para identificarlas como parte del mismo grupo.",
            ejemplo: "HTML:\n<p class=\"destacado\">Hola</p>\n\nCSS:\n.destacado {\n    color: green;\n}",
            erroresComunes: "Olvidar el punto en CSS o escribir un nombre diferente al del HTML.",
            buenasPracticas: "Utiliza nombres descriptivos y reutiliza las clases cuando varios elementos compartan estilos."
        },

        {
            nombre: "Selector de ID (#)",
            titulo: "Seleccionar mediante identificadores",
            queEs: "Es un selector que identifica un elemento mediante su atributo id.",
            paraQueSirve: "Permite seleccionar un elemento específico de la página.",
            funcionamiento: "En HTML escribimos id=\"titulo\" y en CSS utilizamos #titulo.",
            sintaxis: "#nombre-id {\n    propiedad: valor;\n}",
            valores: "El ID debe ser único dentro del documento HTML.",
            comparacion: "Una clase identifica a un grupo; un ID funciona como un número de identificación individual.",
            ejemplo: "HTML:\n<h1 id=\"titulo\">Mi página</h1>\n\nCSS:\n#titulo {\n    color: green;\n}",
            erroresComunes: "Repetir el mismo ID en varios elementos o confundir # con el punto de las clases.",
            buenasPracticas: "Utiliza clases para estilos reutilizables y reserva los ID para identificaciones únicas."
        },

        {
            nombre: "Selector universal (*)",
            titulo: "Seleccionar todos los elementos",
            queEs: "Es un selector que representa todos los elementos HTML.",
            paraQueSirve: "Permite aplicar estilos generales a todos los elementos de la página.",
            funcionamiento: "El navegador aplica las declaraciones a todos los elementos que coinciden con el selector universal.",
            sintaxis: "* {\n    propiedad: valor;\n}",
            valores: "Puede utilizar propiedades CSS compatibles con los elementos seleccionados.",
            comparacion: "Es como dar una instrucción general a todas las cajas de una habitación.",
            ejemplo: "* {\n    margin: 0;\n    padding: 0;\n    box-sizing: border-box;\n}",
            erroresComunes: "Aplicar demasiados estilos globales sin considerar cómo afectan a los diferentes elementos.",
            buenasPracticas: "Es habitual utilizarlo para establecer una configuración inicial."
        },

        {
            nombre: "Comentarios CSS",
            titulo: "Notas dentro del código",
            queEs: "Son textos que escribimos en CSS para explicar u organizar nuestro código.",
            paraQueSirve: "Ayudan a separar secciones y recordar qué hace determinada parte del código.",
            funcionamiento: "El navegador ignora el contenido que se encuentra entre /* y */.",
            sintaxis: "/* Este es un comentario CSS */",
            valores: "Puedes escribir cualquier nota explicativa dentro del comentario.",
            comparacion: "Son como notas adhesivas que colocas en un cuaderno para recordar algo importante.",
            ejemplo: "/* CONFIGURACIÓN GENERAL */\n\nbody {\n    background-color: #0b1120;\n}",
            erroresComunes: "Olvidar cerrar el comentario con */.",
            buenasPracticas: "Utiliza comentarios para separar secciones y explicar decisiones importantes."
        }

    ],

    // =================================
    // 2. COLORES Y FONDOS
    // =================================

    colores: [

        {
            nombre: "color",
            titulo: "Color del texto",
            queEs: "Es una propiedad CSS que define el color del contenido textual de un elemento.",
            paraQueSirve: "Permite cambiar el color de letras, números y otros contenidos de texto.",
            funcionamiento: "El color se aplica al texto del elemento y normalmente también se hereda por sus elementos descendientes cuando no tienen otro color definido.",
            sintaxis: "selector {\n    color: valor;\n}",
            valores: "Puedes utilizar nombres como red, blue y green; códigos HEX como #00e676; RGB, RGBA, HSL y HSLA.",
            comparacion: "Imagina una hoja con un fondo blanco. color cambia la tinta con la que escribes, no el color de la hoja.",
            ejemplo: "p {\n    color: #00e676;\n}",
            erroresComunes: "Utilizar color pensando que cambiará el fondo del elemento.",
            buenasPracticas: "Comprueba que el texto tenga suficiente contraste con su fondo para facilitar la lectura."
        },

        {
            nombre: "background-color",
            titulo: "Color de fondo",
            queEs: "Es una propiedad que establece el color de fondo de un elemento.",
            paraQueSirve: "Permite diferenciar secciones, tarjetas, botones y otros elementos mediante sus fondos.",
            funcionamiento: "El color se pinta detrás del contenido y del espacio interno del elemento, dentro de su área de fondo.",
            sintaxis: "selector {\n    background-color: valor;\n}",
            valores: "Admite nombres de colores, HEX, RGB, RGBA, HSL y HSLA.",
            comparacion: "Si color cambia la tinta de las letras, background-color cambia el color de la hoja o de la caja donde están.",
            ejemplo: ".tarjeta {\n    background-color: #111c30;\n    color: white;\n}",
            erroresComunes: "Confundir el fondo con el color del texto.",
            buenasPracticas: "Utiliza fondos que permitan leer fácilmente el contenido."
        },

        {
            nombre: "background-image",
            titulo: "Imagen de fondo",
            queEs: "Es una propiedad que permite colocar una imagen como fondo de un elemento.",
            paraQueSirve: "Sirve para utilizar fotografías, texturas, patrones o degradados como fondo.",
            funcionamiento: "El navegador carga la imagen indicada mediante url() y la dibuja en el fondo del elemento.",
            sintaxis: "selector {\n    background-image: url(\"imagen.jpg\");\n}",
            valores: "Puede utilizar una dirección de imagen, none o funciones de degradado como linear-gradient().",
            comparacion: "background-color pinta la caja con un color; background-image coloca una imagen o un degradado detrás del contenido.",
            ejemplo: ".inicio {\n    background-image: url(\"fondo.jpg\");\n    background-size: cover;\n    background-position: center;\n}",
            erroresComunes: "Escribir incorrectamente la ruta de la imagen o no comprobar si el archivo existe.",
            buenasPracticas: "Utiliza imágenes optimizadas y comprueba que el texto siga siendo legible sobre el fondo."
        },

        {
            nombre: "background-size",
            titulo: "Tamaño de la imagen de fondo",
            queEs: "Controla cómo se ajusta el tamaño de una imagen de fondo.",
            paraQueSirve: "Permite adaptar una imagen al espacio disponible.",
            funcionamiento: "El navegador modifica el tamaño de la imagen según los valores indicados.",
            sintaxis: "background-size: cover;",
            valores: "cover: cubre todo el espacio, aunque recorte parte de la imagen. contain: muestra toda la imagen, aunque pueda dejar espacios. También admite medidas como 100% 100%.",
            comparacion: "cover es como ampliar una fotografía hasta llenar un marco; contain es como ajustar la fotografía para que se vea completa dentro del marco.",
            ejemplo: ".portada {\n    background-image: url(\"fondo.jpg\");\n    background-size: cover;\n}",
            erroresComunes: "Pensar que cover siempre muestra la imagen completa.",
            buenasPracticas: "Utiliza cover cuando quieras cubrir todo el espacio y contain cuando necesites mostrar la imagen completa."
        }

    ],

    // =================================
    // 3. MODELO DE CAJA
    // =================================

    modelocaja: [

        {
            nombre: "Modelo de caja",
            titulo: "Box Model",
            queEs: "Es el modelo que utiliza CSS para representar cada elemento como una caja rectangular.",
            paraQueSirve: "Permite comprender cómo se calcula el tamaño de los elementos y cómo se distribuyen los espacios.",
            funcionamiento: "Cada caja está formada por contenido, padding, border y margin. Estas partes determinan el espacio que ocupa el elemento.",
            sintaxis: "elemento {\n    width: 200px;\n    padding: 20px;\n    border: 2px solid black;\n    margin: 10px;\n}",
            valores: "Content: contenido. Padding: espacio interno. Border: borde. Margin: espacio externo.",
            comparacion: "Imagina un paquete: el contenido es lo que hay dentro, el padding es el material que lo protege, el border es la caja y el margin es el espacio que lo separa de otros paquetes.",
            ejemplo: ".caja {\n    width: 200px;\n    padding: 20px;\n    border: 2px solid green;\n    margin: 15px;\n}",
            erroresComunes: "Confundir el espacio interno con el externo o no tener en cuenta el borde al calcular dimensiones.",
            buenasPracticas: "Comprende las cuatro partes del modelo de caja y utiliza box-sizing: border-box para facilitar el control de tamaños."
        },

        {
            nombre: "width",
            titulo: "Ancho de un elemento",
            queEs: "Es una propiedad que establece el ancho de un elemento.",
            paraQueSirve: "Permite controlar cuánto espacio horizontal ocupa una caja.",
            funcionamiento: "Define el ancho de la caja según el modelo de caja utilizado.",
            sintaxis: "width: 300px;",
            valores: "Puede utilizar px, %, vw, rem y otras unidades CSS. También admite auto y valores como min-content y max-content.",
            comparacion: "width controla cuánto mide una caja de izquierda a derecha; height controla cuánto mide de arriba hacia abajo.",
            ejemplo: ".caja {\n    width: 300px;\n}",
            erroresComunes: "Fijar un ancho demasiado grande que provoque desbordamiento en pantallas pequeñas.",
            buenasPracticas: "Combina width con max-width para evitar que un elemento crezca demasiado."
        },

        {
            nombre: "height",
            titulo: "Alto de un elemento",
            queEs: "Es una propiedad que establece la altura de un elemento.",
            paraQueSirve: "Permite controlar cuánto espacio vertical ocupa una caja.",
            funcionamiento: "Define la altura del área de contenido, de acuerdo con el modelo de caja.",
            sintaxis: "height: 200px;",
            valores: "Puede utilizar px, %, vh, rem y auto, entre otros valores.",
            comparacion: "width controla la dimensión horizontal; height controla la dimensión vertical.",
            ejemplo: ".caja {\n    height: 200px;\n}",
            erroresComunes: "Establecer una altura fija cuando el contenido puede necesitar más espacio.",
            buenasPracticas: "Utiliza min-height cuando quieras asegurar una altura mínima sin impedir que la caja crezca."
        },

        {
            nombre: "margin",
            titulo: "Espacio exterior",
            queEs: "Es una propiedad que controla el espacio exterior alrededor del borde de un elemento.",
            paraQueSirve: "Permite separar una caja de otros elementos.",
            funcionamiento: "El margen crea espacio fuera del borde del elemento.",
            sintaxis: "margin: 20px;",
            valores: "Puede recibir uno, dos, tres o cuatro valores. También admite auto y valores negativos en contextos apropiados.",
            comparacion: "Imagina una caja: padding es el espacio entre su contenido y sus paredes; margin es el espacio que la separa de otras cajas.",
            ejemplo: ".tarjeta {\n    margin: 20px;\n}",
            erroresComunes: "Utilizar margin cuando realmente necesitas espacio entre el contenido y el borde.",
            buenasPracticas: "Utiliza margin para separar elementos y padding para crear espacio dentro de ellos."
        },

        {
            nombre: "padding",
            titulo: "Espacio interior",
            queEs: "Es una propiedad que controla el espacio entre el contenido de un elemento y su borde.",
            paraQueSirve: "Permite evitar que el texto u otros contenidos queden pegados a los bordes.",
            funcionamiento: "El padding aumenta el espacio interno de la caja. Con el modelo content-box también aumenta el tamaño total.",
            sintaxis: "padding: 20px;",
            valores: "Puede recibir uno, dos, tres o cuatro valores. También puedes utilizar padding-top, padding-right, padding-bottom y padding-left.",
            comparacion: "margin separa una caja de las demás; padding separa el contenido de las paredes de su propia caja.",
            ejemplo: ".tarjeta {\n    padding: 25px;\n}",
            erroresComunes: "Confundir padding con margin o no considerar su efecto sobre el tamaño total.",
            buenasPracticas: "Utiliza padding para dar espacio interno a tarjetas, botones y secciones."
        },

        {
            nombre: "border",
            titulo: "Borde de un elemento",
            queEs: "Es una propiedad que permite definir el borde que rodea un elemento.",
            paraQueSirve: "Sirve para delimitar visualmente cajas, tarjetas, botones y secciones.",
            funcionamiento: "El borde se dibuja alrededor del padding y del contenido.",
            sintaxis: "border: 2px solid green;",
            valores: "Se pueden definir grosor, estilo y color. Algunos estilos son solid, dashed, dotted y double.",
            comparacion: "Si una caja fuera un cuadro, el border sería el marco que rodea su contenido.",
            ejemplo: ".tarjeta {\n    border: 1px solid #263750;\n}",
            erroresComunes: "Olvidar el estilo del borde, ya que sin un estilo visible el borde puede no aparecer.",
            buenasPracticas: "Utiliza bordes con grosor y color adecuados para mantener una interfaz clara."
        },

        {
            nombre: "box-sizing",
            titulo: "Cómo se calcula el tamaño de una caja",
            queEs: "Es una propiedad que determina cómo se calcula el ancho y alto de un elemento.",
            paraQueSirve: "Permite controlar si el padding y el borde se incluyen dentro de las dimensiones establecidas.",
            funcionamiento: "content-box calcula el tamaño del contenido y suma padding y borde. border-box incluye contenido, padding y borde dentro del ancho y alto definidos.",
            sintaxis: "box-sizing: border-box;",
            valores: "content-box: comportamiento tradicional. border-box: incluye padding y borde en las dimensiones declaradas.",
            comparacion: "Con content-box, si pides una caja de 200px y agregas padding, la caja termina midiendo más. Con border-box, los 200px ya incluyen el padding y el borde.",
            ejemplo: "* {\n    box-sizing: border-box;\n}",
            erroresComunes: "Calcular el tamaño de una caja sin tener en cuenta el modelo utilizado.",
            buenasPracticas: "Es habitual aplicar box-sizing: border-box a todos los elementos mediante el selector universal."
        }

    ],

    // =================================
    // 4. TIPOGRAFÍA
    // =================================

    tipografia: [

        {
            nombre: "font-family",
            titulo: "Familia tipográfica",
            queEs: "Define la familia de fuentes que se utilizará para mostrar el texto.",
            paraQueSirve: "Permite elegir el estilo de letra de una página.",
            funcionamiento: "El navegador intenta utilizar la primera fuente disponible de la lista y continúa con las siguientes si no encuentra alguna.",
            sintaxis: "font-family: Arial, sans-serif;",
            valores: "Puede utilizar nombres de fuentes como Arial, Georgia, Verdana y familias genéricas como serif, sans-serif y monospace.",
            comparacion: "Es como elegir el tipo de escritura que tendrá un documento: una letra sencilla, una con remates o una de estilo monoespaciado.",
            ejemplo: "body {\n    font-family: Arial, sans-serif;\n}",
            erroresComunes: "No incluir una fuente alternativa o escribir incorrectamente el nombre de una fuente.",
            buenasPracticas: "Incluye una familia genérica al final para ofrecer una alternativa."
        },

        {
            nombre: "font-size",
            titulo: "Tamaño del texto",
            queEs: "Define el tamaño de los caracteres de un texto.",
            paraQueSirve: "Permite establecer jerarquías visuales entre títulos, subtítulos y párrafos.",
            funcionamiento: "El navegador utiliza el valor indicado para calcular el tamaño de los caracteres.",
            sintaxis: "font-size: 20px;",
            valores: "Puede utilizar px, rem, em, %, entre otras unidades.",
            comparacion: "Es como elegir el tamaño de las letras en un documento: un título puede ser más grande que un párrafo.",
            ejemplo: "h1 {\n    font-size: 32px;\n}\n\np {\n    font-size: 16px;\n}",
            erroresComunes: "Utilizar tamaños demasiado pequeños o no mantener una jerarquía coherente.",
            buenasPracticas: "Utiliza una escala de tamaños consistente y considera unidades relativas como rem."
        },

        {
            nombre: "font-weight",
            titulo: "Grosor de la letra",
            queEs: "Controla el grosor o peso visual de los caracteres.",
            paraQueSirve: "Permite destacar títulos, palabras importantes y otros textos.",
            funcionamiento: "El navegador selecciona el grosor de fuente disponible más cercano al valor solicitado.",
            sintaxis: "font-weight: bold;",
            valores: "Puede utilizar normal, bold y valores numéricos como 100, 400, 500, 600, 700 y 900, según la fuente.",
            comparacion: "font-size cambia el tamaño de las letras; font-weight cambia qué tan gruesas se ven.",
            ejemplo: "h2 {\n    font-weight: 700;\n}",
            erroresComunes: "Pensar que font-weight aumenta el tamaño del texto.",
            buenasPracticas: "Utiliza distintos grosores para crear jerarquía sin abusar de la negrita."
        },

        {
            nombre: "text-align",
            titulo: "Alineación del texto",
            queEs: "Controla la alineación horizontal del contenido en línea dentro de un elemento.",
            paraQueSirve: "Permite alinear párrafos, títulos y otros textos.",
            funcionamiento: "El navegador distribuye el contenido textual según la alineación elegida.",
            sintaxis: "text-align: center;",
            valores: "left: izquierda. right: derecha. center: centro. justify: justificado. start y end: según la dirección del texto.",
            comparacion: "Es como decidir si un texto queda pegado al margen izquierdo, al derecho o centrado en una hoja.",
            ejemplo: ".titulo {\n    text-align: center;\n}",
            erroresComunes: "Confundir text-align con una propiedad que centra cualquier caja.",
            buenasPracticas: "Utiliza text-align para alinear texto. Para distribuir cajas, estudia Flexbox o Grid."
        },

        {
            nombre: "line-height",
            titulo: "Altura de línea",
            queEs: "Define la altura de cada línea de texto.",
            paraQueSirve: "Permite controlar el espacio vertical entre líneas y mejorar la lectura.",
            funcionamiento: "El navegador utiliza el valor indicado para calcular la altura de línea del texto.",
            sintaxis: "line-height: 1.6;",
            valores: "Puede utilizar números sin unidad, px, em y otras unidades válidas.",
            comparacion: "font-size controla el tamaño de las letras; line-height controla el espacio vertical que ocupa cada línea.",
            ejemplo: "p {\n    font-size: 16px;\n    line-height: 1.6;\n}",
            erroresComunes: "Utilizar una altura de línea demasiado pequeña y hacer que el texto se vea amontonado.",
            buenasPracticas: "Utiliza una altura de línea cómoda, especialmente en párrafos largos."
        }

    ],

    // =================================
    // 5. FLEXBOX
    // =================================

    flexbox: [

        {
            nombre: "display: flex",
            titulo: "Activar Flexbox",
            queEs: "Es un valor de la propiedad display que convierte un elemento en un contenedor flexible.",
            paraQueSirve: "Permite organizar y distribuir los elementos hijos en una dirección principal.",
            funcionamiento: "Los hijos directos se convierten en elementos flexibles y pueden distribuirse en fila o columna.",
            sintaxis: "contenedor {\n    display: flex;\n}",
            valores: "flex activa Flexbox. inline-flex crea un contenedor flexible que se comporta como elemento en línea.",
            comparacion: "Imagina una fila de cajas que puedes ordenar, separar y alinear sin tener que posicionar cada una manualmente.",
            ejemplo: ".contenedor {\n    display: flex;\n    gap: 20px;\n}",
            erroresComunes: "Olvidar aplicar display: flex al contenedor y esperar que sus hijos se organicen automáticamente.",
            buenasPracticas: "Utiliza Flexbox cuando necesites organizar elementos principalmente en una dimensión: fila o columna."
        },

        {
            nombre: "flex-direction",
            titulo: "Dirección de los elementos",
            queEs: "Define la dirección del eje principal de un contenedor Flexbox.",
            paraQueSirve: "Permite decidir si los elementos se organizan horizontal o verticalmente.",
            funcionamiento: "row organiza los elementos en una fila. column los organiza en una columna.",
            sintaxis: "flex-direction: row;",
            valores: "row: fila. row-reverse: fila invertida. column: columna. column-reverse: columna invertida.",
            comparacion: "Es como decidir si colocas tus cajas una al lado de otra o una encima de otra.",
            ejemplo: ".contenedor {\n    display: flex;\n    flex-direction: column;\n}",
            erroresComunes: "Pensar que row siempre significa izquierda a derecha; depende también de la dirección del texto.",
            buenasPracticas: "Elige la dirección según cómo quieras organizar visualmente los elementos."
        },

        {
            nombre: "justify-content",
            titulo: "Distribución en el eje principal",
            queEs: "Controla cómo se distribuyen los elementos a lo largo del eje principal de Flexbox.",
            paraQueSirve: "Permite alinear o repartir el espacio disponible entre los elementos.",
            funcionamiento: "Su resultado depende de flex-direction. En row actúa horizontalmente y en column verticalmente.",
            sintaxis: "justify-content: center;",
            valores: "flex-start, flex-end, center, space-between, space-around, space-evenly.",
            comparacion: "Imagina varias cajas sobre una mesa: esta propiedad decide cómo repartirlas a lo largo de la dirección principal.",
            ejemplo: ".contenedor {\n    display: flex;\n    justify-content: space-between;\n}",
            erroresComunes: "Pensar que siempre centra horizontalmente. Si la dirección es column, el eje principal es vertical.",
            buenasPracticas: "Identifica primero cuál es el eje principal antes de elegir el valor."
        },

        {
            nombre: "align-items",
            titulo: "Alineación en el eje transversal",
            queEs: "Controla la alineación de los elementos en el eje transversal de Flexbox.",
            paraQueSirve: "Permite alinear los elementos respecto al eje que cruza el eje principal.",
            funcionamiento: "En un contenedor con flex-direction: row, normalmente alinea los elementos verticalmente.",
            sintaxis: "align-items: center;",
            valores: "stretch, flex-start, flex-end, center, baseline.",
            comparacion: "Si justify-content organiza las cajas a lo largo de una fila, align-items decide cómo se alinean respecto a la altura de esa fila.",
            ejemplo: ".contenedor {\n    display: flex;\n    align-items: center;\n}",
            erroresComunes: "Confundir el eje transversal con el eje principal.",
            buenasPracticas: "Recuerda que justify-content y align-items cambian su orientación según flex-direction."
        },

        {
            nombre: "gap",
            titulo: "Espacio entre elementos",
            queEs: "Define el espacio entre los elementos de un contenedor Flexbox o Grid.",
            paraQueSirve: "Permite separar elementos sin tener que asignar márgenes individuales.",
            funcionamiento: "El navegador crea una separación entre los elementos del contenedor.",
            sintaxis: "gap: 20px;",
            valores: "Puede utilizar medidas como px, rem, em y porcentajes. También puedes definir row-gap y column-gap.",
            comparacion: "Es como decidir que todas las cajas de una fila tengan la misma separación entre ellas.",
            ejemplo: ".contenedor {\n    display: flex;\n    gap: 15px;\n}",
            erroresComunes: "Confundir gap con margin: gap controla los espacios entre elementos del contenedor, no el espacio exterior de cada elemento.",
            buenasPracticas: "Utiliza gap cuando quieras mantener separaciones uniformes entre elementos."
        }

    ],

    // =================================
    // 6. GRID
    // =================================

    grid: [

        {
            nombre: "display: grid",
            titulo: "Activar CSS Grid",
            queEs: "Es un valor de display que convierte un elemento en un contenedor de cuadrícula.",
            paraQueSirve: "Permite organizar elementos mediante filas y columnas.",
            funcionamiento: "Los hijos directos se distribuyen dentro de una cuadrícula que puede tener filas y columnas definidas.",
            sintaxis: "contenedor {\n    display: grid;\n}",
            valores: "grid crea un contenedor Grid. inline-grid crea una cuadrícula con comportamiento en línea.",
            comparacion: "Flexbox organiza principalmente en una dimensión; Grid permite controlar filas y columnas al mismo tiempo.",
            ejemplo: ".contenedor {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n    gap: 20px;\n}",
            erroresComunes: "Esperar que los elementos formen columnas sin definir cómo debe organizarse la cuadrícula.",
            buenasPracticas: "Utiliza Grid cuando necesites controlar una distribución de filas y columnas."
        },

        {
            nombre: "grid-template-columns",
            titulo: "Definir las columnas",
            queEs: "Define la cantidad y el tamaño de las columnas de una cuadrícula.",
            paraQueSirve: "Permite decidir cuántas columnas tendrá el diseño y cuánto espacio ocupará cada una.",
            funcionamiento: "Cada valor representa el tamaño de una columna. Puedes combinar medidas fijas y flexibles.",
            sintaxis: "grid-template-columns: 1fr 1fr;",
            valores: "Puede utilizar px, %, fr, auto, repeat(), minmax() y otras funciones y unidades.",
            comparacion: "Imagina una estantería: esta propiedad decide cuántas divisiones verticales tendrá y qué ancho tendrá cada una.",
            ejemplo: ".contenedor {\n    display: grid;\n    grid-template-columns: 1fr 1fr 1fr;\n}",
            erroresComunes: "Confundir columnas con filas. Las columnas se distribuyen horizontalmente.",
            buenasPracticas: "Utiliza repeat() para repetir tamaños y minmax() cuando necesites controlar tamaños mínimos y máximos."
        },

        {
            nombre: "grid-template-rows",
            titulo: "Definir las filas",
            queEs: "Define la cantidad y el tamaño de las filas de una cuadrícula.",
            paraQueSirve: "Permite controlar cuánto espacio vertical ocupa cada fila.",
            funcionamiento: "Cada valor representa la altura de una fila explícita de la cuadrícula.",
            sintaxis: "grid-template-rows: 100px 200px;",
            valores: "Puede utilizar px, %, fr, auto, repeat() y minmax(), entre otros.",
            comparacion: "Si grid-template-columns organiza divisiones verticales, grid-template-rows organiza divisiones horizontales.",
            ejemplo: ".contenedor {\n    display: grid;\n    grid-template-rows: 100px 200px;\n}",
            erroresComunes: "Pensar que grid-template-rows define el ancho de las columnas.",
            buenasPracticas: "Define filas explícitas cuando necesites controlar su altura. Si el contenido debe determinarla, puedes utilizar auto."
        },

        {
            nombre: "grid-column",
            titulo: "Ubicar un elemento en columnas",
            queEs: "Permite establecer en qué líneas de columna comienza y termina un elemento Grid.",
            paraQueSirve: "Sirve para hacer que un elemento ocupe una o varias columnas.",
            funcionamiento: "Puedes indicar una línea de inicio y una línea final, o utilizar span para abarcar varias columnas.",
            sintaxis: "grid-column: 1 / 3;",
            valores: "Admite números de línea, span y auto.",
            comparacion: "grid-column controla la ubicación horizontal dentro de la cuadrícula; grid-row controla la ubicación vertical.",
            ejemplo: ".destacado {\n    grid-column: 1 / 3;\n}",
            erroresComunes: "Confundir los números de línea con el número de columnas que ocupa el elemento.",
            buenasPracticas: "Utiliza span cuando quieras expresar directamente cuántas columnas debe abarcar un elemento."
        },

        {
            nombre: "grid-row",
            titulo: "Ubicar un elemento en filas",
            queEs: "Permite establecer en qué líneas de fila comienza y termina un elemento Grid.",
            paraQueSirve: "Sirve para hacer que un elemento ocupe una o varias filas.",
            funcionamiento: "Puedes indicar una línea inicial y una final o utilizar span para abarcar varias filas.",
            sintaxis: "grid-row: 1 / 3;",
            valores: "Admite números de línea, span y auto.",
            comparacion: "grid-row controla la ubicación vertical; grid-column controla la ubicación horizontal.",
            ejemplo: ".destacado {\n    grid-row: 1 / 3;\n}",
            erroresComunes: "Confundir las líneas de las filas con las líneas de las columnas.",
            buenasPracticas: "Planifica las filas y columnas de la cuadrícula antes de ubicar elementos complejos."
        }

    ],

    // =================================
    // 7. RESPONSIVE DESIGN
    // =================================

    responsive: [

        {
            nombre: "Responsive Design",
            titulo: "Diseño adaptable",
            queEs: "Es una forma de diseñar páginas web para que se adapten a diferentes tamaños de pantalla.",
            paraQueSirve: "Permite que una página pueda utilizarse cómodamente en computadores, tabletas y celulares.",
            funcionamiento: "Se combinan diseños flexibles, unidades relativas, imágenes adaptables y media queries para cambiar la presentación según las características de la pantalla.",
            sintaxis: "@media (max-width: 768px) {\n    .contenedor {\n        grid-template-columns: 1fr;\n    }\n}",
            valores: "Se utilizan medidas relativas, límites de tamaño, diseños flexibles y condiciones como min-width y max-width.",
            comparacion: "Es como una habitación cuyos muebles pueden reorganizarse para aprovechar mejor un espacio grande o pequeño.",
            ejemplo: ".contenedor {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n}\n\n@media (max-width: 768px) {\n    .contenedor {\n        grid-template-columns: 1fr;\n    }\n}",
            erroresComunes: "Diseñar solamente para pantallas grandes y olvidar probar el resultado en dispositivos pequeños.",
            buenasPracticas: "Prueba diferentes anchos de pantalla y utiliza diseños flexibles en lugar de depender de medidas fijas."
        },

        {
            nombre: "@media",
            titulo: "Media queries",
            queEs: "Es una regla CSS que permite aplicar estilos solamente cuando se cumplen determinadas condiciones del dispositivo o la ventana.",
            paraQueSirve: "Sirve para adaptar el diseño según el ancho de pantalla, orientación y otras características.",
            funcionamiento: "El navegador comprueba la condición indicada y aplica las reglas internas cuando se cumple.",
            sintaxis: "@media (max-width: 768px) {\n    /* Estilos */\n}",
            valores: "Puede utilizar condiciones como min-width, max-width, orientation y otras características multimedia.",
            comparacion: "Es como tener instrucciones diferentes para una habitación grande y otra pequeña: dependiendo del espacio, cambias la distribución.",
            ejemplo: "@media (max-width: 600px) {\n    .nav {\n        flex-direction: column;\n    }\n}",
            erroresComunes: "Olvidar las llaves o escribir una condición incorrecta.",
            buenasPracticas: "Organiza las media queries y prueba los puntos donde el diseño realmente necesita cambiar."
        },

        {
            nombre: "max-width",
            titulo: "Ancho máximo",
            queEs: "Establece el ancho máximo que puede alcanzar un elemento.",
            paraQueSirve: "Permite evitar que una caja crezca demasiado en pantallas grandes.",
            funcionamiento: "El elemento puede ser más pequeño, pero no superará el ancho máximo establecido.",
            sintaxis: "max-width: 1000px;",
            valores: "Admite medidas como px, %, rem y otras unidades CSS.",
            comparacion: "width establece un ancho; max-width establece un límite que el elemento no debe superar.",
            ejemplo: ".contenido {\n    width: 100%;\n    max-width: 1000px;\n    margin: 0 auto;\n}",
            erroresComunes: "Pensar que max-width obliga al elemento a tener siempre ese ancho.",
            buenasPracticas: "Combina width: 100% con max-width para crear contenedores adaptables."
        },

        {
            nombre: "min-width",
            titulo: "Ancho mínimo",
            queEs: "Establece el ancho mínimo que puede tener un elemento.",
            paraQueSirve: "Evita que un elemento se reduzca por debajo de un tamaño determinado.",
            funcionamiento: "El elemento puede crecer, pero no tendrá un ancho inferior al mínimo establecido.",
            sintaxis: "min-width: 300px;",
            valores: "Admite medidas como px, %, rem y otras unidades CSS.",
            comparacion: "max-width pone un límite superior; min-width establece un límite inferior.",
            ejemplo: ".tarjeta {\n    min-width: 250px;\n}",
            erroresComunes: "Establecer un ancho mínimo demasiado grande y provocar desbordamiento en pantallas pequeñas.",
            buenasPracticas: "Utiliza min-width cuando el contenido necesite un espacio mínimo para seguir siendo legible."
        }

    ]

};


// =============================================
// ELEMENTOS HTML DE CSS
// =============================================

const listaPropiedades = document.getElementById("lista-propiedades");
const mensajeCSS = document.getElementById("mensaje-css");
const detallePropiedad = document.getElementById("detalle-propiedad");


// =============================================
// MOSTRAR CATEGORÍA CSS
// =============================================

function mostrarCategoriaCSS(categoriaSeleccionada) {

    listaPropiedades.innerHTML = "";
    detallePropiedad.innerHTML = "";

    mensajeCSS.textContent = "Selecciona una propiedad para aprender cómo funciona.";

    const botonesCategorias = document.querySelectorAll(
        "#css .lista-categorias button"
    );

    botonesCategorias.forEach(boton => {
        boton.classList.remove("active");
    });

    const botonActivo = document.querySelector(
        `#css [data-category="${categoriaSeleccionada}"]`
    );

    if (botonActivo) {
        botonActivo.classList.add("active");
    }

    const propiedades = categoriasCSS[categoriaSeleccionada];

    if (!propiedades) {
        return;
    }

    propiedades.forEach(propiedad => {

        const boton = document.createElement("button");

        boton.type = "button";
        boton.textContent = propiedad.nombre;

        boton.addEventListener("click", () => {
            mostrarExplicacionCSS(propiedad, boton);
        });

        listaPropiedades.appendChild(boton);

    });

}


// =============================================
// MOSTRAR EXPLICACIÓN CSS
// =============================================

function mostrarExplicacionCSS(propiedad, botonSeleccionado) {

    const botonesPropiedades = listaPropiedades.querySelectorAll("button");

    botonesPropiedades.forEach(boton => {
        boton.classList.remove("active");
    });

    botonSeleccionado.classList.add("active");

    mensajeCSS.textContent = "";

    detallePropiedad.innerHTML = `

        <h2>${escaparHTML(propiedad.nombre)}</h2>

        <h4>¿Qué es?</h4>
        <p>${escaparHTML(propiedad.queEs)}</p>

        <h4>¿Para qué sirve?</h4>
        <p>${escaparHTML(propiedad.paraQueSirve)}</p>

        <h4>¿Cómo funciona?</h4>
        <p>${escaparHTML(propiedad.funcionamiento)}</p>

        <h4>Sintaxis</h4>
        <pre><code>${escaparHTML(propiedad.sintaxis)}</code></pre>

        <h4>Valores y opciones</h4>
        <p>${escaparHTML(propiedad.valores)}</p>

        <h4>Imagina que...</h4>
        <p>${escaparHTML(propiedad.comparacion)}</p>

        <h4>Ejemplo práctico</h4>
        <pre><code>${escaparHTML(propiedad.ejemplo)}</code></pre>

        <h4>Errores comunes</h4>
        <p>${escaparHTML(propiedad.erroresComunes)}</p>

        <h4>Buenas prácticas</h4>
        <p>${escaparHTML(propiedad.buenasPracticas)}</p>

    `;

}


// =============================================
// EVENTOS DE LAS CATEGORÍAS CSS
// =============================================

const botonesCategoriasCSS = document.querySelectorAll(
    "#css .lista-categorias button"
);

botonesCategoriasCSS.forEach(boton => {

    boton.addEventListener("click", () => {

        const categoria = boton.dataset.category;

        mostrarCategoriaCSS(categoria);

    });

});


// =============================================
// CATEGORÍA INICIAL CSS
// =============================================

mostrarCategoriaCSS("fundamentos");

/* ==========================================
   DOCUMENTACIÓN DE JAVASCRIPT
========================================== */


/* ==========================================
   FUNCIÓN PARA CREAR LOS CONCEPTOS
========================================== */

function crearConceptoJS(
    nombre,
    titulo,
    queEs,
    paraQueSirve,
    funcionamiento,
    sintaxis,
    valores,
    comparacion,
    ejemplo,
    erroresComunes,
    buenasPracticas
) {
    return {
        nombre,
        titulo,
        queEs,
        paraQueSirve,
        funcionamiento,
        sintaxis,
        valores,
        comparacion,
        ejemplo,
        erroresComunes,
        buenasPracticas
    };
}


/* ==========================================
   CATEGORÍAS DE JAVASCRIPT
========================================== */

const categoriasJS = {

    // 1. FUNDAMENTOS

    "fundamentos-js": [

        crearConceptoJS(
            "¿Qué es JavaScript?",
            "Introducción a JavaScript",
            "JavaScript es un lenguaje de programación utilizado para agregar interactividad y comportamiento a las páginas web.",
            "Permite crear botones interactivos, validar formularios, modificar contenido y desarrollar aplicaciones.",
            "Puede comunicarse con HTML y CSS mediante el DOM. También permite realizar operaciones y ejecutar instrucciones.",
            "console.log(\"Hola mundo\");",
            "Se utiliza junto con HTML y CSS en el desarrollo web.",
            "HTML crea la estructura, CSS controla el diseño y JavaScript agrega comportamiento.",
            "console.log(\"¡Bienvenido a JavaScript!\");",
            "Confundir JavaScript con Java. Son lenguajes diferentes.",
            "Aprender primero sus fundamentos y practicar con proyectos."
        ),

        crearConceptoJS(
            "Sintaxis",
            "Sintaxis de JavaScript",
            "Es el conjunto de reglas que debemos seguir para escribir código correctamente.",
            "Permite que JavaScript interprete nuestras instrucciones.",
            "Incluye palabras reservadas, símbolos, paréntesis, llaves y otras reglas.",
            "let nombre = \"Danny\";\nconsole.log(nombre);",
            "Se utilizan (), {}, [], comillas y otros símbolos.",
            "Una sintaxis incorrecta puede generar errores que impiden ejecutar el código.",
            "let edad = 17;\nconsole.log(edad);",
            "Olvidar cerrar comillas, paréntesis o llaves.",
            "Mantener el código ordenado y revisar los errores."
        ),

        crearConceptoJS(
            "Comentarios",
            "Comentarios en JavaScript",
            "Son textos que JavaScript ignora al ejecutar el código.",
            "Sirven para explicar partes importantes del programa.",
            "Existen comentarios de una línea y de varias líneas.",
            "// Una línea\n\n/* Varias\nlíneas */",
            "// permite una línea. /* */ permite varias.",
            "Los comentarios explican el código, pero no ejecutan instrucciones.",
            "// Guardar un nombre\nlet nombre = \"Danny\";",
            "Escribir comentarios innecesarios o desactualizados.",
            "Explicar lo importante sin repetir lo que el código ya muestra."
        ),

        crearConceptoJS(
            "console.log()",
            "Método console.log()",
            "Permite mostrar información en la consola del navegador.",
            "Sirve para revisar valores y comprobar si el código funciona.",
            "Recibe uno o varios valores y los muestra en la consola.",
            "console.log(valor);",
            "Puede mostrar textos, números, variables, arrays y objetos.",
            "console.log() muestra información en la consola; alert() muestra una ventana emergente.",
            "let nombre = \"Danny\";\nconsole.log(nombre);",
            "Confundir la consola con el contenido visible de la página.",
            "Utilizarlo para revisar el código mientras desarrollas."
        ),

        crearConceptoJS(
            "typeof",
            "Operador typeof",
            "Permite conocer el tipo de dato de un valor.",
            "Sirve para identificar si un valor es string, number, boolean u otro tipo.",
            "Se coloca antes del valor o variable que queremos comprobar.",
            "typeof valor;",
            "Puede devolver string, number, boolean, undefined y object, entre otros.",
            "typeof identifica el tipo de dato; console.log muestra el valor.",
            "let nombre = \"Danny\";\nconsole.log(typeof nombre);\n// string",
            "Olvidar que typeof null devuelve \"object\" por una particularidad histórica de JavaScript.",
            "Utilizarlo cuando necesites comprobar el tipo de un dato."
        ),

        crearConceptoJS(
            "Template literals",
            "Plantillas literales",
            "Permiten crear textos utilizando comillas invertidas e insertar variables mediante ${}.",
            "Sirven para combinar textos y variables de forma sencilla.",
            "Se escriben entre comillas invertidas y las variables se insertan dentro de ${}.",
            "`Hola, ${nombre}`",
            "Permiten insertar variables, expresiones y textos en varias líneas.",
            "La concatenación utiliza +; los template literals permiten insertar variables directamente.",
            "let nombre = \"Danny\";\nlet edad = 17;\nconsole.log(`Hola, soy ${nombre} y tengo ${edad} años`);",
            "Utilizar comillas normales en lugar de comillas invertidas.",
            "Utilizarlos cuando necesites combinar textos y variables."
        )
    ],


    // 2. VARIABLES

    "variables": [

        crearConceptoJS(
            "let",
            "Declaración let",
            "Permite crear variables cuyo valor puede cambiar.",
            "Sirve para guardar información que puede modificarse.",
            "Se declara con let y se asigna un valor mediante =.",
            "let nombre = \"Danny\";",
            "Puede almacenar diferentes tipos de datos.",
            "let permite reasignar el valor; const no permite reasignar la variable.",
            "let edad = 17;\nedad = 18;\nconsole.log(edad);",
            "Declarar dos veces la misma variable let en el mismo ámbito.",
            "Utilizar nombres descriptivos."
        ),

        crearConceptoJS(
            "const",
            "Declaración const",
            "Permite crear variables que no pueden recibir una nueva asignación.",
            "Sirve para guardar valores que no necesitan ser reasignados.",
            "Se declara con const y debe recibir un valor al crearse.",
            "const pais = \"Colombia\";",
            "Puede almacenar strings, números, arrays y objetos.",
            "const no permite reasignar la variable, aunque el contenido de un array u objeto puede modificarse.",
            "const ciudad = \"Bogotá\";\nconsole.log(ciudad);",
            "Intentar reasignar una variable const.",
            "Preferir const cuando no necesites reasignar la variable."
        ),

        crearConceptoJS(
            "var",
            "Declaración var",
            "Es una forma antigua de declarar variables.",
            "Permite almacenar información que puede cambiar.",
            "Se declara utilizando la palabra var.",
            "var nombre = \"Danny\";",
            "Puede almacenar diferentes tipos de datos.",
            "var tiene ámbito de función; let y const tienen ámbito de bloque.",
            "var edad = 17;\nedad = 18;\nconsole.log(edad);",
            "Utilizar var sin conocer su comportamiento.",
            "En código moderno normalmente se prefieren let y const."
        )
    ],


    // 3. TIPOS DE DATOS

    "tipos-datos": [

        crearConceptoJS(
            "String",
            "Tipo de dato String",
            "Representa textos.",
            "Sirve para almacenar nombres, palabras y frases.",
            "Se escribe entre comillas simples, dobles o invertidas.",
            "let nombre = \"Danny\";",
            "Puede contener letras, números, símbolos y espacios.",
            "String representa texto; Number representa números.",
            "let ciudad = \"Bogotá\";\nconsole.log(ciudad);",
            "Olvidar cerrar las comillas.",
            "Utilizar comillas de forma consistente."
        ),

        crearConceptoJS(
            "Number",
            "Tipo de dato Number",
            "Representa valores numéricos.",
            "Sirve para realizar operaciones matemáticas.",
            "Los números se escriben sin comillas.",
            "let edad = 17;\nlet precio = 2500;",
            "Admite números enteros, decimales, positivos y negativos.",
            "Number representa números; String representa texto.",
            "let resultado = 10 + 5;\nconsole.log(resultado);",
            "Escribir números entre comillas cuando se necesitan operaciones matemáticas.",
            "Comprobar que los valores sean numéricos."
        ),

        crearConceptoJS(
            "Boolean",
            "Tipo de dato Boolean",
            "Representa dos valores: true y false.",
            "Sirve para expresar condiciones y estados.",
            "Se utilizan directamente las palabras true y false.",
            "let activo = true;",
            "Sus únicos valores son true y false.",
            "Boolean representa verdadero o falso; String representa texto.",
            "let conectado = true;\nconsole.log(conectado);",
            "Escribir \"true\" entre comillas cuando se necesita un booleano.",
            "Utilizarlo para representar estados."
        ),

        crearConceptoJS(
            "undefined",
            "Valor undefined",
            "Representa una variable declarada que todavía no tiene un valor asignado.",
            "Sirve para identificar valores que aún no han sido definidos.",
            "JavaScript asigna undefined automáticamente a una variable declarada sin valor.",
            "let nombre;\nconsole.log(nombre);",
            "Su valor es undefined.",
            "undefined suele indicar que no se asignó un valor; null representa una ausencia intencional.",
            "let edad;\nconsole.log(edad);",
            "Confundir undefined con null.",
            "Comprobar que las variables tengan un valor antes de utilizarlas."
        ),

        crearConceptoJS(
            "null",
            "Valor null",
            "Representa intencionalmente la ausencia de un valor.",
            "Sirve para indicar que una variable no contiene actualmente información.",
            "Se asigna utilizando la palabra null.",
            "let usuario = null;",
            "Su valor es null.",
            "null representa ausencia intencional; undefined suele indicar falta de asignación.",
            "let usuario = null;\nconsole.log(usuario);",
            "Confundir null con undefined.",
            "Utilizarlo cuando quieras representar explícitamente la ausencia de un valor."
        )
    ],


    // 4. OPERADORES

    "operadores": [

        crearConceptoJS(
            "Aritméticos",
            "Operadores aritméticos",
            "Son símbolos que permiten realizar operaciones matemáticas.",
            "Sirven para sumar, restar, multiplicar, dividir y calcular residuos.",
            "Se colocan entre los valores que queremos operar.",
            "+  -  *  /  %",
            "+ suma, - resta, * multiplica, / divide y % obtiene el residuo.",
            "El operador + también puede unir textos.",
            "let resultado = 10 + 5;\nconsole.log(resultado);",
            "Confundir el operador % con un porcentaje.",
            "Utilizar paréntesis para controlar el orden de las operaciones."
        ),

        crearConceptoJS(
            "Asignación",
            "Operadores de asignación",
            "Permiten asignar o actualizar el valor de una variable.",
            "Sirven para guardar resultados y modificar valores.",
            "El operador = asigna un valor y otros operadores combinan operaciones con asignaciones.",
            "=  +=  -=  *=  /=",
            "x += 5 equivale a x = x + 5.",
            "= asigna; === compara.",
            "let numero = 10;\nnumero += 5;\nconsole.log(numero);",
            "Confundir = con ===.",
            "Utilizar el operador adecuado para cada operación."
        ),

        crearConceptoJS(
            "Comparación",
            "Operadores de comparación",
            "Comparan dos valores y devuelven true o false.",
            "Sirven para comprobar condiciones.",
            "Se colocan entre dos valores.",
            "==  ===  !=  !==  >  <  >=  <=",
            "=== compara valor y tipo; == permite conversiones de tipo.",
            "Se recomienda utilizar === en la mayoría de las comparaciones.",
            "let edad = 17;\nconsole.log(edad >= 18);",
            "Utilizar == sin comprender las conversiones automáticas.",
            "Preferir comparaciones estrictas."
        ),

        crearConceptoJS(
            "Lógicos",
            "Operadores lógicos",
            "Permiten combinar o invertir condiciones.",
            "Sirven para crear condiciones más completas.",
            "Evalúan expresiones lógicas.",
            "&&  ||  !",
            "&& significa Y; || significa O; ! significa NO.",
            "&& requiere que ambas condiciones sean verdaderas; || necesita que al menos una lo sea.",
            "let edad = 17;\nlet permiso = true;\nconsole.log(edad >= 18 && permiso);",
            "Confundir && con ||.",
            "Mantener las condiciones claras y ordenadas."
        )
    ],


    // 5. CONDICIONALES

    "condicionales": [

        crearConceptoJS(
            "if",
            "Condicional if",
            "Permite ejecutar código cuando una condición es verdadera.",
            "Sirve para tomar decisiones.",
            "JavaScript evalúa la condición y ejecuta el bloque si se cumple.",
            "if (condicion) {\n    // Código\n}",
            "La condición debe poder evaluarse como verdadera o falsa.",
            "if ejecuta código cuando se cumple una condición.",
            "let edad = 17;\nif (edad >= 18) {\n    console.log(\"Mayor de edad\");\n}",
            "Olvidar paréntesis o llaves.",
            "Escribir condiciones claras."
        ),

        crearConceptoJS(
            "else",
            "Condicional else",
            "Permite ejecutar código cuando la condición del if no se cumple.",
            "Sirve para establecer una alternativa.",
            "Se escribe después del bloque if.",
            "if (condicion) {\n    // Código\n} else {\n    // Alternativa\n}",
            "No recibe una condición propia.",
            "else funciona como alternativa cuando if es falso.",
            "let edad = 17;\nif (edad >= 18) {\n    console.log(\"Adulto\");\n} else {\n    console.log(\"Menor\");\n}",
            "Escribir una condición después de else.",
            "Utilizarlo cuando existen dos caminos posibles."
        ),

        crearConceptoJS(
            "else if",
            "Condicional else if",
            "Permite comprobar una nueva condición cuando la anterior no se cumple.",
            "Sirve para evaluar diferentes posibilidades.",
            "JavaScript comprueba las condiciones en orden.",
            "if (condicion1) {\n} else if (condicion2) {\n} else {\n}",
            "Se pueden utilizar varios bloques else if.",
            "else if permite agregar condiciones intermedias.",
            "let nota = 4;\nif (nota >= 4.5) {\n    console.log(\"Excelente\");\n} else if (nota >= 3) {\n    console.log(\"Aprobado\");\n} else {\n    console.log(\"No aprobado\");\n}",
            "Colocar condiciones en un orden incorrecto.",
            "Ordenar las condiciones para evitar resultados inesperados."
        ),

        crearConceptoJS(
            "switch",
            "Estructura switch",
            "Permite comparar un valor con diferentes casos.",
            "Sirve para organizar decisiones con varias opciones.",
            "JavaScript compara el valor con cada case.",
            "switch (valor) {\n    case opcion:\n        break;\n    default:\n}",
            "case define una opción; break termina el caso; default es la alternativa.",
            "switch es útil al comparar un mismo valor con varias opciones.",
            "let dia = 1;\nswitch (dia) {\n    case 1:\n        console.log(\"Lunes\");\n        break;\n    default:\n        console.log(\"Otro día\");\n}",
            "Olvidar break cuando se necesita terminar el caso.",
            "Utilizar default para contemplar opciones no previstas."
        ),

        crearConceptoJS(
            "Operador ternario",
            "Operador ternario",
            "Es una forma abreviada de escribir una condición sencilla.",
            "Sirve para elegir entre dos resultados.",
            "Evalúa una condición y selecciona uno de dos resultados.",
            "condicion ? resultado1 : resultado2;",
            "? separa la condición y : separa las alternativas.",
            "Permite abreviar un if/else sencillo.",
            "let edad = 17;\nlet mensaje = edad >= 18 ? \"Adulto\" : \"Menor\";\nconsole.log(mensaje);",
            "Crear expresiones ternarias demasiado largas.",
            "Utilizarlo en condiciones sencillas."
        )
    ],


    // 6. FUNCIONES

    "funciones": [

        crearConceptoJS(
            "function",
            "Funciones tradicionales",
            "Una función es un bloque de código diseñado para realizar una tarea.",
            "Sirve para organizar y reutilizar instrucciones.",
            "Se declara utilizando function, un nombre, paréntesis y llaves.",
            "function saludar() {\n    // Código\n}\n\nsaludar();",
            "Puede recibir parámetros y devolver resultados.",
            "Una función puede ejecutarse varias veces llamándola por su nombre.",
            "function saludar() {\n    console.log(\"Hola\");\n}\nsaludar();",
            "Crear una función y olvidar ejecutarla.",
            "Utilizar nombres descriptivos y dividir tareas grandes."
        ),

        crearConceptoJS(
            "Parámetros y argumentos",
            "Parámetros y argumentos",
            "Los parámetros son variables que recibe una función. Los argumentos son los valores que se envían al ejecutarla.",
            "Sirven para trabajar con diferentes datos utilizando la misma función.",
            "Los parámetros aparecen en la declaración y los argumentos en la llamada.",
            "function saludar(nombre) {\n    console.log(nombre);\n}\n\nsaludar(\"Danny\");",
            "Una función puede recibir uno o varios parámetros.",
            "Parámetro es el nombre de la variable; argumento es el valor enviado.",
            "function sumar(a, b) {\n    console.log(a + b);\n}\nsumar(5, 3);",
            "Confundir parámetros con argumentos.",
            "Elegir nombres claros para los datos."
        ),

        crearConceptoJS(
            "return",
            "Instrucción return",
            "Permite devolver un resultado desde una función.",
            "Sirve para reutilizar el resultado en otras partes del programa.",
            "Cuando se ejecuta return, la función termina y devuelve un valor.",
            "function sumar(a, b) {\n    return a + b;\n}",
            "Puede devolver números, textos, booleanos, arrays u objetos.",
            "console.log muestra información; return devuelve un valor.",
            "function sumar(a, b) {\n    return a + b;\n}\nlet resultado = sumar(5, 3);\nconsole.log(resultado);",
            "Esperar que return muestre automáticamente el resultado.",
            "Utilizarlo cuando necesites recuperar el resultado de una función."
        ),

        crearConceptoJS(
            "Arrow functions",
            "Funciones flecha",
            "Son una forma alternativa y más breve de escribir funciones.",
            "Sirven para crear funciones de manera concisa.",
            "Utilizan la flecha => entre los parámetros y el cuerpo.",
            "const saludar = () => {\n    console.log(\"Hola\");\n};",
            "Pueden recibir cero, uno o varios parámetros.",
            "Tienen un comportamiento diferente de this frente a las funciones tradicionales.",
            "const sumar = (a, b) => a + b;\nconsole.log(sumar(5, 3));",
            "Confundir => con un operador de comparación.",
            "Utilizarlas cuando su sintaxis sea adecuada."
        )
    ],


    // 7. MÉTODOS DE STRING

    "metodos-strings": [

        crearConceptoJS(
            "toUpperCase()",
            "Método toUpperCase()",
            "Convierte las letras de un texto a mayúsculas.",
            "Sirve para transformar la presentación de un texto.",
            "Se utiliza después de una cadena o variable.",
            "texto.toUpperCase();",
            "No necesita parámetros.",
            "toUpperCase() convierte a mayúsculas; toLowerCase() convierte a minúsculas.",
            "let nombre = \"danny\";\nconsole.log(nombre.toUpperCase());\n// DANNY",
            "Escribir incorrectamente el nombre del método.",
            "Utilizarlo cuando necesites mostrar textos en mayúsculas."
        ),

        crearConceptoJS(
            "toLowerCase()",
            "Método toLowerCase()",
            "Convierte las letras de un texto a minúsculas.",
            "Sirve para unificar textos y facilitar comparaciones.",
            "Se utiliza después de una cadena o variable.",
            "texto.toLowerCase();",
            "No necesita parámetros.",
            "toLowerCase() convierte a minúsculas; toUpperCase() convierte a mayúsculas.",
            "let nombre = \"DANNY\";\nconsole.log(nombre.toLowerCase());\n// danny",
            "Escribir toLoweCase() en lugar de toLowerCase().",
            "Utilizarlo para normalizar textos."
        ),

        crearConceptoJS(
            "startsWith()",
            "Método startsWith()",
            "Comprueba si un texto comienza con determinados caracteres.",
            "Sirve para verificar el inicio de una cadena.",
            "Recibe el texto que queremos buscar al comienzo.",
            "texto.startsWith(\"inicio\");",
            "Devuelve true o false.",
            "startsWith() comprueba el inicio; endsWith() comprueba el final.",
            "let nombre = \"Danny\";\nconsole.log(nombre.startsWith(\"Dan\"));\n// true",
            "No tener en cuenta las mayúsculas y minúsculas.",
            "Utilizarlo para comprobar el inicio de textos."
        ),

        crearConceptoJS(
            "endsWith()",
            "Método endsWith()",
            "Comprueba si un texto termina con determinados caracteres.",
            "Sirve para verificar el final de una cadena.",
            "Recibe el texto que queremos comprobar al final.",
            "texto.endsWith(\"final\");",
            "Devuelve true o false.",
            "endsWith() comprueba el final; startsWith() comprueba el inicio.",
            "let nombre = \"Danny\";\nconsole.log(nombre.endsWith(\"nny\"));\n// true",
            "Escribir endWith() en lugar de endsWith().",
            "Utilizarlo para comprobar terminaciones."
        ),

        crearConceptoJS(
            "includes()",
            "Método includes()",
            "Comprueba si un texto contiene una palabra o caracteres específicos.",
            "Sirve para buscar información dentro de una cadena.",
            "Recibe el texto que queremos buscar.",
            "texto.includes(\"buscar\");",
            "Devuelve true o false y distingue mayúsculas de minúsculas.",
            "includes() devuelve true o false; indexOf() permite conocer una posición.",
            "let nombre = \"Danny Portillo\";\nconsole.log(nombre.includes(\"Danny\"));\n// true",
            "Buscar un texto con mayúsculas diferentes.",
            "Normalizar el texto cuando sea necesario."
        ),

        crearConceptoJS(
            "split()",
            "Método split()",
            "Divide un string en varias partes y devuelve un array.",
            "Sirve para separar frases, palabras o datos.",
            "Recibe el separador que indica dónde dividir el texto.",
            "texto.split(\" \");",
            "Puede recibir espacios, comas u otros separadores.",
            "split() convierte un string en array; join() convierte un array en string.",
            "let nombre = \"Danny Portillo\";\nconsole.log(nombre.split(\" \"));\n// [\"Danny\", \"Portillo\"]",
            "Elegir un separador incorrecto.",
            "Utilizar el separador que corresponda al texto."
        ),

        crearConceptoJS(
            "trim()",
            "Método trim()",
            "Elimina los espacios en blanco al principio y al final de un texto.",
            "Sirve para limpiar información escrita por usuarios.",
            "Devuelve una nueva cadena sin los espacios exteriores.",
            "texto.trim();",
            "No necesita parámetros.",
            "trim() no elimina los espacios que están entre palabras.",
            "let nombre = \"   Danny   \";\nconsole.log(nombre.trim());\n// Danny",
            "Esperar que elimine todos los espacios.",
            "Utilizarlo para limpiar datos de formularios."
        ),

        crearConceptoJS(
            "replace()",
            "Método replace()",
            "Permite reemplazar una coincidencia dentro de un texto.",
            "Sirve para cambiar palabras o caracteres.",
            "Recibe el texto que se busca y el reemplazo.",
            "texto.replace(\"anterior\", \"nuevo\");",
            "Con una cadena de búsqueda reemplaza la primera coincidencia.",
            "replace() reemplaza la primera coincidencia literal; replaceAll() reemplaza todas.",
            "let frase = \"Hola Danny\";\nconsole.log(frase.replace(\"Danny\", \"Carlos\"));",
            "Esperar que reemplace todas las coincidencias.",
            "Utilizar replaceAll() cuando necesites reemplazarlas todas."
        ),

        crearConceptoJS(
            "replaceAll()",
            "Método replaceAll()",
            "Reemplaza todas las coincidencias de un texto por otro.",
            "Sirve para modificar varias apariciones de una palabra.",
            "Recibe el texto que se busca y el reemplazo.",
            "texto.replaceAll(\"anterior\", \"nuevo\");",
            "Recibe dos argumentos.",
            "replaceAll() reemplaza todas las coincidencias; replace() normalmente reemplaza la primera.",
            "let frase = \"Me gusta JavaScript y JavaScript es genial\";\nconsole.log(frase.replaceAll(\"JavaScript\", \"HTML\"));",
            "Confundir el texto original con el reemplazo.",
            "Comprobar exactamente qué texto quieres reemplazar."
        ),

        crearConceptoJS(
            "slice()",
            "Método slice() en strings",
            "Extrae una parte de un texto sin modificar la cadena original.",
            "Sirve para obtener fragmentos o caracteres específicos.",
            "Recibe una posición inicial y otra final opcional.",
            "texto.slice(inicio, fin);",
            "La posición final no se incluye.",
            "slice() extrae una parte; split() divide el texto en un array.",
            "let lenguaje = \"JavaScript\";\nconsole.log(lenguaje.slice(0, 4));\n// Java",
            "Pensar que la posición final está incluida.",
            "Comprobar las posiciones antes de extraer."
        ),

        crearConceptoJS(
            "indexOf()",
            "Método indexOf() en strings",
            "Busca la primera posición de un texto dentro de otro.",
            "Sirve para conocer dónde aparece una palabra o carácter.",
            "Recibe el texto que queremos buscar.",
            "texto.indexOf(\"buscar\");",
            "Devuelve una posición o -1 si no encuentra el texto.",
            "indexOf() devuelve una posición; includes() devuelve true o false.",
            "let frase = \"Hola Danny\";\nconsole.log(frase.indexOf(\"Danny\"));\n// 5",
            "Olvidar que las posiciones empiezan en cero.",
            "Comprobar si el resultado es -1 cuando busques coincidencias."
        ),

        crearConceptoJS(
            "length",
            "Propiedad length en strings",
            "Indica la longitud de un texto en unidades de código UTF-16.",
            "Sirve para conocer cuántas unidades contiene una cadena.",
            "Se escribe después del texto o variable sin paréntesis.",
            "texto.length;",
            "Devuelve un número.",
            "length es una propiedad, no un método.",
            "let nombre = \"Danny\";\nconsole.log(nombre.length);\n// 5",
            "Escribir length() con paréntesis.",
            "Utilizarla para comprobar longitudes de texto."
        )
    ],


    // 8. MÉTODOS DE ARRAY

    "metodos-arrays": [

        crearConceptoJS(
            "Array",
            "Introducción a los arrays",
            "Un array permite almacenar varios valores dentro de una misma variable.",
            "Sirve para organizar listas de datos.",
            "Se crea utilizando corchetes y separando los elementos con comas.",
            "let frutas = [\"Manzana\", \"Pera\", \"Uva\"];",
            "Los índices comienzan desde cero.",
            "Una variable normal almacena un valor; un array agrupa varios.",
            "let frutas = [\"Manzana\", \"Pera\", \"Uva\"];\nconsole.log(frutas[0]);\n// Manzana",
            "Pensar que el primer elemento está en la posición 1.",
            "Utilizar nombres descriptivos."
        ),

        crearConceptoJS(
            "push()",
            "Método push()",
            "Agrega uno o varios elementos al final de un array.",
            "Sirve para incorporar nuevos datos a una lista.",
            "Recibe los elementos que queremos agregar y modifica el array original.",
            "array.push(elemento);",
            "Devuelve la nueva longitud del array.",
            "push() agrega al final; unshift() agrega al principio.",
            "let frutas = [\"Manzana\", \"Pera\"];\nfrutas.push(\"Uva\");\nconsole.log(frutas);",
            "Pensar que devuelve el array completo.",
            "Utilizarlo para agregar elementos al final."
        ),

        crearConceptoJS(
            "unshift()",
            "Método unshift()",
            "Agrega uno o varios elementos al principio de un array.",
            "Sirve para insertar datos al inicio de una lista.",
            "Recibe los elementos que queremos agregar.",
            "array.unshift(elemento);",
            "Devuelve la nueva longitud del array.",
            "unshift() agrega al principio; push() agrega al final.",
            "let frutas = [\"Manzana\", \"Pera\"];\nfrutas.unshift(\"Uva\");\nconsole.log(frutas);",
            "Confundirlo con push().",
            "Utilizarlo cuando el nuevo elemento deba ir al inicio."
        ),

        crearConceptoJS(
            "pop()",
            "Método pop()",
            "Elimina el último elemento de un array.",
            "Sirve para retirar el elemento final de una lista.",
            "No necesita argumentos y devuelve el elemento eliminado.",
            "array.pop();",
            "No recibe argumentos.",
            "pop() elimina el último; shift() elimina el primero.",
            "let frutas = [\"Manzana\", \"Pera\", \"Uva\"];\nfrutas.pop();\nconsole.log(frutas);",
            "Pasar el elemento que queremos eliminar como argumento.",
            "Guardar el resultado si necesitas utilizar el elemento eliminado."
        ),

        crearConceptoJS(
            "shift()",
            "Método shift()",
            "Elimina el primer elemento de un array.",
            "Sirve para retirar el elemento que está al inicio.",
            "No necesita argumentos y devuelve el elemento eliminado.",
            "array.shift();",
            "No recibe argumentos.",
            "shift() elimina el primero; pop() elimina el último.",
            "let frutas = [\"Manzana\", \"Pera\", \"Uva\"];\nfrutas.shift();\nconsole.log(frutas);",
            "Confundirlo con pop().",
            "Utilizarlo cuando necesites retirar el primer elemento."
        ),

        crearConceptoJS(
            "splice()",
            "Método splice()",
            "Permite agregar, eliminar o reemplazar elementos dentro de un array.",
            "Sirve para modificar una lista desde una posición determinada.",
            "Recibe la posición inicial, la cantidad de elementos que eliminará y, opcionalmente, nuevos elementos.",
            "array.splice(inicio, cantidad, elementoNuevo);",
            "El primer argumento indica dónde empezar; el segundo indica cuántos elementos eliminar.",
            "splice() modifica el array original; slice() extrae una parte sin modificarlo.",
            "let frutas = [\"Manzana\", \"Pera\", \"Uva\"];\n\n// Eliminar\nfrutas.splice(1, 1);\n\n// Agregar\nfrutas.splice(1, 0, \"Mango\");\n\n// Reemplazar\nfrutas.splice(1, 1, \"Naranja\");",
            "Confundir la posición inicial con la cantidad que se elimina.",
            "Revisar los índices antes de modificar el array."
        ),

        crearConceptoJS(
            "join()",
            "Método join()",
            "Convierte los elementos de un array en un string y los une con un separador.",
            "Sirve para transformar una lista en texto.",
            "Recibe opcionalmente el separador que se colocará entre elementos.",
            "array.join(\" \");",
            "Puede utilizar espacios, comas o guiones.",
            "join() convierte un array en string; split() convierte un string en array.",
            "let nombre = [\"Danny\", \"Portillo\"];\nconsole.log(nombre.join(\" \"));\n// Danny Portillo",
            "Confundirlo con split().",
            "Elegir el separador adecuado."
        ),

        crearConceptoJS(
            "slice()",
            "Método slice() en arrays",
            "Extrae una parte de un array sin modificar el original.",
            "Sirve para obtener determinados elementos de una lista.",
            "Recibe una posición inicial y otra final opcional.",
            "array.slice(inicio, fin);",
            "La posición final no se incluye.",
            "slice() extrae elementos; splice() modifica el array.",
            "let frutas = [\"Manzana\", \"Pera\", \"Uva\"];\nconsole.log(frutas.slice(0, 2));",
            "Pensar que elimina elementos del array original.",
            "Utilizarlo cuando necesites obtener una parte de una lista."
        ),

        crearConceptoJS(
            "includes()",
            "Método includes() en arrays",
            "Comprueba si un array contiene un elemento específico.",
            "Sirve para verificar si un valor está presente.",
            "Recibe el elemento que queremos buscar.",
            "array.includes(elemento);",
            "Devuelve true o false.",
            "includes() comprueba existencia; indexOf() devuelve una posición.",
            "let frutas = [\"Manzana\", \"Pera\", \"Uva\"];\nconsole.log(frutas.includes(\"Pera\"));",
            "Buscar un elemento con un valor diferente.",
            "Utilizarlo para comprobar si un elemento existe."
        ),

        crearConceptoJS(
            "indexOf()",
            "Método indexOf() en arrays",
            "Busca la posición de un elemento dentro de un array.",
            "Sirve para conocer dónde aparece un valor.",
            "Recibe el elemento que queremos buscar.",
            "array.indexOf(elemento);",
            "Devuelve la primera posición o -1 si no lo encuentra.",
            "indexOf() devuelve posición; includes() devuelve true o false.",
            "let frutas = [\"Manzana\", \"Pera\", \"Uva\"];\nconsole.log(frutas.indexOf(\"Pera\"));\n// 1",
            "Olvidar que los índices comienzan desde cero.",
            "Comprobar si el resultado es -1."
        ),

        crearConceptoJS(
            "forEach()",
            "Método forEach()",
            "Ejecuta una función una vez por cada elemento del array.",
            "Sirve para recorrer una lista y realizar acciones con sus elementos.",
            "Recibe una función que se ejecuta por cada elemento.",
            "array.forEach((elemento) => {\n    // Código\n});",
            "Puede recibir el elemento, su índice y el array.",
            "forEach() ejecuta una acción; map() crea un nuevo array.",
            "let frutas = [\"Manzana\", \"Pera\", \"Uva\"];\nfrutas.forEach((fruta) => {\n    console.log(fruta);\n});",
            "Esperar que devuelva un nuevo array.",
            "Utilizarlo cuando necesites recorrer una lista."
        ),

        crearConceptoJS(
            "map()",
            "Método map()",
            "Crea un nuevo array transformando cada elemento del original.",
            "Sirve para transformar los datos de una lista.",
            "Recibe una función que devuelve el nuevo valor de cada elemento.",
            "array.map((elemento) => nuevoValor);",
            "Devuelve un nuevo array.",
            "map() transforma elementos; forEach() ejecuta acciones.",
            "let numeros = [1, 2, 3];\nlet dobles = numeros.map((numero) => numero * 2);\nconsole.log(dobles);",
            "Olvidar devolver el nuevo valor al utilizar llaves.",
            "Utilizarlo cuando necesites transformar todos los elementos."
        ),

        crearConceptoJS(
            "filter()",
            "Método filter()",
            "Crea un nuevo array con los elementos que cumplen una condición.",
            "Sirve para filtrar información.",
            "Recibe una función que devuelve true para conservar un elemento.",
            "array.filter((elemento) => condicion);",
            "Devuelve un nuevo array.",
            "filter() devuelve todos los elementos que cumplen; find() devuelve el primero.",
            "let numeros = [1, 2, 3, 4];\nlet pares = numeros.filter((numero) => numero % 2 === 0);\nconsole.log(pares);",
            "Escribir una condición incorrecta.",
            "Comprobar que la condición representa lo que necesitas."
        ),

        crearConceptoJS(
            "find()",
            "Método find()",
            "Busca y devuelve el primer elemento que cumple una condición.",
            "Sirve para encontrar un elemento específico.",
            "Recibe una función que evalúa los elementos hasta encontrar el primero que cumple.",
            "array.find((elemento) => condicion);",
            "Devuelve el elemento encontrado o undefined.",
            "find() devuelve el primero; filter() devuelve todos los resultados.",
            "let numeros = [3, 7, 10, 15];\nlet resultado = numeros.find((numero) => numero > 8);\nconsole.log(resultado);\n// 10",
            "Esperar que devuelva todas las coincidencias.",
            "Utilizarlo cuando solo necesites el primer resultado."
        ),

        crearConceptoJS(
            "length",
            "Propiedad length en arrays",
            "Indica cuántos elementos contiene un array.",
            "Sirve para conocer la cantidad de elementos de una lista.",
            "Se escribe después del nombre del array sin paréntesis.",
            "array.length;",
            "Devuelve un número.",
            "length cuenta elementos; no es un método.",
            "let frutas = [\"Manzana\", \"Pera\", \"Uva\"];\nconsole.log(frutas.length);\n// 3",
            "Escribir length() con paréntesis.",
            "Utilizarla para conocer el tamaño de una lista."
        )
    ],


    // 9. OBJETOS

    "objetos": [

        crearConceptoJS(
            "Objetos",
            "Introducción a los objetos",
            "Un objeto permite organizar información mediante propiedades y valores.",
            "Sirve para representar elementos con diferentes características.",
            "Se crea utilizando llaves y pares de propiedad y valor.",
            "const persona = {\n    nombre: \"Danny\",\n    edad: 17\n};",
            "Puede contener strings, números, booleanos, arrays, otros objetos y funciones.",
            "Un array organiza elementos mediante posiciones; un objeto organiza datos mediante propiedades.",
            "const persona = {\n    nombre: \"Danny\",\n    ciudad: \"Bogotá\"\n};\nconsole.log(persona.nombre);",
            "Confundir el nombre de una propiedad con su valor.",
            "Utilizar nombres claros para las propiedades."
        ),

        crearConceptoJS(
            "Propiedades",
            "Propiedades de objetos",
            "Son las características o datos que almacena un objeto.",
            "Sirven para describir la información de un elemento.",
            "Se escriben dentro del objeto mediante pares nombre: valor.",
            "objeto.propiedad;",
            "Los valores pueden ser de distintos tipos de datos.",
            "Una propiedad almacena información; un método es una función dentro de un objeto.",
            "const persona = { nombre: \"Danny\" };\nconsole.log(persona.nombre);",
            "Intentar acceder a una propiedad con un nombre incorrecto.",
            "Mantener nombres descriptivos y consistentes."
        ),

        crearConceptoJS(
            "Métodos de objetos",
            "Métodos de objetos",
            "Son funciones que se encuentran dentro de un objeto.",
            "Sirven para definir acciones relacionadas con ese objeto.",
            "Se declaran como propiedades cuyo valor es una función.",
            "const objeto = {\n    saludar() {\n        // Código\n    }\n};",
            "Se ejecutan utilizando el nombre del objeto y el método.",
            "Una propiedad guarda un dato; un método realiza una acción.",
            "const persona = {\n    saludar() {\n        console.log(\"Hola\");\n    }\n};\npersona.saludar();",
            "Olvidar los paréntesis al llamar el método.",
            "Agrupar las acciones relacionadas con cada objeto."
        ),

        crearConceptoJS(
            "Object.keys()",
            "Método Object.keys()",
            "Devuelve un array con los nombres de las propiedades de un objeto.",
            "Sirve para conocer las propiedades que contiene un objeto.",
            "Recibe el objeto que queremos consultar.",
            "Object.keys(objeto);",
            "Devuelve un array de strings.",
            "Object.keys() devuelve propiedades; Object.values() devuelve valores.",
            "const persona = { nombre: \"Danny\", edad: 17 };\nconsole.log(Object.keys(persona));",
            "Confundir las propiedades con sus valores.",
            "Utilizarlo cuando necesites recorrer o conocer las propiedades."
        ),

        crearConceptoJS(
            "Object.values()",
            "Método Object.values()",
            "Devuelve un array con los valores de las propiedades de un objeto.",
            "Sirve para obtener los datos almacenados.",
            "Recibe el objeto que queremos consultar.",
            "Object.values(objeto);",
            "Devuelve un array.",
            "Object.values() devuelve valores; Object.keys() devuelve nombres de propiedades.",
            "const persona = { nombre: \"Danny\", edad: 17 };\nconsole.log(Object.values(persona));",
            "Esperar que devuelva los nombres de las propiedades.",
            "Utilizarlo para obtener los valores de un objeto."
        )
    ],


    // 10. CICLOS

    "ciclos": [

        crearConceptoJS(
            "for",
            "Ciclo for",
            "Es una estructura que permite repetir un bloque de código varias veces.",
            "Sirve para recorrer datos o repetir instrucciones una cantidad determinada de veces.",
            "Incluye una inicialización, una condición y una actualización.",
            "for (let i = 0; i < 5; i++) {\n    // Código\n}",
            "Inicialización crea el contador; condición determina si continúa; actualización modifica el contador.",
            "for es útil cuando necesitas controlar cuántas repeticiones se realizan.",
            "for (let i = 1; i <= 5; i++) {\n    console.log(i);\n}",
            "Crear una condición que nunca termine.",
            "Comprobar que el contador avance correctamente."
        ),

        crearConceptoJS(
            "while",
            "Ciclo while",
            "Repite un bloque de código mientras una condición sea verdadera.",
            "Sirve para repetir instrucciones cuando no sabes exactamente cuántas veces ocurrirán.",
            "Evalúa la condición antes de ejecutar cada repetición.",
            "while (condicion) {\n    // Código\n}",
            "Necesita una condición que eventualmente pueda dejar de cumplirse.",
            "while comprueba la condición antes de ejecutar; do...while lo hace después de una primera ejecución.",
            "let numero = 1;\nwhile (numero <= 3) {\n    console.log(numero);\n    numero++;\n}",
            "Olvidar actualizar la variable que controla el ciclo.",
            "Asegurarte de que exista una condición de salida."
        ),

        crearConceptoJS(
            "do...while",
            "Ciclo do...while",
            "Ejecuta un bloque de código al menos una vez y después comprueba una condición.",
            "Sirve cuando necesitas que una instrucción se ejecute antes de evaluar la condición.",
            "Primero ejecuta el bloque do y luego evalúa while.",
            "do {\n    // Código\n} while (condicion);",
            "La condición se comprueba al final.",
            "do...while ejecuta al menos una vez; while puede no ejecutarse nunca.",
            "let numero = 1;\ndo {\n    console.log(numero);\n    numero++;\n} while (numero <= 3);",
            "Olvidar el punto y coma después de while.",
            "Utilizarlo cuando la primera ejecución sea necesaria."
        ),

        crearConceptoJS(
            "for...of",
            "Ciclo for...of",
            "Permite recorrer los valores de elementos iterables, como arrays y strings.",
            "Sirve para obtener directamente cada elemento de una colección.",
            "Declara una variable que recibe cada valor durante el recorrido.",
            "for (const elemento of array) {\n    // Código\n}",
            "Funciona con arrays, strings y otros objetos iterables.",
            "for...of recorre valores; for...in recorre nombres de propiedades.",
            "const frutas = [\"Manzana\", \"Pera\", \"Uva\"];\nfor (const fruta of frutas) {\n    console.log(fruta);\n}",
            "Intentar utilizarlo como si recorriera directamente las propiedades de un objeto.",
            "Utilizarlo cuando necesites recorrer los valores de un array."
        )
    ],


    // 11. DOM

    "dom": [

        crearConceptoJS(
            "DOM",
            "Document Object Model",
            "Es una representación del documento HTML que JavaScript puede consultar y modificar.",
            "Sirve para interactuar con los elementos de una página.",
            "El navegador representa el HTML mediante una estructura de objetos.",
            "document;",
            "Permite seleccionar, crear, modificar y eliminar elementos.",
            "HTML define los elementos; el DOM permite interactuar con ellos desde JavaScript.",
            "let titulo = document.getElementById(\"titulo\");",
            "Pensar que el DOM es otro lenguaje.",
            "Comprender la relación entre HTML y JavaScript."
        ),

        crearConceptoJS(
            "getElementById()",
            "Método getElementById()",
            "Busca un elemento HTML utilizando su atributo id.",
            "Sirve para seleccionar un elemento específico.",
            "Recibe el identificador sin el símbolo #.",
            "document.getElementById(\"titulo\");",
            "Recibe un identificador.",
            "getElementById() busca por id; querySelector() permite utilizar selectores CSS.",
            "let titulo = document.getElementById(\"titulo\");\nconsole.log(titulo);",
            "Escribir # antes del id.",
            "Utilizar identificadores únicos."
        ),

        crearConceptoJS(
            "querySelector()",
            "Método querySelector()",
            "Selecciona el primer elemento que coincide con un selector CSS.",
            "Sirve para buscar elementos por clase, id o etiqueta.",
            "Recibe un selector CSS.",
            "document.querySelector(\".titulo\");",
            "# selecciona id; . selecciona clase; una etiqueta selecciona por nombre.",
            "querySelector() devuelve el primero; querySelectorAll() devuelve todos.",
            "let titulo = document.querySelector(\".titulo\");",
            "Olvidar el punto de una clase o el símbolo # de un id.",
            "Utilizar selectores claros."
        ),

        crearConceptoJS(
            "querySelectorAll()",
            "Método querySelectorAll()",
            "Selecciona todos los elementos que coinciden con un selector CSS.",
            "Sirve para trabajar con varios elementos.",
            "Devuelve una NodeList con los resultados.",
            "document.querySelectorAll(\".boton\");",
            "Puede seleccionar clases, ids y etiquetas.",
            "querySelectorAll() devuelve todos; querySelector() devuelve el primero.",
            "let botones = document.querySelectorAll(\"button\");\nconsole.log(botones);",
            "Pensar que devuelve un único elemento.",
            "Comprobar los elementos encontrados."
        ),

        crearConceptoJS(
            "textContent",
            "Propiedad textContent",
            "Permite leer o modificar el texto de un elemento HTML.",
            "Sirve para cambiar el contenido textual de una página.",
            "Se utiliza después del elemento seleccionado.",
            "elemento.textContent = \"Nuevo texto\";",
            "Permite obtener o establecer texto.",
            "textContent trabaja con texto; innerHTML interpreta contenido HTML.",
            "let titulo = document.getElementById(\"titulo\");\ntitulo.textContent = \"Hola Danny\";",
            "Esperar que interprete etiquetas HTML.",
            "Preferirlo cuando solamente necesites insertar texto."
        ),

        crearConceptoJS(
            "innerHTML",
            "Propiedad innerHTML",
            "Permite leer o modificar el contenido HTML de un elemento.",
            "Sirve para insertar estructuras HTML desde JavaScript.",
            "Recibe una cadena que el navegador interpreta como HTML.",
            "elemento.innerHTML = \"<p>Hola</p>\";",
            "Puede contener etiquetas y texto.",
            "innerHTML interpreta etiquetas; textContent inserta texto sin interpretarlo como HTML.",
            "let contenido = document.getElementById(\"contenido\");\ncontenido.innerHTML = \"<p>Hola mundo</p>\";",
            "Insertar contenido de usuarios sin validarlo.",
            "Preferir textContent para texto de usuarios y usar innerHTML solo con contenido confiable."
        ),

        crearConceptoJS(
            "value",
            "Propiedad value",
            "Permite obtener o modificar el valor de elementos de formulario.",
            "Sirve para leer información escrita en inputs.",
            "Se utiliza después de seleccionar el campo.",
            "input.value;",
            "Normalmente devuelve un string.",
            "value obtiene el valor de un formulario; textContent trabaja con el texto de un elemento.",
            "let nombre = document.getElementById(\"nombre\");\nconsole.log(nombre.value);",
            "Olvidar convertir a número cuando sea necesario.",
            "Comprobar que el campo tenga información."
        ),

        crearConceptoJS(
            "createElement()",
            "Método createElement()",
            "Crea un nuevo elemento HTML desde JavaScript.",
            "Sirve para construir contenido dinámico.",
            "Recibe el nombre de la etiqueta que queremos crear.",
            "document.createElement(\"p\");",
            "Puede crear etiquetas como p, div, section o button.",
            "createElement() crea; appendChild() agrega.",
            "let parrafo = document.createElement(\"p\");\nparrafo.textContent = \"Hola Danny\";",
            "Pensar que el elemento aparece automáticamente en la página.",
            "Configurar el elemento antes de insertarlo."
        ),

        crearConceptoJS(
            "appendChild()",
            "Método appendChild()",
            "Agrega un elemento como hijo al final de otro elemento.",
            "Sirve para insertar elementos creados desde JavaScript.",
            "Recibe el nodo que queremos agregar.",
            "contenedor.appendChild(elemento);",
            "Recibe un nodo.",
            "appendChild() agrega un nodo; createElement() crea uno.",
            "let parrafo = document.createElement(\"p\");\nparrafo.textContent = \"Hola Danny\";\ndocument.body.appendChild(parrafo);",
            "Intentar agregar una variable que no contiene un nodo válido.",
            "Crear y configurar el elemento antes de insertarlo."
        ),

        crearConceptoJS(
            "remove()",
            "Método remove()",
            "Elimina un elemento del documento HTML.",
            "Sirve para quitar elementos de una página.",
            "Se utiliza directamente sobre el elemento.",
            "elemento.remove();",
            "No necesita argumentos.",
            "remove() elimina; appendChild() agrega.",
            "let titulo = document.getElementById(\"titulo\");\ntitulo.remove();",
            "Intentar eliminar un elemento que no existe.",
            "Comprobar que el elemento exista."
        ),

        crearConceptoJS(
            "classList",
            "Propiedad classList",
            "Permite consultar y modificar las clases CSS de un elemento.",
            "Sirve para agregar, quitar o alternar clases.",
            "Ofrece métodos como add(), remove(), toggle() y contains().",
            "elemento.classList.add(\"activo\");",
            "add agrega; remove elimina; toggle alterna; contains comprueba.",
            "classList modifica clases CSS; style modifica estilos directamente.",
            "let titulo = document.querySelector(\"h1\");\ntitulo.classList.add(\"activo\");",
            "Escribir el nombre de la clase con un punto.",
            "Preferir clases CSS reutilizables."
        ),

        crearConceptoJS(
            "style",
            "Propiedad style",
            "Permite modificar estilos CSS directamente desde JavaScript.",
            "Sirve para cambiar propiedades visuales.",
            "Se utiliza sobre un elemento y se escribe la propiedad en camelCase.",
            "elemento.style.color = \"green\";",
            "background-color se escribe backgroundColor.",
            "style modifica estilos directamente; classList permite utilizar clases CSS.",
            "let titulo = document.querySelector(\"h1\");\ntitulo.style.color = \"green\";",
            "Escribir nombres CSS con guiones.",
            "Utilizar clases CSS cuando los estilos sean reutilizables."
        )
    ],


    // 12. EVENTOS

    "eventos": [

        crearConceptoJS(
            "addEventListener()",
            "Método addEventListener()",
            "Permite escuchar y reaccionar a eventos de un elemento HTML.",
            "Sirve para detectar clics, escritura, envíos de formularios y otras interacciones.",
            "Recibe el nombre del evento y una función que se ejecuta cuando ocurre.",
            "elemento.addEventListener(\"click\", function() {\n    // Código\n});",
            "Algunos eventos son click, input, change, submit y keydown.",
            "addEventListener() escucha eventos; querySelector() selecciona elementos.",
            "let boton = document.getElementById(\"boton\");\nboton.addEventListener(\"click\", function() {\n    console.log(\"Hiciste clic\");\n});",
            "Escribir incorrectamente el nombre del evento.",
            "Separar la selección del elemento y la lógica del evento."
        ),

        crearConceptoJS(
            "click",
            "Evento click",
            "Ocurre cuando el usuario hace clic sobre un elemento.",
            "Sirve para detectar interacciones con botones y otros elementos.",
            "Se utiliza como primer argumento de addEventListener().",
            "elemento.addEventListener(\"click\", funcion);",
            "Se utiliza frecuentemente con botones.",
            "click detecta un clic; input detecta cambios al escribir.",
            "let boton = document.getElementById(\"boton\");\nboton.addEventListener(\"click\", () => {\n    console.log(\"Botón presionado\");\n});",
            "Olvidar conectar la función al evento.",
            "Utilizar botones HTML para las acciones del usuario."
        ),

        crearConceptoJS(
            "input",
            "Evento input",
            "Se activa cuando cambia el valor de un campo de entrada.",
            "Sirve para detectar lo que un usuario escribe.",
            "Se escucha mediante addEventListener().",
            "input.addEventListener(\"input\", funcion);",
            "Se utiliza con input y textarea.",
            "input se activa durante la escritura; change suele activarse cuando el cambio se confirma.",
            "let campo = document.getElementById(\"nombre\");\ncampo.addEventListener(\"input\", () => {\n    console.log(campo.value);\n});",
            "Confundir el evento input con la propiedad value.",
            "Utilizarlo cuando necesites reaccionar mientras se escribe."
        ),

        crearConceptoJS(
            "submit",
            "Evento submit",
            "Ocurre cuando se intenta enviar un formulario.",
            "Sirve para validar y procesar información.",
            "Se escucha sobre el elemento form.",
            "form.addEventListener(\"submit\", funcion);",
            "Se utiliza con formularios HTML.",
            "submit detecta el envío; click detecta un clic.",
            "let formulario = document.querySelector(\"form\");\nformulario.addEventListener(\"submit\", (evento) => {\n    evento.preventDefault();\n    console.log(\"Formulario enviado\");\n});",
            "Escuchar el evento en el botón en lugar del formulario cuando necesitas controlar el envío completo.",
            "Validar los campos antes de procesar la información."
        ),

        crearConceptoJS(
            "preventDefault()",
            "Método preventDefault()",
            "Evita el comportamiento predeterminado de un evento.",
            "Sirve para controlar acciones como el envío automático de formularios.",
            "Se utiliza sobre el objeto del evento.",
            "evento.preventDefault();",
            "No necesita argumentos.",
            "preventDefault() evita el comportamiento predeterminado; stopPropagation() controla la propagación.",
            "formulario.addEventListener(\"submit\", (evento) => {\n    evento.preventDefault();\n});",
            "Utilizarlo sin recibir el objeto del evento.",
            "Usarlo cuando realmente necesites evitar la acción predeterminada."
        ),

        crearConceptoJS(
            "Objeto event",
            "Objeto event",
            "Contiene información sobre el evento que acaba de ocurrir.",
            "Sirve para conocer detalles de una interacción.",
            "Se recibe como parámetro en la función que escucha el evento.",
            "elemento.addEventListener(\"click\", (evento) => {\n    // Código\n});",
            "Contiene información como el tipo de evento y el elemento relacionado.",
            "event contiene información del evento; target identifica el elemento donde ocurrió.",
            "document.addEventListener(\"click\", (evento) => {\n    console.log(evento.target);\n});",
            "Confundir el objeto event con el elemento HTML.",
            "Consultar sus propiedades según el evento."
        )
    ]

};


/* ==========================================
   ELEMENTOS DEL EXPLORADOR
========================================== */

const listaConceptos = document.getElementById("lista-conceptos");
const mensajeJS = document.getElementById("mensaje-js");
const detalleConcepto = document.getElementById("detalle-concepto");


/* ==========================================
   MOSTRAR UNA CATEGORÍA
========================================== */

function mostrarCategoriaJS(categoriaSeleccionada) {

    listaConceptos.innerHTML = "";
    detalleConcepto.innerHTML = "";

    mensajeJS.textContent =
        "Selecciona un concepto para conocer su explicación.";

    const botonesCategoriasJS = document.querySelectorAll(
        "#javascript .lista-categorias button"
    );

    botonesCategoriasJS.forEach((boton) => {

        boton.classList.remove("active");

        if (boton.dataset.category === categoriaSeleccionada) {
            boton.classList.add("active");
        }

    });

    const conceptos = categoriasJS[categoriaSeleccionada];

    if (!conceptos) {
        mensajeJS.textContent = "No se encontró esta categoría.";
        return;
    }

    conceptos.forEach((concepto) => {

        const boton = document.createElement("button");

        boton.textContent = concepto.nombre;

        boton.addEventListener("click", () => {
            mostrarExplicacionJS(concepto, boton);
        });

        listaConceptos.appendChild(boton);

    });

}


/* ==========================================
   MOSTRAR LA EXPLICACIÓN
========================================== */

function mostrarExplicacionJS(concepto, botonSeleccionado) {

    const botones = listaConceptos.querySelectorAll("button");

    botones.forEach((boton) => {
        boton.classList.remove("active");
    });

    botonSeleccionado.classList.add("active");

    mensajeJS.textContent = "";

    detalleConcepto.innerHTML = `

        <h2>${escaparHTML(concepto.titulo)}</h2>

        <section>
            <h4>¿Qué es?</h4>
            <p>${escaparHTML(concepto.queEs)}</p>
        </section>

        <section>
            <h4>¿Para qué sirve?</h4>
            <p>${escaparHTML(concepto.paraQueSirve)}</p>
        </section>

        <section>
            <h4>¿Cómo funciona?</h4>
            <p>${escaparHTML(concepto.funcionamiento)}</p>
        </section>

        <section>
            <h4>Sintaxis</h4>
            <pre><code>${escaparHTML(concepto.sintaxis)}</code></pre>
        </section>

        <section>
            <h4>Valores y opciones</h4>
            <p>${escaparHTML(concepto.valores)}</p>
        </section>

        <section>
            <h4>¿Por qué utilizarlo y no otro?</h4>
            <p>${escaparHTML(concepto.comparacion)}</p>
        </section>

        <section>
            <h4>Ejemplo práctico</h4>
            <pre><code>${escaparHTML(concepto.ejemplo)}</code></pre>
        </section>

        <section>
            <h4>Errores comunes</h4>
            <p>${escaparHTML(concepto.erroresComunes)}</p>
        </section>

        <section>
            <h4>Buenas prácticas</h4>
            <p>${escaparHTML(concepto.buenasPracticas)}</p>
        </section>

    `;

}


/* ==========================================
   EVENTOS DE LAS CATEGORÍAS
========================================== */

const botonesCategoriasJS = document.querySelectorAll(
    "#javascript .lista-categorias button"
);

botonesCategoriasJS.forEach((boton) => {

    boton.addEventListener("click", () => {

        mostrarCategoriaJS(boton.dataset.category);

    });

});


/* ==========================================
   CATEGORÍA INICIAL
========================================== */

mostrarCategoriaJS("fundamentos-js");