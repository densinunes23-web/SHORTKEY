
"use client";

import { useMemo, useState } from "react";

type Shortcut = {
  keys: string;
  name: string;
  cat: string;
  desc: string;
  icon: string;
};

const base: Shortcut[] = [
  { keys: "WIN + I", name: "Configuración", cat: "Sistema", desc: "Abre la configuración de Windows.", icon: "⚙️" },
  { keys: "WIN + R", name: "Ejecutar", cat: "Sistema", desc: "Abre el cuadro Ejecutar para escribir comandos.", icon: "⌨️" },
  { keys: "WIN + E", name: "Explorador de archivos", cat: "Archivos", desc: "Abre el explorador de archivos.", icon: "📁" },
  { keys: "WIN + L", name: "Bloquear PC", cat: "Sistema", desc: "Bloquea tu computadora.", icon: "🔒" },
  { keys: "WIN + D", name: "Mostrar escritorio", cat: "Ventanas", desc: "Minimiza las ventanas y muestra el escritorio.", icon: "🖥️" },
  { keys: "WIN + TAB", name: "Vista de tareas", cat: "Ventanas", desc: "Muestra las ventanas y escritorios virtuales.", icon: "🪟" },
  { keys: "ALT + TAB", name: "Cambiar ventanas", cat: "Ventanas", desc: "Cambia entre aplicaciones abiertas.", icon: "🔄" },
  { keys: "CTRL + C", name: "Copiar", cat: "Archivos", desc: "Copia el elemento seleccionado.", icon: "📋" },
  { keys: "CTRL + X", name: "Cortar", cat: "Archivos", desc: "Corta el elemento seleccionado.", icon: "✂️" },
  { keys: "CTRL + V", name: "Pegar", cat: "Archivos", desc: "Pega el contenido copiado.", icon: "📥" },
  { keys: "CTRL + Z", name: "Deshacer", cat: "Productividad", desc: "Deshace la última acción.", icon: "↩️" },
  { keys: "CTRL + A", name: "Seleccionar todo", cat: "Productividad", desc: "Selecciona todos los elementos.", icon: "☑️" },
  { keys: "CTRL + SHIFT + ESC", name: "Administrador de tareas", cat: "Sistema", desc: "Abre el administrador de tareas.", icon: "📊" },
  { keys: "WIN + SHIFT + S", name: "Captura de pantalla", cat: "Sistema", desc: "Abre la herramienta de recortes.", icon: "✂️" },
  { keys: "WIN + V", name: "Historial del portapapeles", cat: "Productividad", desc: "Muestra el historial del portapapeles.", icon: "📑" },
  { keys: "WIN + A", name: "Configuración rápida", cat: "Sistema", desc: "Abre los controles rápidos de Windows.", icon: "🎛️" },
  { keys: "WIN + P", name: "Proyectar pantalla", cat: "Sistema", desc: "Permite elegir cómo usar otras pantallas.", icon: "🖥️" },
  { keys: "WIN + CTRL + D", name: "Nuevo escritorio", cat: "Ventanas", desc: "Crea un escritorio virtual.", icon: "➕" },
  { keys: "WIN + CTRL + LEFT", name: "Escritorio anterior", cat: "Ventanas", desc: "Cambia al escritorio virtual anterior.", icon: "⬅️" },
  { keys: "WIN + CTRL + RIGHT", name: "Escritorio siguiente", cat: "Ventanas", desc: "Cambia al escritorio virtual siguiente.", icon: "➡️" },
  { keys: "WIN + M", name: "Minimizar ventanas", cat: "Ventanas", desc: "Minimiza todas las ventanas.", icon: "➖" },
  { keys: "WIN + UP", name: "Maximizar ventana", cat: "Ventanas", desc: "Maximiza la ventana activa.", icon: "⬆️" },
  { keys: "WIN + DOWN", name: "Restaurar ventana", cat: "Ventanas", desc: "Restaura o minimiza la ventana activa.", icon: "⬇️" },
  { keys: "WIN + LEFT", name: "Ajustar izquierda", cat: "Ventanas", desc: "Coloca la ventana a la izquierda.", icon: "◀️" },
  { keys: "WIN + RIGHT", name: "Ajustar derecha", cat: "Ventanas", desc: "Coloca la ventana a la derecha.", icon: "▶️" },
  { keys: "CTRL + SHIFT + N", name: "Nueva carpeta", cat: "Archivos", desc: "Crea una carpeta nueva en el Explorador.", icon: "📂" },
  { keys: "F2", name: "Cambiar nombre", cat: "Archivos", desc: "Permite cambiar el nombre del archivo.", icon: "✏️" },
  { keys: "DELETE", name: "Eliminar", cat: "Archivos", desc: "Envía el elemento seleccionado a la papelera.", icon: "🗑️" },
  { keys: "SHIFT + DELETE", name: "Eliminar permanentemente", cat: "Archivos", desc: "Elimina sin enviar a la papelera.", icon: "❌" },
  { keys: "ALT + F4", name: "Cerrar ventana", cat: "Ventanas", desc: "Cierra la ventana o aplicación activa.", icon: "✖️" },
  { keys: "F5", name: "Actualizar", cat: "Productividad", desc: "Actualiza la ventana activa.", icon: "🔃" },
  { keys: "WIN + G", name: "Xbox Game Bar", cat: "Gaming", desc: "Abre la barra de juegos de Xbox.", icon: "🎮" },
  { keys: "WIN + ALT + R", name: "Grabar pantalla", cat: "Gaming", desc: "Inicia o detiene una grabación con Game Bar.", icon: "⏺️" },
  { keys: "WIN + .", name: "Panel de emojis", cat: "Productividad", desc: "Abre el selector de emojis.", icon: "😀" },
  { keys: "WIN + +", name: "Lupa", cat: "Accesibilidad", desc: "Activa la herramienta Lupa.", icon: "🔍" },
  { keys: "WIN + ESC", name: "Cerrar lupa", cat: "Accesibilidad", desc: "Cierra la herramienta Lupa.", icon: "🔎" },
  { keys: "WIN + PAUSE", name: "Información del sistema", cat: "Sistema", desc: "Abre información del dispositivo.", icon: "💻" },
  { keys: "CTRL + SHIFT + N", name: "Ventana privada", cat: "Navegadores", desc: "En algunos navegadores abre una ventana privada.", icon: "🕶️" },
];

const extra: Shortcut[] = [
  {keys:"WIN + X",name:"Menú de usuario avanzado",cat:"Sistema",desc:"Abre el menú rápido con herramientas administrativas.",icon:"🛠️"},
  {keys:"WIN + S",name:"Buscar en Windows",cat:"Sistema",desc:"Abre la búsqueda de Windows.",icon:"🔎"},
  {keys:"WIN + Q",name:"Buscar",cat:"Sistema",desc:"Abre la búsqueda de Windows en versiones compatibles.",icon:"🔍"},
  {keys:"WIN + B",name:"Área de notificación",cat:"Sistema",desc:"Enfoca los iconos del área de notificación.",icon:"🔔"},
  {keys:"WIN + N",name:"Centro de notificaciones",cat:"Sistema",desc:"Abre el centro de notificaciones y calendario en Windows 11.",icon:"📨"},
  {keys:"WIN + W",name:"Widgets",cat:"Sistema",desc:"Abre el panel de widgets.",icon:"🧩"},
  {keys:"WIN + U",name:"Accesibilidad",cat:"Accesibilidad",desc:"Abre la configuración de accesibilidad.",icon:"♿"},
  {keys:"WIN + H",name:"Escritura por voz",cat:"Accesibilidad",desc:"Inicia la escritura por voz.",icon:"🎙️"},
  {keys:"WIN + K",name:"Conectar dispositivos",cat:"Sistema",desc:"Abre el panel para conectar dispositivos inalámbricos.",icon:"📡"},
  {keys:"WIN + J",name:"Windows Spotlight",cat:"Sistema",desc:"Enfoca sugerencias de Windows Spotlight cuando está disponible.",icon:"✨"},
  {keys:"WIN + T",name:"Aplicaciones de la barra",cat:"Ventanas",desc:"Recorre las aplicaciones de la barra de tareas.",icon:"📌"},
  {keys:"WIN + 1",name:"Primera aplicación",cat:"Ventanas",desc:"Abre o cambia a la primera aplicación anclada.",icon:"1️⃣"},
  {keys:"WIN + 2",name:"Segunda aplicación",cat:"Ventanas",desc:"Abre o cambia a la segunda aplicación anclada.",icon:"2️⃣"},
  {keys:"WIN + 3",name:"Tercera aplicación",cat:"Ventanas",desc:"Abre o cambia a la tercera aplicación anclada.",icon:"3️⃣"},
  {keys:"WIN + 4",name:"Cuarta aplicación",cat:"Ventanas",desc:"Abre o cambia a la cuarta aplicación anclada.",icon:"4️⃣"},
  {keys:"WIN + 5",name:"Quinta aplicación",cat:"Ventanas",desc:"Abre o cambia a la quinta aplicación anclada.",icon:"5️⃣"},
  {keys:"WIN + 6",name:"Sexta aplicación",cat:"Ventanas",desc:"Abre o cambia a la sexta aplicación anclada.",icon:"6️⃣"},
  {keys:"WIN + 7",name:"Séptima aplicación",cat:"Ventanas",desc:"Abre o cambia a la séptima aplicación anclada.",icon:"7️⃣"},
  {keys:"WIN + 8",name:"Octava aplicación",cat:"Ventanas",desc:"Abre o cambia a la octava aplicación anclada.",icon:"8️⃣"},
  {keys:"WIN + 9",name:"Novena aplicación",cat:"Ventanas",desc:"Abre o cambia a la novena aplicación anclada.",icon:"9️⃣"},
  {keys:"WIN + SHIFT + M",name:"Restaurar ventanas",cat:"Ventanas",desc:"Restaura las ventanas minimizadas.",icon:"🪟"},
  {keys:"WIN + HOME",name:"Minimizar otras ventanas",cat:"Ventanas",desc:"Minimiza todas las ventanas excepto la activa.",icon:"🏠"},
  {keys:"WIN + SHIFT + UP",name:"Estirar ventana",cat:"Ventanas",desc:"Estira la ventana activa verticalmente.",icon:"↕️"},
  {keys:"WIN + SHIFT + LEFT",name:"Mover ventana a izquierda",cat:"Ventanas",desc:"Mueve la ventana activa al monitor de la izquierda.",icon:"🖥️"},
  {keys:"WIN + SHIFT + RIGHT",name:"Mover ventana a derecha",cat:"Ventanas",desc:"Mueve la ventana activa al monitor de la derecha.",icon:"🖥️"},
  {keys:"WIN + CTRL + F4",name:"Cerrar escritorio virtual",cat:"Ventanas",desc:"Cierra el escritorio virtual actual.",icon:"❎"},
  {keys:"WIN + ALT + D",name:"Fecha y hora",cat:"Sistema",desc:"Muestra u oculta la fecha y hora.",icon:"🕒"},
  {keys:"WIN + ALT + B",name:"HDR",cat:"Sistema",desc:"Activa o desactiva HDR en equipos compatibles.",icon:"🌈"},
  {keys:"WIN + CTRL + ENTER",name:"Narrador",cat:"Accesibilidad",desc:"Inicia el Narrador de Windows.",icon:"🗣️"},
  {keys:"WIN + CTRL + O",name:"Teclado en pantalla",cat:"Accesibilidad",desc:"Abre el teclado en pantalla.",icon:"⌨️"},
  {keys:"WIN + CTRL + C",name:"Filtros de color",cat:"Accesibilidad",desc:"Activa o desactiva filtros de color si están configurados.",icon:"🎨"},
  {keys:"WIN + CTRL + SHIFT + B",name:"Reiniciar controlador gráfico",cat:"Sistema",desc:"Intenta reiniciar el controlador gráfico.",icon:"🖥️"},
  {keys:"WIN + F",name:"Centro de opiniones",cat:"Sistema",desc:"Abre el Centro de opiniones de Windows.",icon:"💬"},
  {keys:"WIN + ALT + K",name:"Silenciar micrófono",cat:"Sistema",desc:"Silencia el micrófono en aplicaciones compatibles con esta función.",icon:"🎙️"},
  {keys:"WIN + ALT + UP",name:"Mover ventana arriba",cat:"Ventanas",desc:"Organiza la ventana en diseños compatibles.",icon:"⬆️"},
  {keys:"WIN + ALT + DOWN",name:"Mover ventana abajo",cat:"Ventanas",desc:"Organiza la ventana en diseños compatibles.",icon:"⬇️"},
  {keys:"WIN + SHIFT + LEFT",name:"Mover a otro monitor",cat:"Ventanas",desc:"Envía la ventana activa al monitor izquierdo.",icon:"🖥️"},
  {keys:"WIN + SHIFT + RIGHT",name:"Mover al monitor derecho",cat:"Ventanas",desc:"Envía la ventana activa al monitor derecho.",icon:"🖥️"},

  {keys:"CTRL + N",name:"Nueva ventana",cat:"Archivos",desc:"Abre una ventana nueva en aplicaciones compatibles.",icon:"📄"},
  {keys:"CTRL + O",name:"Abrir archivo",cat:"Archivos",desc:"Abre el cuadro para seleccionar un archivo.",icon:"📂"},
  {keys:"CTRL + S",name:"Guardar",cat:"Productividad",desc:"Guarda el documento actual.",icon:"💾"},
  {keys:"CTRL + SHIFT + S",name:"Guardar como",cat:"Productividad",desc:"Abre la opción Guardar como.",icon:"💾"},
  {keys:"CTRL + P",name:"Imprimir",cat:"Productividad",desc:"Abre el cuadro de impresión.",icon:"🖨️"},
  {keys:"CTRL + F",name:"Buscar texto",cat:"Productividad",desc:"Busca texto dentro del documento o página.",icon:"🔍"},
  {keys:"CTRL + H",name:"Buscar y reemplazar",cat:"Productividad",desc:"Abre buscar y reemplazar en aplicaciones compatibles.",icon:"🔁"},
  {keys:"CTRL + Y",name:"Rehacer",cat:"Productividad",desc:"Repite la última acción deshecha.",icon:"↪️"},
  {keys:"CTRL + B",name:"Texto en negrita",cat:"Productividad",desc:"Aplica negrita en editores compatibles.",icon:"𝐁"},
  {keys:"CTRL + I",name:"Texto en cursiva",cat:"Productividad",desc:"Aplica cursiva en editores compatibles.",icon:"𝑰"},
  {keys:"CTRL + U",name:"Subrayar texto",cat:"Productividad",desc:"Subraya el texto seleccionado.",icon:"U̲"},
  {keys:"CTRL + K",name:"Insertar enlace",cat:"Productividad",desc:"Inserta un enlace en aplicaciones compatibles.",icon:"🔗"},
  {keys:"CTRL + W",name:"Cerrar pestaña",cat:"Navegadores",desc:"Cierra la pestaña o documento activo.",icon:"❌"},
  {keys:"CTRL + T",name:"Nueva pestaña",cat:"Navegadores",desc:"Abre una pestaña nueva.",icon:"➕"},
  {keys:"CTRL + SHIFT + T",name:"Reabrir pestaña",cat:"Navegadores",desc:"Vuelve a abrir la última pestaña cerrada.",icon:"🔄"},
  {keys:"CTRL + TAB",name:"Pestaña siguiente",cat:"Navegadores",desc:"Cambia a la pestaña siguiente.",icon:"➡️"},
  {keys:"CTRL + SHIFT + TAB",name:"Pestaña anterior",cat:"Navegadores",desc:"Cambia a la pestaña anterior.",icon:"⬅️"},
  {keys:"CTRL + 1",name:"Primera pestaña",cat:"Navegadores",desc:"Cambia a la primera pestaña.",icon:"1️⃣"},
  {keys:"CTRL + 2",name:"Segunda pestaña",cat:"Navegadores",desc:"Cambia a la segunda pestaña.",icon:"2️⃣"},
  {keys:"CTRL + 3",name:"Tercera pestaña",cat:"Navegadores",desc:"Cambia a la tercera pestaña.",icon:"3️⃣"},
  {keys:"CTRL + 4",name:"Cuarta pestaña",cat:"Navegadores",desc:"Cambia a la cuarta pestaña.",icon:"4️⃣"},
  {keys:"CTRL + 5",name:"Quinta pestaña",cat:"Navegadores",desc:"Cambia a la quinta pestaña.",icon:"5️⃣"},
  {keys:"CTRL + 6",name:"Sexta pestaña",cat:"Navegadores",desc:"Cambia a la sexta pestaña.",icon:"6️⃣"},
  {keys:"CTRL + 7",name:"Séptima pestaña",cat:"Navegadores",desc:"Cambia a la séptima pestaña.",icon:"7️⃣"},
  {keys:"CTRL + 8",name:"Octava pestaña",cat:"Navegadores",desc:"Cambia a la octava pestaña.",icon:"8️⃣"},
  {keys:"CTRL + 9",name:"Última pestaña",cat:"Navegadores",desc:"Cambia a la última pestaña.",icon:"9️⃣"},
  {keys:"CTRL + L",name:"Barra de direcciones",cat:"Navegadores",desc:"Selecciona la barra de direcciones.",icon:"🌐"},
  {keys:"ALT + LEFT",name:"Página anterior",cat:"Navegadores",desc:"Regresa a la página anterior.",icon:"⬅️"},
  {keys:"ALT + RIGHT",name:"Página siguiente",cat:"Navegadores",desc:"Avanza a la página siguiente.",icon:"➡️"},
  {keys:"CTRL + R",name:"Recargar página",cat:"Navegadores",desc:"Recarga la página actual.",icon:"🔄"},
  {keys:"CTRL + SHIFT + DELETE",name:"Borrar datos de navegación",cat:"Navegadores",desc:"Abre las opciones para borrar datos de navegación.",icon:"🧹"},
  {keys:"CTRL + D",name:"Guardar favorito",cat:"Navegadores",desc:"Guarda la página actual en favoritos.",icon:"⭐"},
  {keys:"CTRL + J",name:"Descargas",cat:"Navegadores",desc:"Abre el historial de descargas del navegador.",icon:"⬇️"},
  {keys:"CTRL + E",name:"Buscar en navegador",cat:"Navegadores",desc:"En navegadores compatibles enfoca la búsqueda.",icon:"🔎"},
  {keys:"CTRL + SHIFT + B",name:"Barra de favoritos",cat:"Navegadores",desc:"Muestra u oculta la barra de favoritos.",icon:"⭐"},
  {keys:"CTRL + PLUS",name:"Aumentar zoom",cat:"Navegadores",desc:"Aumenta el zoom de la página.",icon:"🔎"},
  {keys:"CTRL + MINUS",name:"Reducir zoom",cat:"Navegadores",desc:"Reduce el zoom de la página.",icon:"🔍"},
  {keys:"CTRL + 0",name:"Restablecer zoom",cat:"Navegadores",desc:"Devuelve el zoom al tamaño normal.",icon:"🎯"},
  {keys:"F11",name:"Pantalla completa",cat:"Navegadores",desc:"Activa o desactiva pantalla completa.",icon:"⛶"},
  {keys:"F12",name:"Herramientas de desarrollador",cat:"Navegadores",desc:"Abre las herramientas de desarrollador en navegadores compatibles.",icon:"🧑‍💻"},
  {keys:"SHIFT + ESC",name:"Administrador del navegador",cat:"Navegadores",desc:"Abre el administrador de tareas de Chrome.",icon:"📊"},

  {keys:"ALT + ENTER",name:"Propiedades",cat:"Archivos",desc:"Abre propiedades del elemento seleccionado.",icon:"📋"},
  {keys:"ALT + LEFT",name:"Carpeta anterior",cat:"Archivos",desc:"Regresa a la ubicación anterior del Explorador.",icon:"⬅️"},
  {keys:"ALT + RIGHT",name:"Carpeta siguiente",cat:"Archivos",desc:"Avanza a la ubicación siguiente.",icon:"➡️"},
  {keys:"ALT + UP",name:"Carpeta superior",cat:"Archivos",desc:"Sube un nivel en la estructura de carpetas.",icon:"⬆️"},
  {keys:"CTRL + SHIFT + E",name:"Expandir navegación",cat:"Archivos",desc:"Expande las carpetas de navegación del Explorador.",icon:"📂"},
  {keys:"CTRL + MOUSE WHEEL",name:"Cambiar tamaño de iconos",cat:"Archivos",desc:"Cambia el tamaño de los iconos en el Explorador.",icon:"🔎"},
  {keys:"CTRL + F",name:"Buscar en carpeta",cat:"Archivos",desc:"Busca archivos dentro de la ubicación actual.",icon:"🔍"},
  {keys:"CTRL + N",name:"Nueva ventana del Explorador",cat:"Archivos",desc:"Abre otra ventana del Explorador.",icon:"📁"},
  {keys:"ALT + P",name:"Panel de vista previa",cat:"Archivos",desc:"Muestra u oculta el panel de vista previa.",icon:"👁️"},
  {keys:"ALT + SHIFT + P",name:"Panel de detalles",cat:"Archivos",desc:"Muestra detalles del archivo seleccionado.",icon:"ℹ️"},
  {keys:"CTRL + SHIFT + 1",name:"Iconos extra grandes",cat:"Archivos",desc:"Cambia a iconos extra grandes en vistas compatibles.",icon:"🗂️"},
  {keys:"CTRL + SHIFT + 2",name:"Iconos grandes",cat:"Archivos",desc:"Cambia a iconos grandes en vistas compatibles.",icon:"🗂️"},
  {keys:"CTRL + SHIFT + 3",name:"Iconos medianos",cat:"Archivos",desc:"Cambia a iconos medianos en vistas compatibles.",icon:"🗂️"},
  {keys:"CTRL + SHIFT + 4",name:"Iconos pequeños",cat:"Archivos",desc:"Cambia a iconos pequeños en vistas compatibles.",icon:"🗂️"},
  {keys:"CTRL + SHIFT + 5",name:"Vista de lista",cat:"Archivos",desc:"Cambia a la vista de lista en el Explorador.",icon:"☷"},
  {keys:"CTRL + SHIFT + 6",name:"Vista de detalles",cat:"Archivos",desc:"Muestra los archivos en vista de detalles.",icon:"📋"},
  {keys:"CTRL + SHIFT + 7",name:"Vista de mosaicos",cat:"Archivos",desc:"Cambia a vista de mosaicos.",icon:"▦"},
  {keys:"CTRL + SHIFT + 8",name:"Vista de contenido",cat:"Archivos",desc:"Cambia a vista de contenido.",icon:"▤"},
  {keys:"SHIFT + F10",name:"Menú contextual",cat:"Archivos",desc:"Abre el menú contextual del elemento seleccionado.",icon:"🖱️"},
  {keys:"CTRL + SHIFT + C",name:"Copiar como ruta",cat:"Archivos",desc:"Copia la ruta del archivo seleccionado en el Explorador.",icon:"📋"},
  {keys:"ALT + D",name:"Seleccionar dirección",cat:"Archivos",desc:"Selecciona la barra de direcciones del Explorador.",icon:"📍"},
  {keys:"CTRL + L",name:"Seleccionar ubicación",cat:"Archivos",desc:"Enfoca la barra de direcciones del Explorador.",icon:"📍"},
  {keys:"F3",name:"Buscar archivo",cat:"Archivos",desc:"Inicia una búsqueda en el Explorador.",icon:"🔎"},
  {keys:"F4",name:"Lista de direcciones",cat:"Archivos",desc:"Muestra la lista de la barra de direcciones.",icon:"📂"},
  {keys:"F6",name:"Cambiar panel",cat:"Archivos",desc:"Recorre los elementos de la ventana.",icon:"🔁"},
  {keys:"BACKSPACE",name:"Volver a carpeta",cat:"Archivos",desc:"Regresa a la ubicación anterior en ciertas vistas.",icon:"⬅️"},

  {keys:"CTRL + HOME",name:"Ir al inicio",cat:"Productividad",desc:"Lleva el cursor al principio del documento.",icon:"⏫"},
  {keys:"CTRL + END",name:"Ir al final",cat:"Productividad",desc:"Lleva el cursor al final del documento.",icon:"⏬"},
  {keys:"HOME",name:"Inicio de línea",cat:"Productividad",desc:"Lleva el cursor al principio de la línea.",icon:"↖️"},
  {keys:"END",name:"Final de línea",cat:"Productividad",desc:"Lleva el cursor al final de la línea.",icon:"↘️"},
  {keys:"CTRL + LEFT",name:"Palabra anterior",cat:"Productividad",desc:"Mueve el cursor una palabra hacia atrás.",icon:"⬅️"},
  {keys:"CTRL + RIGHT",name:"Palabra siguiente",cat:"Productividad",desc:"Mueve el cursor una palabra hacia delante.",icon:"➡️"},
  {keys:"SHIFT + LEFT",name:"Seleccionar izquierda",cat:"Productividad",desc:"Selecciona un carácter hacia la izquierda.",icon:"⬅️"},
  {keys:"SHIFT + RIGHT",name:"Seleccionar derecha",cat:"Productividad",desc:"Selecciona un carácter hacia la derecha.",icon:"➡️"},
  {keys:"CTRL + SHIFT + LEFT",name:"Seleccionar palabra anterior",cat:"Productividad",desc:"Selecciona la palabra anterior.",icon:"⬅️"},
  {keys:"CTRL + SHIFT + RIGHT",name:"Seleccionar palabra siguiente",cat:"Productividad",desc:"Selecciona la palabra siguiente.",icon:"➡️"},
  {keys:"CTRL + BACKSPACE",name:"Borrar palabra anterior",cat:"Productividad",desc:"Elimina la palabra anterior al cursor.",icon:"⌫"},
  {keys:"CTRL + DELETE",name:"Borrar palabra siguiente",cat:"Productividad",desc:"Elimina la palabra siguiente al cursor.",icon:"⌦"},
  {keys:"SHIFT + HOME",name:"Seleccionar hasta inicio",cat:"Productividad",desc:"Selecciona desde el cursor hasta el inicio de la línea.",icon:"↖️"},
  {keys:"SHIFT + END",name:"Seleccionar hasta final",cat:"Productividad",desc:"Selecciona desde el cursor hasta el final de la línea.",icon:"↘️"},
  {keys:"CTRL + SHIFT + HOME",name:"Seleccionar hasta documento inicial",cat:"Productividad",desc:"Selecciona desde el cursor hasta el inicio del documento.",icon:"⏫"},
  {keys:"CTRL + SHIFT + END",name:"Seleccionar hasta documento final",cat:"Productividad",desc:"Selecciona desde el cursor hasta el final del documento.",icon:"⏬"},
  {keys:"PAGE UP",name:"Subir página",cat:"Productividad",desc:"Desplaza la vista una página hacia arriba.",icon:"⬆️"},
  {keys:"PAGE DOWN",name:"Bajar página",cat:"Productividad",desc:"Desplaza la vista una página hacia abajo.",icon:"⬇️"},
  {keys:"CTRL + PAGE UP",name:"Pestaña anterior",cat:"Productividad",desc:"Cambia a la pestaña anterior en aplicaciones compatibles.",icon:"⬅️"},
  {keys:"CTRL + PAGE DOWN",name:"Pestaña siguiente",cat:"Productividad",desc:"Cambia a la pestaña siguiente en aplicaciones compatibles.",icon:"➡️"},
  {keys:"ALT + SHIFT + UP",name:"Mover párrafo arriba",cat:"Productividad",desc:"Mueve un párrafo hacia arriba en editores compatibles.",icon:"⬆️"},
  {keys:"ALT + SHIFT + DOWN",name:"Mover párrafo abajo",cat:"Productividad",desc:"Mueve un párrafo hacia abajo en editores compatibles.",icon:"⬇️"},
  {keys:"CTRL + ENTER",name:"Salto de página",cat:"Productividad",desc:"Inserta un salto de página en editores compatibles.",icon:"📄"},
  {keys:"CTRL + SHIFT + V",name:"Pegar sin formato",cat:"Productividad",desc:"Pega texto sin conservar el formato en aplicaciones compatibles.",icon:"📋"},
  {keys:"CTRL + SPACE",name:"Quitar formato",cat:"Productividad",desc:"Quita el formato de caracteres en editores compatibles.",icon:"🧹"},
  {keys:"ALT + SHIFT + 5",name:"Tachado",cat:"Productividad",desc:"Aplica tachado en aplicaciones compatibles.",icon:"S̶"},
  {keys:"CTRL + SHIFT + >",name:"Aumentar fuente",cat:"Productividad",desc:"Aumenta el tamaño de fuente en editores compatibles.",icon:"🔠"},
  {keys:"CTRL + SHIFT + <",name:"Reducir fuente",cat:"Productividad",desc:"Reduce el tamaño de fuente en editores compatibles.",icon:"🔡"},
  {keys:"CTRL + E",name:"Centrar texto",cat:"Productividad",desc:"Centra el párrafo en editores compatibles.",icon:"↔️"},
  {keys:"CTRL + L",name:"Alinear izquierda",cat:"Productividad",desc:"Alinea el párrafo a la izquierda en editores compatibles.",icon:"⬅️"},
  {keys:"CTRL + R",name:"Alinear derecha",cat:"Productividad",desc:"Alinea el párrafo a la derecha en editores compatibles.",icon:"➡️"},
  {keys:"CTRL + J",name:"Justificar texto",cat:"Productividad",desc:"Justifica el párrafo en editores compatibles.",icon:"☰"},
  {keys:"CTRL + ALT + 1",name:"Título 1",cat:"Productividad",desc:"Aplica el estilo Título 1 en Word.",icon:"H1"},
  {keys:"CTRL + ALT + 2",name:"Título 2",cat:"Productividad",desc:"Aplica el estilo Título 2 en Word.",icon:"H2"},
  {keys:"CTRL + ALT + 3",name:"Título 3",cat:"Productividad",desc:"Aplica el estilo Título 3 en Word.",icon:"H3"},
  {keys:"CTRL + SHIFT + L",name:"Lista con viñetas",cat:"Productividad",desc:"Crea una lista con viñetas en Word.",icon:"☷"},

  {keys:"ALT + SPACE",name:"Menú de ventana",cat:"Ventanas",desc:"Abre el menú de la ventana activa.",icon:"🪟"},
  {keys:"ALT + ESC",name:"Recorrer ventanas",cat:"Ventanas",desc:"Recorre las ventanas en el orden en que se abrieron.",icon:"🔄"},
  {keys:"CTRL + ALT + TAB",name:"Selector de ventanas",cat:"Ventanas",desc:"Muestra el selector de ventanas hasta elegir una.",icon:"🪟"},
  {keys:"ALT + SHIFT + TAB",name:"Ventana anterior",cat:"Ventanas",desc:"Cambia a la ventana anterior.",icon:"⬅️"},
  {keys:"WIN + CTRL + LEFT",name:"Escritorio virtual izquierdo",cat:"Ventanas",desc:"Cambia al escritorio virtual de la izquierda.",icon:"⬅️"},
  {keys:"WIN + CTRL + RIGHT",name:"Escritorio virtual derecho",cat:"Ventanas",desc:"Cambia al escritorio virtual de la derecha.",icon:"➡️"},
  {keys:"WIN + CTRL + F4",name:"Cerrar escritorio actual",cat:"Ventanas",desc:"Cierra el escritorio virtual actual.",icon:"❌"},
  {keys:"WIN + SHIFT + UP",name:"Maximizar verticalmente",cat:"Ventanas",desc:"Estira la ventana activa hasta la parte superior e inferior.",icon:"↕️"},
  {keys:"WIN + SHIFT + LEFT",name:"Ventana al monitor izquierdo",cat:"Ventanas",desc:"Mueve la ventana al monitor izquierdo.",icon:"🖥️"},
  {keys:"WIN + SHIFT + RIGHT",name:"Ventana al monitor derecho",cat:"Ventanas",desc:"Mueve la ventana al monitor derecho.",icon:"🖥️"},

  {keys:"WIN + ALT + PRINT SCREEN",name:"Captura del juego",cat:"Gaming",desc:"Captura una imagen del juego mediante Game Bar.",icon:"📸"},
  {keys:"WIN + ALT + G",name:"Grabar últimos momentos",cat:"Gaming",desc:"Guarda los últimos momentos del juego si la captura está habilitada.",icon:"⏪"},
  {keys:"WIN + ALT + T",name:"Mostrar temporizador",cat:"Gaming",desc:"Muestra u oculta el temporizador de grabación de Game Bar.",icon:"⏱️"},
  {keys:"WIN + ALT + M",name:"Micrófono de grabación",cat:"Gaming",desc:"Activa o desactiva el micrófono durante una grabación compatible.",icon:"🎙️"},
  {keys:"WIN + ALT + PRINT SCREEN",name:"Capturar juego",cat:"Gaming",desc:"Guarda una captura del juego con Xbox Game Bar.",icon:"🎮"},

  {keys:"WIN + CTRL + C",name:"Alternar filtros de color",cat:"Accesibilidad",desc:"Alterna filtros de color cuando están configurados.",icon:"🎨"},
  {keys:"WIN + CTRL + ENTER",name:"Activar Narrador",cat:"Accesibilidad",desc:"Activa el lector de pantalla Narrador.",icon:"🔊"},
  {keys:"WIN + CTRL + O",name:"Teclado virtual",cat:"Accesibilidad",desc:"Abre el teclado en pantalla.",icon:"⌨️"},
  {keys:"WIN + PLUS",name:"Aumentar lupa",cat:"Accesibilidad",desc:"Activa o amplía la vista de la Lupa.",icon:"🔍"},
  {keys:"WIN + MINUS",name:"Reducir lupa",cat:"Accesibilidad",desc:"Reduce el nivel de zoom de la Lupa.",icon:"🔎"},
  {keys:"CTRL + ALT + I",name:"Invertir colores de lupa",cat:"Accesibilidad",desc:"Invierte colores en la Lupa cuando está activa.",icon:"🌗"},

  {keys:"ALT + SHIFT",name:"Cambiar idioma",cat:"Sistema",desc:"Cambia entre idiomas de entrada instalados.",icon:"🌐"},
  {keys:"WIN + SPACE",name:"Cambiar teclado",cat:"Sistema",desc:"Alterna los idiomas y distribuciones de teclado.",icon:"⌨️"},
  {keys:"CTRL + SHIFT",name:"Cambiar método de entrada",cat:"Sistema",desc:"En ciertas configuraciones cambia la distribución de teclado.",icon:"🌐"},
  {keys:"WIN + ALT + SPACE",name:"Cambiar método de entrada",cat:"Sistema",desc:"Atajo utilizado por algunas configuraciones de entrada.",icon:"⌨️"},
  {keys:"CTRL + SHIFT + ESC",name:"Procesos del sistema",cat:"Sistema",desc:"Abre directamente el Administrador de tareas.",icon:"📊"},
  {keys:"WIN + R → CMD",name:"Abrir símbolo del sistema",cat:"Sistema",desc:"Escribe CMD en Ejecutar para abrir la consola.",icon:"💻"},
  {keys:"WIN + R → POWERSHELL",name:"Abrir PowerShell",cat:"Sistema",desc:"Escribe PowerShell en Ejecutar para abrir la terminal.",icon:"⚡"},
  {keys:"WIN + R → MSCONFIG",name:"Configuración del sistema",cat:"Sistema",desc:"Abre la herramienta de configuración del sistema.",icon:"🛠️"},
  {keys:"WIN + R → DEVmgmt.msc",name:"Administrador de dispositivos",cat:"Sistema",desc:"Abre el Administrador de dispositivos desde Ejecutar.",icon:"🔧"},
  {keys:"WIN + R → DISKMGMT.msc",name:"Administración de discos",cat:"Sistema",desc:"Abre la administración de discos desde Ejecutar.",icon:"💽"},
  {keys:"WIN + R → SERVICES.msc",name:"Servicios de Windows",cat:"Sistema",desc:"Abre la consola de servicios de Windows.",icon:"⚙️"},
  {keys:"WIN + R → EVENTVWR",name:"Visor de eventos",cat:"Sistema",desc:"Abre el visor de eventos de Windows.",icon:"📋"},
  {keys:"WIN + R → REGEDIT",name:"Editor del registro",cat:"Sistema",desc:"Abre el Editor del Registro. Modifica con cuidado.",icon:"🧩"},
  {keys:"WIN + R → DXDIAG",name:"Diagnóstico DirectX",cat:"Sistema",desc:"Muestra información de DirectX y del hardware.",icon:"🎮"},
  {keys:"WIN + R → CONTROL",name:"Panel de control",cat:"Sistema",desc:"Abre el Panel de control clásico.",icon:"🎛️"},
  {keys:"WIN + R → TASKMGR",name:"Administrador de tareas",cat:"Sistema",desc:"Abre el Administrador de tareas desde Ejecutar.",icon:"📊"},
  {keys:"WIN + R → TEMP",name:"Carpeta temporal",cat:"Sistema",desc:"Abre la carpeta temporal del usuario.",icon:"🗑️"},
  {keys:"WIN + R → %TEMP%",name:"Archivos temporales",cat:"Sistema",desc:"Abre los archivos temporales del usuario.",icon:"🧹"},
  {keys:"WIN + R → APPDATA",name:"Datos de aplicaciones",cat:"Sistema",desc:"Abre la carpeta AppData del usuario.",icon:"📁"},
  {keys:"WIN + R → CMD /K IPCONFIG",name:"Ver configuración IP",cat:"Red",desc:"Muestra la configuración de red en la consola.",icon:"🌐"},
  {keys:"WIN + R → NCPA.CPL",name:"Conexiones de red",cat:"Red",desc:"Abre las conexiones de red.",icon:"📡"},
  {keys:"WIN + R → FIREWALL.CPL",name:"Firewall de Windows",cat:"Red",desc:"Abre la configuración del firewall.",icon:"🛡️"},
  {keys:"WIN + R → INETCPL.CPL",name:"Opciones de Internet",cat:"Red",desc:"Abre las opciones clásicas de Internet.",icon:"🌍"},
  {keys:"WIN + R → MRT",name:"Herramienta de eliminación",cat:"Sistema",desc:"Abre la herramienta de eliminación de software malintencionado.",icon:"🛡️"},
  {keys:"WIN + R → CLEANMGR",name:"Liberador de espacio",cat:"Sistema",desc:"Abre el liberador de espacio en disco.",icon:"🧹"},
  {keys:"WIN + R → CHARMAP",name:"Mapa de caracteres",cat:"Productividad",desc:"Abre el mapa de caracteres de Windows.",icon:"🔤"},
  {keys:"WIN + R → OSK",name:"Teclado en pantalla",cat:"Accesibilidad",desc:"Abre el teclado en pantalla.",icon:"⌨️"},
  {keys:"WIN + R → MAGNIFY",name:"Lupa de Windows",cat:"Accesibilidad",desc:"Abre la herramienta Lupa.",icon:"🔍"},
  {keys:"WIN + R → NOTEPAD",name:"Bloc de notas",cat:"Productividad",desc:"Abre el Bloc de notas.",icon:"📝"},
  {keys:"WIN + R → CALC",name:"Calculadora",cat:"Productividad",desc:"Abre la calculadora de Windows.",icon:"🧮"},
  {keys:"WIN + R → EXPLORER",name:"Explorador",cat:"Archivos",desc:"Abre el Explorador de archivos.",icon:"📁"},

  {keys:"CTRL + SHIFT + S",name:"Guardar imagen como",cat:"Productividad",desc:"Abre Guardar como en aplicaciones compatibles.",icon:"💾"},
  {keys:"CTRL + ALT + DELETE",name:"Pantalla de seguridad",cat:"Sistema",desc:"Abre las opciones de seguridad de Windows.",icon:"🔐"},
  {keys:"ALT + PRINT SCREEN",name:"Captura de ventana",cat:"Sistema",desc:"Copia una captura de la ventana activa al portapapeles.",icon:"📸"},
  {keys:"PRINT SCREEN",name:"Captura de pantalla",cat:"Sistema",desc:"Realiza una captura según la configuración de Windows.",icon:"📷"},
  {keys:"CTRL + PRINT SCREEN",name:"Copiar captura",cat:"Sistema",desc:"En algunas aplicaciones copia la captura al portapapeles.",icon:"📋"},
  {keys:"WIN + PRINT SCREEN",name:"Guardar captura",cat:"Sistema",desc:"Guarda una captura de pantalla en Imágenes.",icon:"📸"},
  {keys:"SHIFT + F10",name:"Menú contextual",cat:"Productividad",desc:"Abre el menú contextual del elemento seleccionado.",icon:"🖱️"},
  {keys:"ALT + F10",name:"Menú de aplicación",cat:"Productividad",desc:"En algunas aplicaciones abre opciones del menú.",icon:"📋"},
  {keys:"CTRL + SHIFT + F",name:"Búsqueda avanzada",cat:"Productividad",desc:"Abre búsqueda avanzada en aplicaciones compatibles.",icon:"🔍"},
  {keys:"CTRL + SHIFT + P",name:"Imprimir configuración",cat:"Productividad",desc:"Abre opciones de impresión en aplicaciones compatibles.",icon:"🖨️"},

  {keys:"CTRL + ALT + V",name:"Pegado especial",cat:"Productividad",desc:"Abre las opciones de pegado especial en aplicaciones compatibles.",icon:"📋"},
  {keys:"CTRL + SHIFT + 8",name:"Mostrar marcas",cat:"Productividad",desc:"Muestra marcas de formato en Word.",icon:"¶"},
  {keys:"CTRL + ALT + M",name:"Nuevo comentario",cat:"Productividad",desc:"Inserta un comentario en Word.",icon:"💬"},
  {keys:"CTRL + SHIFT + M",name:"Reducir sangría",cat:"Productividad",desc:"Reduce la sangría en Word.",icon:"↩️"},
  {keys:"CTRL + M",name:"Aumentar sangría",cat:"Productividad",desc:"Aumenta la sangría en Word.",icon:"↪️"},
  {keys:"CTRL + SHIFT + N",name:"Estilo normal",cat:"Productividad",desc:"Aplica el estilo Normal en Word.",icon:"📄"},
  {keys:"CTRL + ALT + 0",name:"Estilo de texto",cat:"Productividad",desc:"Aplica el estilo de texto normal en Word.",icon:"📝"},
  {keys:"CTRL + SHIFT + C",name:"Copiar formato",cat:"Productividad",desc:"Copia el formato en Word.",icon:"🖌️"},
  {keys:"CTRL + SHIFT + V",name:"Pegar formato",cat:"Productividad",desc:"Pega el formato copiado en Word.",icon:"🖌️"},
  {keys:"F7",name:"Revisión ortográfica",cat:"Productividad",desc:"Inicia la revisión ortográfica en aplicaciones compatibles.",icon:"📝"},
  {keys:"SHIFT + F7",name:"Sinónimos",cat:"Productividad",desc:"Abre el diccionario de sinónimos en Word.",icon:"📚"},
  {keys:"CTRL + F2",name:"Vista previa de impresión",cat:"Productividad",desc:"Abre la vista previa de impresión en Word.",icon:"🖨️"},
  {keys:"ALT + CTRL + S",name:"Dividir documento",cat:"Productividad",desc:"Divide la ventana del documento en Word.",icon:"🪟"},
  {keys:"CTRL + ALT + PAGE UP",name:"Página anterior",cat:"Productividad",desc:"Navega entre páginas en aplicaciones compatibles.",icon:"⬆️"},
  {keys:"CTRL + ALT + PAGE DOWN",name:"Página siguiente",cat:"Productividad",desc:"Navega entre páginas en aplicaciones compatibles.",icon:"⬇️"},

  {keys:"CTRL + SHIFT + K",name:"Insertar hipervínculo",cat:"Productividad",desc:"Abre la inserción de hipervínculos en aplicaciones compatibles.",icon:"🔗"},
  {keys:"CTRL + SHIFT + F",name:"Cambiar fuente",cat:"Productividad",desc:"Abre opciones de fuente en Word.",icon:"🔠"},
  {keys:"CTRL + SHIFT + P",name:"Tamaño de fuente",cat:"Productividad",desc:"Permite cambiar el tamaño de fuente en Word.",icon:"🔡"},
  {keys:"ALT + SHIFT + D",name:"Insertar fecha",cat:"Productividad",desc:"Inserta la fecha actual en Word.",icon:"📅"},
  {keys:"ALT + SHIFT + T",name:"Insertar hora",cat:"Productividad",desc:"Inserta la hora actual en Word.",icon:"🕒"},
  {keys:"CTRL + ALT + F",name:"Nota al pie",cat:"Productividad",desc:"Inserta una nota al pie en Word.",icon:"📑"},
  {keys:"CTRL + ALT + D",name:"Nota al final",cat:"Productividad",desc:"Inserta una nota al final en Word.",icon:"📑"},
  {keys:"ALT + SHIFT + 1",name:"Nivel de esquema 1",cat:"Productividad",desc:"Aplica nivel de esquema 1 en Word.",icon:"1️⃣"},
  {keys:"ALT + SHIFT + 2",name:"Nivel de esquema 2",cat:"Productividad",desc:"Aplica nivel de esquema 2 en Word.",icon:"2️⃣"},
  {keys:"ALT + SHIFT + 3",name:"Nivel de esquema 3",cat:"Productividad",desc:"Aplica nivel de esquema 3 en Word.",icon:"3️⃣"},

  {keys:"CTRL + SHIFT + N",name:"Nueva ventana privada",cat:"Navegadores",desc:"Abre una ventana privada o incógnito en navegadores compatibles.",icon:"🕶️"},
  {keys:"CTRL + SHIFT + J",name:"Consola del navegador",cat:"Navegadores",desc:"Abre la consola de desarrollador en algunos navegadores.",icon:"💻"},
  {keys:"CTRL + SHIFT + I",name:"Inspeccionar página",cat:"Navegadores",desc:"Abre las herramientas de desarrollador.",icon:"🔧"},
  {keys:"CTRL + SHIFT + C",name:"Seleccionar elemento web",cat:"Navegadores",desc:"Activa el selector de elementos en herramientas de desarrollador.",icon:"🎯"},
  {keys:"CTRL + SHIFT + M",name:"Vista móvil",cat:"Navegadores",desc:"Activa la vista adaptable en herramientas de desarrollador.",icon:"📱"},
  {keys:"CTRL + SHIFT + O",name:"Administrador de favoritos",cat:"Navegadores",desc:"Abre el administrador de marcadores en Chrome.",icon:"⭐"},
  {keys:"CTRL + SHIFT + A",name:"Buscar pestañas",cat:"Navegadores",desc:"Busca entre las pestañas abiertas en navegadores compatibles.",icon:"🔎"},
  {keys:"ALT + HOME",name:"Página de inicio",cat:"Navegadores",desc:"Abre la página de inicio del navegador.",icon:"🏠"},
  {keys:"CTRL + ENTER",name:"Completar dirección",cat:"Navegadores",desc:"Completa una dirección web en algunos navegadores.",icon:"🌐"},
  {keys:"SPACE",name:"Desplazar página",cat:"Navegadores",desc:"Desplaza una página hacia abajo.",icon:"⬇️"},
  {keys:"SHIFT + SPACE",name:"Desplazar hacia arriba",cat:"Navegadores",desc:"Desplaza una página hacia arriba.",icon:"⬆️"},
  {keys:"HOME",name:"Principio de página",cat:"Navegadores",desc:"Va al principio de la página.",icon:"⏫"},
  {keys:"END",name:"Final de página",cat:"Navegadores",desc:"Va al final de la página.",icon:"⏬"},
  {keys:"ESC",name:"Detener carga",cat:"Navegadores",desc:"Detiene la carga de una página.",icon:"⏹️"},
  {keys:"CTRL + SHIFT + N",name:"Incógnito",cat:"Navegadores",desc:"Abre navegación privada en Chrome y otros navegadores compatibles.",icon:"🥷"},

  {keys:"F1",name:"Ayuda",cat:"Sistema",desc:"Abre la ayuda de la aplicación activa cuando está disponible.",icon:"❔"},
  {keys:"F4",name:"Cerrar lista desplegable",cat:"Productividad",desc:"Cierra listas desplegables en aplicaciones compatibles.",icon:"🔽"},
  {keys:"F6",name:"Cambiar área",cat:"Productividad",desc:"Cambia el foco entre áreas de una ventana.",icon:"🔁"},
  {keys:"F10",name:"Activar barra de menús",cat:"Productividad",desc:"Activa la barra de menús de la aplicación.",icon:"📋"},
  {keys:"SHIFT + F10",name:"Menú contextual",cat:"Productividad",desc:"Muestra el menú contextual del elemento seleccionado.",icon:"🖱️"},
  {keys:"CTRL + ESC",name:"Abrir Inicio",cat:"Sistema",desc:"Abre el menú Inicio de Windows.",icon:"🪟"},
  {keys:"ALT + ESC",name:"Cambiar aplicación",cat:"Ventanas",desc:"Recorre las aplicaciones abiertas.",icon:"🔄"},
  {keys:"ALT + SPACE",name:"Opciones de ventana",cat:"Ventanas",desc:"Abre el menú de la ventana actual.",icon:"🪟"},
  {keys:"CTRL + SHIFT + ESC",name:"Abrir procesos",cat:"Sistema",desc:"Abre el Administrador de tareas.",icon:"📊"},
  {keys:"WIN + SHIFT + S",name:"Recortes",cat:"Sistema",desc:"Permite seleccionar una zona de la pantalla para capturar.",icon:"✂️"},

  {keys:"CTRL + ALT + DELETE",name:"Opciones de inicio",cat:"Sistema",desc:"Abre las opciones de seguridad y sesión.",icon:"🔐"},
  {keys:"WIN + L",name:"Bloquear sesión",cat:"Sistema",desc:"Bloquea la sesión de Windows.",icon:"🔒"},
  {keys:"WIN + U",name:"Centro de accesibilidad",cat:"Accesibilidad",desc:"Abre las opciones de accesibilidad.",icon:"♿"},
  {keys:"WIN + H",name:"Dictado",cat:"Accesibilidad",desc:"Permite dictar texto mediante el micrófono.",icon:"🎤"},
  {keys:"WIN + .",name:"Emojis y símbolos",cat:"Productividad",desc:"Abre emojis, símbolos y kaomojis.",icon:"😀"},
  {keys:"WIN + ;",name:"Emojis",cat:"Productividad",desc:"Abre el panel de emojis en Windows.",icon:"😎"},
  {keys:"WIN + ,",name:"Vista rápida del escritorio",cat:"Ventanas",desc:"Muestra temporalmente el escritorio mientras se mantiene pulsado.",icon:"🖥️"},
  {keys:"WIN + SHIFT + ENTER",name:"Abrir aplicación en pantalla completa",cat:"Ventanas",desc:"En aplicaciones compatibles intenta abrir la aplicación a pantalla completa.",icon:"⛶"},
  {keys:"WIN + ALT + D",name:"Calendario",cat:"Sistema",desc:"Muestra el calendario y la hora.",icon:"📅"},
  {keys:"WIN + B",name:"Iconos de bandeja",cat:"Sistema",desc:"Enfoca el área de notificación.",icon:"🔔"}
];

const shortcuts: Shortcut[] = [...base, ...extra];

const categories = [
  "Todos",
  "Sistema",
  "Ventanas",
  "Archivos",
  "Productividad",
  "Navegadores",
  "Gaming",
  "Accesibilidad",
  "Red"
];

function WindowsSimulation({ item }: { item: Shortcut }) {
  const [copied, setCopied] = useState(false);
  const [runText, setRunText] = useState("ms-settings:");

  if (item.keys === "WIN + I") return (
    <div className="sim-window">
      <div className="sim-top">⚙️ Configuración <span>— □ ×</span></div>
      <div className="settings-sim">
        <div className="sim-sidebar">
          <b>Configuración</b>
          <p>🏠 Inicio</p><p>🖥️ Sistema</p><p>📶 Bluetooth y dispositivos</p><p>🌐 Red e Internet</p><p>🎨 Personalización</p><p>🔄 Windows Update</p>
        </div>
        <div className="sim-main"><h2>Sistema</h2><p>Configura tu dispositivo Windows</p>
          {["Pantalla", "Sonido", "Notificaciones", "Energía y batería"].map(x => <div className="sim-setting" key={x}>🖥️ {x} <span>›</span></div>)}
        </div>
      </div>
    </div>
  );

  if (item.keys === "WIN + R") return (
    <div className="sim-window">
      <div className="sim-top">Ejecutar <span>×</span></div>
      <div className="run-sim"><div className="run-icon">🪟</div><div><b>Escribe el nombre de un programa</b><p>Windows abrirá el programa, carpeta o documento que escribas.</p></div></div>
      <input className="run-input" value={runText} onChange={e => setRunText(e.target.value)} />
      <div className="run-buttons">
        <button onClick={() => setRunText("notepad")}>Bloc de notas</button>
        <button onClick={() => setRunText("cmd")}>CMD</button>
        <button onClick={() => setRunText("calc")}>Calculadora</button>
      </div>
    </div>
  );

  if (item.keys === "WIN + E") return (
    <div className="sim-window">
      <div className="sim-top">📁 Explorador de archivos <span>— □ ×</span></div>
      <div className="explorer-sim"><aside>🏠 Inicio<p>🖥️ Escritorio</p><p>📥 Descargas</p><p>📄 Documentos</p><p>🖼️ Imágenes</p><p>🎵 Música</p></aside>
        <main><b>Acceso rápido</b><div className="folder-grid">{["Escritorio","Descargas","Documentos","Imágenes","Música","Vídeos"].map(x=><div key={x}>📁<br/>{x}</div>)}</div></main>
      </div>
    </div>
  );

  if (item.keys === "ALT + TAB" || item.keys === "WIN + TAB") return (
    <div className="alt-sim"><div className="alt-label">Vista de tareas</div><div className="alt-cards"><div>🌐<b>Navegador</b></div><div className="active-card">📁<b>Explorador</b></div><div>⚙️<b>Configuración</b></div></div><p>Selecciona una ventana para cambiar a ella</p></div>
  );

  if (item.keys === "CTRL + SHIFT + ESC") return (
    <div className="sim-window"><div className="sim-top">📊 Administrador de tareas <span>— □ ×</span></div><div className="task-sim"><aside>⚙ Procesos<p>📈 Rendimiento</p><p>🚀 Aplicaciones</p><p>👤 Usuarios</p></aside><main><h3>Procesos</h3>{[["Google Chrome","12%","1,240 MB"],["Windows Explorer","2%","180 MB"],["System","1%","120 MB"],["Visual Studio Code","8%","650 MB"]].map(x=><div className="process" key={x[0]}><b>{x[0]}</b><span>{x[1]}</span><span>{x[2]}</span></div>)}</main></div></div>
  );

  if (item.keys === "WIN + L") return <div className="lock-sim"><div>🌙</div><h1>8:45</h1><h2>Windows está bloqueado</h2><p>🔒 Esta PC está bloqueada</p><small>Presiona cualquier tecla para continuar</small></div>;

  if (item.keys === "WIN + SHIFT + S" || item.keys === "PRINT SCREEN" || item.keys === "WIN + PRINT SCREEN" || item.keys === "ALT + PRINT SCREEN") return <div className="capture-sim"><div className="capture-toolbar">▣　▱　✂️　⏺️</div><div className="capture-area"><div className="capture-cross">＋</div><h3>Herramienta Recortes</h3><p>Selecciona un área para capturar</p></div></div>;

  if (item.keys === "WIN + V") return <div className="sim-window"><div className="sim-top">📋 Historial del portapapeles</div><div className="clipboard-sim"><b>Recientes</b><div>Texto copiado recientemente</div><div>🌐 https://windows.com</div><div>📋 SHORTKEY - Master your keyboard</div></div></div>;

  if (item.keys === "WIN + G" || item.keys === "WIN + ALT + R") return <div className="game-sim"><div className="game-widget">🎮 XBOX GAME BAR</div><div className="game-panels"><div>🎧 Audio<br/><b>Dispositivo predeterminado</b></div><div>📊 Rendimiento<br/><b>CPU 12% · GPU 8%</b></div><div>⏺️ Capturar<br/><b>Grabar últimos momentos</b></div></div></div>;

  if (item.cat === "Archivos" || ["CTRL + C","CTRL + X","CTRL + V","DELETE","SHIFT + DELETE","F2"].includes(item.keys)) return (
    <div className="file-sim">
      <div className="file-card" onClick={() => setCopied(!copied)}>
        <span>📄</span><b>{copied ? "Documento seleccionado" : "Documento.txt"}</b>
      </div>
      <div className="file-action">
        {item.keys === "CTRL + C" ? "📋 Archivo copiado" :
         item.keys === "CTRL + X" ? "✂️ Archivo cortado" :
         item.keys === "CTRL + V" ? "📥 Archivo pegado" :
         item.keys === "DELETE" ? "🗑️ Archivo enviado a la papelera" :
         item.keys === "SHIFT + DELETE" ? "❌ Eliminación permanente" :
         item.keys === "F2" ? "✏️ Cambiar nombre del archivo" :
         item.keys.includes("CTRL + SHIFT + N") ? "📁 Nueva carpeta creada" : item.desc}
      </div>
      <button onClick={() => setCopied(!copied)}>Probar acción</button>
    </div>
  );

  return (
    <div className="generic-sim">
      <div className="generic-icon">{item.icon}</div>
      <h2>{item.name}</h2>
      <p>{item.desc}</p>
      <div className="generic-keys">{item.keys.split(" + ").map((k,i)=><span key={i}>{k}</span>)}</div>
      <p className="sim-hint">Esta es una representación visual de la acción del atajo. Algunas combinaciones dependen de la aplicación o configuración de Windows.</p>
    </div>
  );
}

export default function Home() {
  const [view, setView] = useState<"home" | "library">("home");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Todos");
  const [active, setActive] = useState(0);

  const filtered = useMemo(() => shortcuts.filter(s =>
    (category === "Todos" || s.cat === category) &&
    `${s.keys} ${s.name} ${s.desc}`.toLowerCase().includes(search.toLowerCase())
  ), [category, search]);

  const selected = filtered[active];

  return (
    <main className="shortkey">
      <div className="snow">{Array.from({length:35},(_,i)=><span key={i} style={{left:`${(i*37)%100}%`,animationDelay:`${(i%9)*-1.7}s`,animationDuration:`${9+(i%8)}s`}}>{["⌘","⌥","CTRL","WIN","SHIFT","＋"][i%6]}</span>)}</div>
      <header className="header">
        <div className="brand"><span>⌨</span> SHORTKEY<span className="brand-dot">.</span></div>
        <div className="header-right">MASTER YOUR KEYBOARD <span>● ONLINE</span></div>
      </header>

      {view === "home" ? (
        <section className="hero">
          <div className="hero-tag">✦ WINDOWS SHORTCUTS EXPERIENCE</div>
          <div className="santa">🎅</div>
          <h1>MASTER YOUR<br/><span>KEYBOARD.</span></h1>
          <p>Descubre los atajos que transforman tu manera de usar Windows.</p>
          <div className="win-key"><span>⊞</span><b>WIN</b><i>+</i><b>R</b></div>
          <button className="explore" onClick={()=>setView("library")}>EXPLORAR ATAJOS <span>→</span></button>
          <div className="hero-bottom">MENOS CLICS. MÁS VELOCIDAD. <span>SHORTKEY 2026</span></div>
        </section>
      ) : (
        <section className="library">
          <div className="library-heading">
            <div><span className="hero-tag">✦ BIBLIOTECA DE ATAJOS</span><h1>DOMINA <span>WINDOWS.</span></h1><p>Explora, aprende y prueba tus combinaciones de teclas.</p></div>
            <button className="back" onClick={()=>setView("home")}>← INICIO</button>
          </div>

          <div className="library-stats">
            <b>{shortcuts.length} ATAJOS</b>
            <span>SIMULACIONES INTERACTIVAS</span>
          </div>

          <input className="search" placeholder="⌕  Buscar atajo, función o tecla..." value={search} onChange={e=>{setSearch(e.target.value);setActive(0)}}/>

          <div className="filters">{categories.map(c=><button key={c} className={category===c?"chosen":""} onClick={()=>{setCategory(c);setActive(0)}}>{c}</button>)}</div>

          <div className="library-layout">
            <div className="shortcut-grid">
              {filtered.map((s,i)=><button key={`${s.keys}-${s.name}-${i}`} className={`shortcut-card ${selected===s?"selected":""}`} onClick={()=>setActive(i)}>
                <div className="card-top"><span>{s.icon}</span><small>{s.cat}</small></div>
                <h3>{s.name}</h3>
                <div className="key-row">{s.keys.split(" + ").map((k,j)=><kbd key={j}>{k}</kbd>)}</div>
                <p>{s.desc}</p>
              </button>)}
              {filtered.length===0&&<div className="empty">No encontramos ese atajo. Prueba otra búsqueda.</div>}
            </div>

            {selected&&<aside className="demo-panel">
              <div className="demo-heading">
                <div><span>SIMULACIÓN EN VIVO</span><h2>{selected.name}</h2></div>
                <span className="live">● LIVE</span>
              </div>
              <div className="demo-screen"><WindowsSimulation item={selected}/></div>
              <div className="demo-description">
                <small>¿QUÉ HACE ESTE ATAJO?</small>
                <p>{selected.desc}</p>
                <div className="demo-key-row">{selected.keys.split(" + ").map((k,i)=><kbd key={i}>{k}</kbd>)}</div>
              </div>
            </aside>}
          </div>
        </section>
      )}

      <footer>SHORTKEY<span>.</span> <small>APRENDE LOS ATAJOS. DOMINA TU PC.</small></footer>

      <style jsx global>{`
        *{box-sizing:border-box}
        body{margin:0;background:#05070d;color:#f5f7ff;font-family:Arial,Helvetica,sans-serif}
        .shortkey{min-height:100vh;background:radial-gradient(ellipse at 12% 20%,#27101d 0,transparent 38%),radial-gradient(ellipse at 85% 65%,#071d36 0,transparent 40%),#05070d;position:relative;overflow:hidden;padding:0 5%;color:#f5f7ff}
        .header{height:82px;border-bottom:1px solid #ffffff17;display:flex;align-items:center;justify-content:space-between;position:relative;z-index:2}
        .brand{font-weight:1000;font-size:23px;letter-spacing:2px}
        .brand>span:first-child{color:#ff334f;margin-right:10px}
        .brand-dot,footer>span{color:#ff334f}
        .header-right{font-size:10px;letter-spacing:2px;color:#a5aabd}
        .header-right span{color:#53e6ae;margin-left:20px}
        .hero{min-height:calc(100vh - 130px);display:flex;align-items:center;justify-content:center;flex-direction:column;text-align:center;position:relative;z-index:1;padding:50px 0}
        .hero-tag{font-size:11px;color:#ff526b;letter-spacing:3px;font-weight:bold;border:1px solid #ff334f55;padding:10px 15px;border-radius:30px;background:#ff334f0c}
        .santa{font-size:95px;margin:28px 0 0;filter:drop-shadow(0 0 25px #ff334f66);animation:float 3s ease-in-out infinite}
        @keyframes float{50%{transform:translateY(-12px) rotate(3deg)}}
        .hero h1,.library-heading h1{font-size:clamp(44px,8vw,90px);line-height:.95;letter-spacing:-5px;margin:15px 0;font-weight:1000}
        .hero h1 span,.library-heading h1 span{color:#ff334f;text-shadow:0 0 35px #ff334f44}
        .hero>p,.library-heading p{color:#9ba3b7;font-size:16px}
        .win-key{display:flex;align-items:center;gap:15px;margin:24px 0 30px}
        .win-key span{font-size:40px;color:#4e9cff}
        .win-key b{border:1px solid #ffffff35;background:#111827;padding:12px 22px;border-radius:9px;font-size:18px;box-shadow:0 5px 0 #03050a}
        .win-key i{color:#ff435d;font-style:normal}
        .explore{background:linear-gradient(100deg,#ff334f,#df254c);color:white;border:0;padding:17px 28px;border-radius:8px;font-weight:900;letter-spacing:1px;cursor:pointer;box-shadow:0 0 35px #ff334f44}
        .explore span{margin-left:20px;font-size:20px}
        .hero-bottom{position:absolute;bottom:20px;font-size:9px;letter-spacing:3px;color:#6f778a}
        .hero-bottom span{margin-left:35px;color:#4d91e9}
        .snow{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}
        .snow span{position:absolute;top:-50px;color:#6d9bd0;opacity:.23;font-size:12px;font-weight:bold;animation:fall linear infinite}
        @keyframes fall{to{transform:translateY(110vh) rotate(240deg)}}
        .library{position:relative;z-index:1;padding:45px 0 60px}
        .library-heading{display:flex;align-items:center;justify-content:space-between;gap:20px}
        .library-heading h1{font-size:52px;letter-spacing:-3px;margin:18px 0 10px}
        .library-heading p{margin-top:0}
        .back{border:1px solid #ffffff30;background:#111827;color:white;padding:13px 20px;border-radius:8px;cursor:pointer}
        .library-stats{display:flex;justify-content:space-between;color:#8590a8;font-size:10px;letter-spacing:2px;margin:32px 0 12px}
        .library-stats b{color:#ff526b}
        .search{width:100%;padding:17px 20px;background:#101522;border:1px solid #ffffff20;border-radius:10px;color:white;font-size:15px;outline:none}
        .search:focus{border-color:#438df2}
        .filters{display:flex;gap:9px;flex-wrap:wrap;margin:18px 0 25px}
        .filters button{background:#101522;border:1px solid #ffffff18;color:#aeb7c9;padding:10px 15px;border-radius:7px;cursor:pointer}
        .filters button.chosen{background:#ff334f20;border-color:#ff334f;color:#ff667c}
        .library-layout{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(320px,.85fr);gap:22px;align-items:start}
        .shortcut-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
        .shortcut-card{background:linear-gradient(145deg,#111827,#0b101a);border:1px solid #ffffff13;border-radius:11px;padding:17px;text-align:left;color:white;cursor:pointer;transition:.2s;min-width:0}
        .shortcut-card:hover,.shortcut-card.selected{border-color:#ff405c;transform:translateY(-2px);background:#191421}
        .card-top{display:flex;justify-content:space-between;align-items:center}
        .card-top>span{font-size:24px}
        .card-top small{color:#6f9cda;font-size:10px}
        .shortcut-card h3{font-size:15px;margin:13px 0}
        .key-row,.demo-key-row{display:flex;gap:5px;flex-wrap:wrap}
        kbd{font-size:10px;background:#202a3b;border:1px solid #52617a66;color:#e6ecfa;border-radius:5px;padding:6px 8px;font-family:Arial}
        .shortcut-card p{font-size:11px;line-height:1.5;color:#8993a8;margin:12px 0 0}
        .demo-panel{background:#0d121e;border:1px solid #ffffff20;border-radius:12px;overflow:hidden;position:sticky;top:15px}
        .demo-heading{padding:18px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #ffffff15}
        .demo-heading span:first-child{font-size:9px;color:#ff526b;letter-spacing:2px}
        .demo-heading h2{font-size:18px;margin:7px 0 0}
        .live{font-size:10px;color:#56e3aa}
        .demo-screen{min-height:280px;padding:16px;background:radial-gradient(ellipse at center,#17243a,#080c14);display:flex;align-items:center;justify-content:center;overflow:hidden}
        .demo-description{padding:18px;border-top:1px solid #ffffff15}
        .demo-description small{font-size:9px;letter-spacing:2px;color:#7c91b1}
        .demo-description p{font-size:13px;color:#c0c8d8;line-height:1.5}
        .sim-window{width:100%;background:#e9edf4;color:#172033;border-radius:8px;overflow:hidden;font-size:11px;box-shadow:0 15px 40px #0008}
        .sim-top{background:#f7f8fb;padding:12px 14px;font-weight:bold;border-bottom:1px solid #d6dce5}
        .sim-top span{float:right;color:#657084}
        .settings-sim,.explorer-sim,.task-sim{display:flex;min-height:225px}
        .sim-sidebar,.explorer-sim aside,.task-sim aside{width:38%;padding:14px;background:#f4f6fa;line-height:2;color:#344158}
        .sim-main,.explorer-sim main,.task-sim main{flex:1;padding:14px}
        .sim-main h2{font-size:18px}
        .sim-setting{padding:9px;background:white;margin:7px 0;border-radius:5px}
        .sim-setting span{float:right}
        .run-sim{padding:20px;display:flex;gap:12px;align-items:center}
        .run-icon{font-size:34px}
        .run-sim p{color:#647084}
        .run-input{margin:0 20px;width:calc(100% - 40px);padding:10px;border:1px solid #9aa8ba;border-radius:3px;color:#172033;background:white}
        .run-buttons{display:flex;gap:6px;padding:14px 20px}
        .run-buttons button{padding:7px;background:#e1e7f0;border:1px solid #c4ccda;border-radius:4px;color:#172033;cursor:pointer}
        .explorer-sim{min-height:210px}
        .explorer-sim aside{width:32%}
        .folder-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:15px;margin-top:18px}
        .folder-grid div{text-align:center;background:#fff;padding:12px 3px;border-radius:5px;font-size:10px}
        .alt-sim{width:100%;text-align:center;color:white}
        .alt-label{font-size:12px;color:#aab8d0;margin-bottom:20px}
        .alt-cards{display:flex;gap:9px;justify-content:center}
        .alt-cards div{background:#182337;border:1px solid #ffffff22;border-radius:8px;padding:22px 12px;display:flex;flex-direction:column;gap:15px;font-size:27px;min-width:85px}
        .alt-cards b{font-size:10px}
        .alt-cards .active-card{border:2px solid #4a9cff;background:#203657}
        .alt-sim p{color:#91a2bc;font-size:11px;margin-top:20px}
        .task-sim{min-height:225px;background:#fff}
        .task-sim aside{width:30%}
        .task-sim main{color:#172033}
        .task-sim h3{margin:5px 0 14px}
        .process{display:grid;grid-template-columns:1fr 40px 70px;padding:10px 3px;border-bottom:1px solid #e0e4eb;font-size:10px}
        .lock-sim{width:100%;text-align:center;color:white;padding:20px}
        .lock-sim>div{font-size:35px}
        .lock-sim h1{font-size:65px;margin:10px 0}
        .lock-sim h2{font-size:16px;font-weight:400}
        .lock-sim p{margin-top:35px}
        .lock-sim small{color:#93a3bd}
        .capture-sim{width:100%;text-align:center;color:white}
        .capture-toolbar{margin:auto;background:#19263b;border:1px solid #ffffff30;border-radius:10px;padding:14px;width:max-content;font-size:20px}
        .capture-area{margin-top:25px;border:2px dashed #5b9af1;border-radius:8px;padding:30px}
        .capture-cross{font-size:28px;color:#6aa9ff}
        .capture-area p{color:#a9b7cc;font-size:11px}
        .clipboard-sim{padding:18px;color:#172033}
        .clipboard-sim div{background:#fff;padding:12px;margin-top:9px;border-radius:5px}
        .game-sim{width:100%;color:white}
        .game-widget{font-weight:900;letter-spacing:3px;color:#7deca9;margin-bottom:20px}
        .game-panels{display:grid;grid-template-columns:1fr 1fr;gap:10px}
        .game-panels div{background:#18283a;border:1px solid #ffffff20;padding:18px;border-radius:8px;font-size:20px}
        .game-panels b{display:block;font-size:10px;color:#b3c1d6;margin-top:10px}
        .file-sim{text-align:center;color:white}
        .file-card{display:inline-flex;flex-direction:column;gap:8px;padding:18px;background:#17243a;border:1px solid #ffffff22;border-radius:8px;cursor:pointer}
        .file-card span{font-size:42px}
        .file-card b{font-size:11px}
        .file-action{margin:20px 0;color:#91baff;font-size:13px}
        .file-sim button{padding:10px 18px;background:#e83350;border:0;border-radius:6px;color:white;cursor:pointer}
        .generic-sim{text-align:center;color:white;padding:20px}
        .generic-icon{font-size:55px}
        .generic-sim h2{font-size:20px}
        .generic-sim p{color:#a9b5ca;font-size:12px;line-height:1.5}
        .generic-keys{display:flex;gap:7px;justify-content:center;flex-wrap:wrap;margin:20px 0}
        .generic-keys span{background:#1b2a42;border:1px solid #4b79b7;padding:9px 12px;border-radius:6px;font-size:11px}
        .generic-sim .sim-hint{font-size:10px;color:#6f86a9}
        .empty{padding:30px;color:#aab4c7;grid-column:1/-1}
        footer{position:relative;z-index:1;border-top:1px solid #ffffff15;padding:22px 0;font-weight:900;letter-spacing:2px;font-size:12px}
        footer small{float:right;color:#78849a;font-size:9px;font-weight:400}
        @media(max-width:900px){
          .library-layout{grid-template-columns:1fr}
          .demo-panel{position:static}
          .library-heading h1{font-size:38px}
        }
        @media(max-width:550px){
          .shortkey{padding:0 4%}
          .header-right{font-size:8px}
          .shortcut-grid{grid-template-columns:1fr}
          .library-heading{align-items:flex-start;flex-direction:column}
          .library-heading h1{font-size:34px}
          .hero h1{letter-spacing:-3px}
          .hero-bottom{font-size:7px}
          .settings-sim,.explorer-sim,.task-sim{font-size:9px}
          .folder-grid{grid-template-columns:repeat(2,1fr)}
        }
      `}</style>
    </main>
  );
}
