# MCP_motorsport

Práctica RA2 para personas interesadas en la historia de la Fórmula 1 y el rally. La web está pensada para consultar coches y pilotos desde el móvil o el ordenador y probar un formulario de contacto de demostración.

- [Web publicada en GitHub Pages](https://polodiazalejandro2-coder.github.io/MCP_motorsport/)
- [Diseño en Figma](https://www.figma.com/design/dtE1oTYRgBYRNM88TkIdgs/Laboratorio?node-id=0-1)
- [Exportación original de Figma MCP](mcp-export/)

Para abrir la versión local, descarga o clona el repositorio y abre [index.html](index.html) en el navegador. Desde el menú puedes ir a Rally y Contacto. El sitio funciona como conjunto de archivos estáticos y carga sus fuentes desde Google Fonts cuando hay conexión.

## Estructura del proyecto

```text
nom-repo/
├── index.html          página principal (tiene que llamarse así)
├── rally.html          coches y pilotos de Rally
├── contacto.html       formulario de demostración
├── css/
│   ├── tokens.css      solo custom properties
│   └── styles.css      componentes y layout
├── js/                 solo si hace falta (menú móvil)
├── img/
├── mcp-export/         exportación original del MCP, sin tocar
├── docs/
│   └── captures/       imágenes para la memoria
└── README.md           memoria de diseño
```

Las tres páginas comparten `header`, `nav`, `main` y `footer`. F1 y Rally agrupan Coches y Pilotos en secciones con tarjetas `<article>`. Contacto usa un `<form>` con etiquetas y controles nativos. `css/tokens.css` centraliza los valores de diseño, `css/styles.css` contiene la maquetación y los estados de los componentes, y `js/menu.js` controla el menú móvil.

## Pasos realizados para pasar nuestro Figma a codigo

Conservé la exportación original como referencia y adapté la interfaz con HTML semántico, CSS propio y un script pequeño para el menú. Decidí prescindir de Bootstrap porque Grid, Flexbox y los controles nativos cubrían la maquetación y la interacción de las tres páginas. Así pude ajustar los puntos de corte, los tokens y los estados de Figma sin añadir una dependencia de estilos.

## Sistema de diseño

Los valores se definen en [css/tokens.css](css/tokens.css). En [css/styles.css](css/styles.css), F1 usa los valores base de `--page-accent` y `--page-surface`, y `.theme-rally` los sustituye por los de Rally. Los colores específicos del formulario se aplican dentro de `.theme-contact`.

### Color

| Token | Valor | Función y correspondencia con Figma |
| --- | --- | --- |
| `--color-background` | `#F5F5F4` | Fondo claro y texto sobre superficies oscuras. Coincide con la variable «Seccion». |
| `--color-background-alt` | `#0D0B0A` | Fondo oscuro de cabecera, portada y pie, y texto sobre el botón amarillo. Coincide con «Seccion 2». |
| `--color-text-accent-f1` | `#890918` | Acento de F1, por ejemplo, en el título de Coches. Coincide con «Letras» en modo F1. |
| `--color-text-accent-rally` | `#BB4D00` | Acento de Rally para el mismo título. Coincide con «Letras» en modo Rally. |
| `--color-logo-f1` | `#E10600` | Rojo de marca reservado para F1. Coincide con «Logo» en modo F1. El CSS actual no referencia este token. |
| `--color-logo-rally` | `#FFB900` | Amarillo de «del rally» en la portada móvil. Coincide con «Logo» en modo Rally. |
| `--color-complement-f1` | `#15151E` | Fondo de las fichas de pilotos en F1. Coincide con «Complemento» en modo F1. |
| `--color-complement-rally` | `#79716B` | Fondo de las fichas de pilotos en Rally. Coincide con «Complemento» en modo Rally. |
| `--color-nav-link-hover` | `#292523` | Fondo del enlace de navegación bajo el puntero. |
| `--color-nav-link-active` | `#403832` | Fondo del enlace de navegación durante la pulsación. |
| `--color-nav-link-active-shadow` | `rgb(0 0 0 / 38%)` | Color de la sombra interior del enlace al pulsarlo. |
| `--color-nav-toggle-surface` | `transparent` | Fondo transparente del botón móvil «Menú». |
| `--color-car-card-hover-border` | `#A89F96` | Realce de borde al pasar el puntero por las tarjetas de coches, como en Renault R26. |
| `--color-contact-surface` | `rgb(0 0 0 / 75%)` | Fondo oscuro semitransparente de la tarjeta de Contacto. |
| `--color-contact-border` | `#8C7423` | Borde dorado de la tarjeta y borde base de los controles del formulario. |
| `--color-contact-field-border` | `#AA9041` | Borde de Nombre y Mensaje con más contraste frente al fondo fotográfico. |
| `--color-contact-email-surface` | `#000` | Fondo del campo de correo en reposo. |
| `--color-contact-email-border` | `#715F24` | Borde del campo de correo en reposo. |
| `--color-contact-email-hover` | `#AA8B35` | Borde del correo al pasar el puntero. |
| `--color-contact-email-placeholder` | `#A8A8AE` | Texto de ejemplo del correo cuando el campo está vacío. |
| `--color-contact-email-disabled` | `#232323` | Fondo del campo de correo desactivado. |
| `--color-contact-email-disabled-border` | `#595959` | Borde del campo de correo desactivado. |
| `--color-contact-email-error` | `#FF9B9B` | Borde y mensaje de error de los tres campos obligatorios. |
| `--color-contact-button` | `#D4AE35` | Amarillo base de «Enviar» y acento de la casilla y el campo de correo. El Default del botón en Figma usa `#D4AF37`. |
| `--color-contact-button-hover` | `#E1BC46` | Fondo y borde de «Enviar» al pasar el puntero. |
| `--color-contact-button-active` | `#B9972D` | Fondo y borde de «Enviar» al pulsarlo. |
| `--color-contact-button-active-shadow` | `rgb(0 0 0 / 35%)` | Color de la sombra interior de «Enviar» al pulsarlo. |
| `--color-contact-button-disabled` | `#9C8F6D` | Fondo y borde de «Enviar» desactivado. |

Las referencias de color se comprobaron en la [paleta de Componentes](https://www.figma.com/design/dtE1oTYRgBYRNM88TkIdgs/Laboratorio?node-id=4-189), el [campo Correo electrónico](https://www.figma.com/design/dtE1oTYRgBYRNM88TkIdgs/Laboratorio?node-id=152-328) y el [botón Enviar](https://www.figma.com/design/dtE1oTYRgBYRNM88TkIdgs/Laboratorio?node-id=150-325). Los siete tokens del correo coinciden con los colores del campo en Figma, y los de Hover, Activo y Desactivado de «Enviar» coinciden con sus variantes.

### Tipografía

| Token | Valor | Función |
| --- | --- | --- |
| `--font-heading` | `"Barlow Condensed", sans-serif` | Familia de los encabezados, como el título de la ficha Renault R26. |
| `--font-body` | `"Manrope", sans-serif` | Familia del cuerpo de texto y del título de Contacto. En Figma, la descripción de Renault R26 usa Manrope y el formulario móvil usa Inter. |
| `--text-section-title-mobile` | `3.25rem` | Tamaño base de los títulos de sección y de la portada F1. |
| `--line-height-section-title-mobile` | `1.03846` | Interlineado base de estos títulos y del encabezado de Contacto. |
| `--text-section-title-desktop` | `4.5rem` | Tamaño de los títulos de sección y de la portada F1 desde `64rem`. |
| `--line-height-section-title-desktop` | `1` | Interlineado de esos encabezados en escritorio. |
| `--letter-spacing-section-title` | `-0.1125rem` | Espaciado de letras de los títulos de Coches y Pilotos. |
| `--text-intro-mobile` | `1rem` | Tamaño base del párrafo de portada. |
| `--text-intro-desktop` | `1.125rem` | Tamaño del párrafo de portada desde `64rem`. |
| `--line-height-intro` | `1.625` | Interlineado base del texto, heredado desde `body`. |
| `--text-card-description` | `0.875rem` | Tamaño de 14 px con raíz de 16 px. Coincide con el tamaño de la descripción de Renault R26 en Figma. En el CSS actual se usa para etiquetas y avisos del formulario. |
| `--line-height-card-description-mobile` | `1.642857` | Interlineado previsto para descripciones móviles, equivalente a 23 px sobre 14 px, como en la ficha Renault R26. |
| `--line-height-card-description-desktop` | `1.625` | Interlineado previsto para descripciones de tarjetas en escritorio. |
| `--text-car-card-title-mobile` | `1.625rem` | Título de ficha de coche de 26 px, como Renault R26 en Figma. |
| `--text-car-card-title-desktop` | `1.5rem` | Título de ficha de coche en escritorio. |
| `--line-height-car-card-title` | `2rem` | Interlineado de 32 px en los títulos de coche, como en Renault R26. |
| `--text-driver-card-title` | `1.875rem` | Tamaño del nombre del piloto en la ficha. |
| `--line-height-driver-card-title` | `1.2` | Interlineado del nombre del piloto. |
| `--text-hero-title-mobile` | `5rem` | Tamaño base del título de Rally. Bajo `42rem`, también se limita a `14vw`. |
| `--text-hero-title-desktop` | `8rem` | Título de Rally en escritorio, 128 px con raíz de 16 px. Coincide con el tamaño de `.hero-title-line1` y `.hero-title-line2` en la exportación de Figma. |
| `--line-height-hero-title` | `1` | Interlineado base del título de Rally. |
| `--letter-spacing-hero-title` | `-0.2rem` | Reduce la separación entre letras del título de Rally. |
| `--text-year-range` | `0.75rem` | Tamaño previsto para fechas y rangos de años. |
| `--line-height-year-range-mobile` | `1.5` | Interlineado previsto para los años en móvil. |
| `--line-height-year-range-desktop` | `1.333333` | Interlineado previsto para los años en escritorio. |
| `--letter-spacing-year-range` | `0.075rem` | Espaciado de letras previsto para fechas y rangos de años. |
| `--font-weight-regular` | `400` | Peso regular de referencia, como Manrope Regular en la descripción de Renault R26. |
| `--font-weight-semibold` | `600` | Peso seminegrita de referencia, como Inter Semi Bold en el botón de Figma. |
| `--font-weight-bold` | `700` | Negrita de los enlaces de navegación y del botón «Enviar» en la web. |
| `--font-weight-extrabold` | `800` | Peso extranegrita de referencia, como Manrope ExtraBold en el año de Renault R26. |
| `--font-weight-black` | `900` | Peso de los títulos de portada y de sección en la web. |

Los dos tokens de interlineado de descripción, los cuatro de fechas y los pesos 400, 600 y 800 están definidos como referencia y `styles.css` todavía no los consume de forma explícita. Los ejemplos de fichas se comprobaron en [Tarjeta · Renault R26](https://www.figma.com/design/dtE1oTYRgBYRNM88TkIdgs/Laboratorio?node-id=157-372).

### Espaciado

| Token | Valor | Función en el CSS |
| --- | --- | --- |
| `--space-1` | `0.25rem` (4 px) | Margen superior para alinear la casilla de novedades con la primera línea de su etiqueta. |
| `--space-2` | `0.5rem` (8 px) | Separación entre etiqueta y control, y entre la casilla y el texto de novedades. |
| `--space-3` | `0.75rem` (12 px) | Relleno vertical de los campos y el botón «Enviar». |
| `--space-4` | `1rem` (16 px) | Margen lateral de Contacto, separación de la navbar y separación interna de las tarjetas. |
| `--space-5` | `1.25rem` (20 px) | Separación entre grupos del formulario y radio de su tarjeta. El radio coincide con la tarjeta de `Mobile-Contacto`. |
| `--space-6` | `1.5rem` (24 px) | Separación entre tarjetas de Coches y relleno interior de las tarjetas. |
| `--space-8` | `2rem` (32 px) | Separación entre tarjetas de Pilotos y relleno lateral de portada y secciones desde `42rem`. |
| `--space-10` | `2.5rem` (40 px) | Relleno interior de la tarjeta de Contacto desde `42rem`. |
| `--space-12` | `3rem` (48 px) | Relleno vertical del área principal de Contacto y relleno lateral de portada, navegación y secciones desde `64rem`. |
| `--space-15` | `3.75rem` (60 px) | Relleno vertical de la sección Pilotos de F1 en escritorio. |
| `--space-17` | `4.25rem` (68 px) | Relleno superior de la sección Coches de F1 en escritorio. |
| `--space-24` | `6rem` (96 px) | Relleno inferior de la sección Coches de F1 en escritorio. |
| `--space-28` | `7rem` (112 px) | Relleno vertical de Coches y Pilotos de Rally en escritorio. |

Elegimos una unidad de **4 px** para mantener un ritmo común y reutilizar las mismas medidas al ampliar o reducir la separación. Por ejemplo, `.car-list` usa `--space-6` para el hueco de **24 px** entre tarjetas, seis unidades de la escala. Coincide con `.coches-grid` en [la exportación de Rally](mcp-export/rally.css). Pilotos usa 32 px, ocho unidades, también presentes en `.pilotos-grid`. Los valores en píxeles de la tabla toman como referencia una raíz de 16 px.

## Decisiones de layout

- **Grid para distribuir y superponer.** La portada `.hero` define áreas para el título, la imagen y la introducción. Las listas `.car-list` y `.driver-list` usan `repeat(auto-fit, minmax(min(100%, 17rem), 1fr))` para cambiar el número de columnas según el ancho disponible. En Contacto, `.theme-contact main` centra la tarjeta con `place-items: center`, y `.form-checkbox` reserva una columna para la casilla y otra para la etiqueta, que puede saltar de línea.
- **Flexbox para ordenar en un eje.** `body` organiza cabecera, contenido principal y pie en columna, con `main` ocupando el espacio disponible. `header nav ul` reúne los enlaces en fila y el menú abierto en móvil los apila. Cada `.car-card` y `.driver-card` ordena su imagen y su texto en columna. El formulario y sus grupos de campos también se apilan con Flexbox.

| Ancho | Reorganización |
| --- | --- |
| Menos de `42rem` (672 px de referencia) | Las portadas usan una sola columna. F1 muestra su logo arriba, sobre la foto. Rally coloca «Leyendas del rally» en la parte inferior de la foto, con «del rally» en amarillo. En ambas, la introducción ocupa la fila inferior. Con JavaScript activo, «Menú» despliega la lista vertical de enlaces. |
| Desde `42rem` | La portada pasa a dos columnas iguales. El título y la introducción ocupan la izquierda y la imagen abarca ambas filas a la derecha. F1 vuelve a mostrar el título de texto y Rally recupera el título sin el tratamiento móvil del fragmento «del rally». Se muestra la navegación en línea, el relleno lateral de portada, navegación y secciones sube a 32 px y el relleno interior de la tarjeta de Contacto pasa a 40 px. |
| Desde `64rem` (1024 px de referencia) | Se conservan las dos columnas de la portada. El relleno lateral sube a 48 px, se ajustan los tamaños de encabezados, introducciones y títulos de tarjetas de coches, y Coches y Pilotos reciben rellenos verticales distintos según el tema. |

En las comprobaciones registradas en Edge, a **360 y 390 px** el título de Rally quedó en dos líneas sobre la foto, con el párrafo debajo y sin desplazamiento horizontal. A **1280 px** se confirmó la portada de Rally en dos columnas. En Contacto, la tarjeta conservó **16 px de margen a cada lado** a 360 y 390 px y siguió centrada a 1280 px. La prueba de teclado a 360 px confirmó que «Menú» permite abrir la navegación y recorrer los enlaces con `Tab`.

## Comparación con Figma

Las capturas de la web local muestran la página completa a **390 px en móvil** y **1278 px en escritorio**, el ancho de los marcos originales de Figma para escritorio. Los PNG de referencia de escritorio se guardaron a escala reducida. En móvil, el menú está cerrado. En Contacto, el formulario está vacío, con la casilla de novedades desmarcada y sin avisos de error.

### F1

En escritorio, la web coloca el título «Fórmula 1» a la izquierda y la foto a la derecha, mientras que Figma superpone el logotipo a la foto de portada.

#### Móvil · 390 px

| Figma | Web |
| --- | --- |
| <img src="docs/captures/mobile/Mobile-F1.png" width="300" alt="F1 en Figma, vista móvil completa"> | <img src="docs/captures/mobile/f1-mobile-web-local.png" width="300" alt="F1 en la web local, vista móvil completa"> |

#### Escritorio · 1278 px

| Figma | Web |
| --- | --- |
| <img src="docs/captures/desktop/f1-desktop-figma.png" width="420" alt="F1 en Figma, vista de escritorio completa"> | <img src="docs/captures/desktop/f1-desktop-web-local.png" width="420" alt="F1 en la web local, vista de escritorio completa"> |

### Rally

En móvil, la web mantiene «Leyendas del rally» sobre la foto y sitúa el párrafo debajo, mientras que en Figma ambos textos quedan sobre la imagen.

#### Móvil · 390 px

| Figma | Web |
| --- | --- |
| <img src="docs/captures/mobile/Mobile-Rally.png" width="300" alt="Rally en Figma, vista móvil completa"> | <img src="docs/captures/mobile/rally-mobile-web-local.png" width="300" alt="Rally en la web local, vista móvil completa"> |

#### Escritorio · 1278 px

| Figma | Web |
| --- | --- |
| <img src="docs/captures/desktop/rally-desktop-figma.png" width="420" alt="Rally en Figma, vista de escritorio completa"> | <img src="docs/captures/desktop/rally-desktop-web-local.png" width="420" alt="Rally en la web local, vista de escritorio completa"> |

### Contacto

La web conserva el campo «Mensaje» debajo de «Nombre» para que el visitante pueda escribir una consulta.

#### Móvil · 390 px

| Figma | Web |
| --- | --- |
| <img src="docs/captures/mobile/Mobile-Contacto.png" width="300" alt="Contacto en Figma, vista móvil completa"> | <img src="docs/captures/mobile/contacto-mobile-web-local.png" width="300" alt="Contacto en la web local, vista móvil completa"> |

#### Escritorio · 1278 px

| Figma | Web |
| --- | --- |
| <img src="docs/captures/desktop/contacto-desktop-figma.png" width="420" alt="Contacto en Figma, vista de escritorio completa"> | <img src="docs/captures/desktop/contacto-desktop-web-local.png" width="420" alt="Contacto en la web local, vista de escritorio completa"> |

## Estados y animaciones

| Componente en Figma | Estados en la web |
| --- | --- |
| [Botón Enviar](https://www.figma.com/design/dtE1oTYRgBYRNM88TkIdgs/Laboratorio?node-id=150-325) | Fondo, borde y sombra distinguen reposo, hover, pulsación y desactivación. El foco de teclado añade un contorno exterior de 3 px. |
| [Campo Correo electrónico](https://www.figma.com/design/dtE1oTYRgBYRNM88TkIdgs/Laboratorio?node-id=152-328) | El borde distingue hover, edición y error. El foco tiene un contorno exterior de 3 px y el error incluye un aviso. El CSS también define el aspecto desactivado. |
| [Navbar · Enlace F1](https://www.figma.com/design/dtE1oTYRgBYRNM88TkIdgs/Laboratorio?node-id=154-323) | Los tres enlaces usan cambio de fondo en hover, contorno de 3 px en foco y sombra interior al pulsar. `aria-current="page"` mantiene el subrayado en todos los estados. Los tres enlaces reales están habilitados. |
| [Tarjeta · Renault R26](https://www.figma.com/design/dtE1oTYRgBYRNM88TkIdgs/Laboratorio?node-id=157-372) | Las tarjetas de coches muestran el borde de Hover mediante una sombra interior de 1 px, sin variar sus dimensiones. Focus, Activo y Desactivado quedan en Figma porque las tarjetas web son informativas. |

| Efecto en `css/styles.css` | Duración y curva | Comportamiento con movimiento reducido |
| --- | --- | --- |
| `menu-open` inicia la apertura del menú móvil con opacidad de 0 a 1 y baja la lista desde `translateY(-0.25rem)` hasta su posición. | **200 ms**, `ease-out`. | `animation: none`. La lista aparece al abrir el menú. |
| `card-enter` introduce las tarjetas de Coches y Pilotos de F1 y Rally al cargar la página. Cada tarjeta pasa de opacidad 0 a 1 y sube desde `translateY(0.5rem)`. | **240 ms**, `ease-out`, con retrasos de **0, 45 y 90 ms** en cada lista. | `animation: none`. Las tarjetas aparecen completas desde el principio. |
| «Enviar» interpola el color del fondo, el color del borde y la sombra entre estados. | **200 ms** para cada propiedad, con la curva `ease` que aplica CSS por defecto. | `transition: none`. Los cambios de estado son inmediatos. |

## Accesibilidad

### Comprobaciones realizadas

- **Navegación en Edge.** A 360 px, abrí «Menú» con Espacio, recorrí F1, Rally y Contacto con Tab y seguí enlaces con Enter. El subrayado identificó la página de destino. A 1280 px, los enlaces se pudieron recorrer con Tab y se comprobó el contorno exterior de 3 px. Los enlaces de la navbar tenían al menos **44 × 44 px** en ambos tamaños y el botón «Menú» tenía al menos 44 × 44 px en móvil. Las tarjetas informativas carecen de enlaces o botones y quedan fuera del orden de Tab.
- **Formulario en Edge.** A 360 y 390 px, Tab mostró el foco visible en los controles. Pude alternar la casilla de novedades y activar «Enviar» con Espacio. El correo vacío o `nombre@` mostró un aviso al intentar enviar y el aviso desapareció al escribir `nombre@ejemplo.com`. A 360 px, enviar el formulario vacío mostró los tres avisos. Al completar Correo, Nombre y Mensaje uno por uno, desapareció el aviso correspondiente cada vez. Cada aviso está asociado mediante `aria-describedby`.
- **Textos alternativos.** Revisé las imágenes de las tres páginas. Las fichas identifican el coche o el piloto, y el logo móvil de F1 tiene `alt="Fórmula 1"`. La portada de Rally usa `alt=""` y el fondo de Contacto es una imagen decorativa en CSS. La portada de F1 sí tiene texto alternativo, aunque «Ayrton Senna» identifica al piloto sin describir la escena del monoplaza.

El formulario es una **demo estática**. El navegador valida el correo y los campos obligatorios. La acción apunta a `contacto.html` y la práctica carece de un servicio que entregue consultas o gestione suscripciones.

### Contraste calculado

Calculé las relaciones con la luminancia relativa de los colores del CSS. Comparé el texto normal con el umbral **4,5:1**, el texto grande con **3:1** y los límites visuales necesarios de controles con **3:1**. Para Contacto, `#404040` representa el extremo claro aproximado de la tarjeta al componer su capa negra al 75 % sobre blanco. [Criterio WCAG de contraste de texto](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [Criterio WCAG de contraste no textual](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

| Combinación | Colores | Relación |
| --- | --- | --- |
| Texto y foco de navegación sobre la cabecera | `#F5F5F4` sobre `#0D0B0A` | 18,00:1 |
| Texto de navegación en Hover y Activo | `#F5F5F4` sobre `#292523` y `#403832` | 13,92:1 y 10,52:1 |
| Títulos de Coches de F1 y Rally sobre el fondo claro | `#890918` y `#BB4D00` sobre `#F5F5F4` | 9,10:1 y 4,61:1 |
| Nombres de pilotos en F1 y Rally | `#F5F5F4` sobre `#15151E` y `#79716B` | 16,62:1 y 4,39:1. Rally supera el umbral de texto grande. |
| Texto de «Enviar» en reposo, Hover y Activo | `#0D0B0A` sobre `#D4AE35`, `#E1BC46` y `#B9972D` | 9,26:1, 10,74:1 y 7,04:1 |
| Ejemplo del correo y aviso de error | `#A8A8AE` sobre `#000000` y `#FF9B9B` sobre `#404040` | 8,88:1 y 5,14:1 |
| Texto y foco claros de Contacto sobre la tarjeta | `#F5F5F4` sobre `#404040` | 9,50:1 |

### Bordes y foco medidos en Edge

Medí el borde en reposo y el contorno de **3 px** obtenido con Tab a **390 y 1278 px**. Comparé el color de CSS con píxeles de la captura junto a los cuatro lados del campo, fuera de las esquinas. La tabla indica la relación más baja de cada muestreo y el color de fondo donde se obtuvo. También comparé el borde con el interior del campo, que es negro en Correo y `#0D0B0A` en Nombre y Mensaje.

| Ancho y campo | Borde frente al fondo exterior | Borde frente al interior | Foco `#F5F5F4` frente al fondo adyacente |
| --- | --- | --- | --- |
| 390 px · Correo | `#715F24` / `#040403` · **3,29:1** | 3,36:1 | `#040403` · 18,80:1 |
| 390 px · Nombre | `#AA9041` / `#403F3E` · **3,39:1** | 6,34:1 | `#403F3E` · 9,63:1 |
| 390 px · Mensaje | `#AA9041` / `#2F3235` · **4,16:1** | 6,34:1 | `#3C3E3F` · 9,86:1 |
| 1278 px · Correo | `#715F24` / `#050605` · **3,25:1** | 3,36:1 | `#050606` · 18,60:1 |
| 1278 px · Nombre | `#AA9041` / `#2C2B2F` · **4,54:1** | 6,34:1 | `#2C2C2D` · 12,79:1 |
| 1278 px · Mensaje | `#AA9041` / `#404039` · **3,37:1** | 6,34:1 | `#404040` · 9,50:1 |

Antes del ajuste, con `#8C7423`, el borde de Nombre bajaba a **2,32:1** a 390 px y el de Mensaje a **2,85:1** a 390 px y **2,31:1** a 1278 px. Apliqué el token `--color-contact-field-border` solo a Nombre y Mensaje y repetí el muestreo. Todos los bordes y contornos superaron **3:1** en las dos vistas medidas. Conservé el borde de Correo y el foco de los tres campos.

### Comprobaciones pendientes

Queda por comprobar con lectores de pantalla cuándo se anuncian los avisos de `aria-describedby`, y repetir las pruebas de teclado y validación en Firefox, Safari y dispositivos táctiles. También falta medir el contraste sobre las fotos de portada y ampliar el muestreo de Contacto a otros tamaños y niveles de zoom.

## Autocrítica

1. **Estabilizar el contraste de la portada de Rally.** Mediría el título sobre distintos recortes de la foto y ajustaría el degradado detrás de las letras si alguna zona clara reduce su legibilidad.
2. **Afinar el anuncio de los errores.** Probaría el formulario con NVDA y VoiceOver y ajustaría cuándo se asocia o anuncia cada aviso. El objetivo es que un campo intacto no se anuncie como erróneo y que, al intentar enviar, se explique cómo corregirlo sin perder la validación nativa.
3. **Corregir la superposición de la portada F1 en móvil.** Asignaría explícitamente la foto a `grid-area: image` en la regla móvil de F1 y comprobaría la portada a 360 y 390 px. En la captura web actual la imagen queda debajo de la introducción, de modo que el logo se ve separado de la foto.

## Uso de IA

| Herramienta | Uso durante la práctica |
| --- | --- |
| **Figma MCP** | Tomé su exportación HTML y CSS como punto de partida y fuente de comparación. Consulté también propiedades de los componentes del diseño para verificar colores, medidas y estados. |
| **Agente de Figma** | Creé en la página Componentes las variantes de «Enviar», Correo electrónico, el enlace F1 y la tarjeta Renault R26, manteniendo las referencias en sus marcos originales. |
| **ChatGPT** | Usé la conversación para concretar qué debía verificarse en cada iteración, revisar las decisiones de diseño y redactar la memoria a partir de las comprobaciones. |
| **Codex** | Revisé y adapté los archivos del repositorio, probé el comportamiento en Edge, generé las capturas locales y preparé los commits de los bloques solicitados. |

## Revisión del código generado por Figma MCP

| Qué generó el MCP y dónde | Qué problema causaba | Cómo lo corregí | Por qué elegí esa solución |
| --- | --- | --- | --- |
| En `mcp-export/rally.html`, `.hero-title-line1` y `.hero-title-line2` eran dos elementos `<h1>` para «Leyendas» y «del Rally». | Un único título visual quedaba dividido en dos encabezados principales al recorrer la página por encabezados. | En `rally.html`, `.hero > h1` reúne «Leyendas del rally» y envuelve «del rally» en un `<span>`. | El título se lee como una unidad y el fragmento final se puede estilizar por separado. |
| En `mcp-export/rally.css`, `.hero-bg-layer` ocupaba la sección con `position: absolute` e `inset: 0`, y las dos líneas del título usaban `font-size: 128px`. | Esa composición no reservaba una fila propia bajo la foto para el párrafo ni ajustaba el título al ancho móvil. | En `css/styles.css`, bajo `42rem`, `.theme-rally .hero` sitúa el título y la imagen en el área `image` y deja el párrafo en `intro`. El título usa `min(var(--text-hero-title-mobile), 14vw)`. | Grid superpone el título a la foto y mantiene el párrafo debajo. El límite relativo al ancho ayuda a conservar las dos líneas del título en pantallas estrechas. |
| En `mcp-export/rally.css`, `.coches-grid` y `.pilotos-grid` fijaban tres columnas con `repeat(3, 1fr)`. | Las tarjetas seguían repartiéndose en tres columnas al reducir el ancho, con menos espacio para la imagen y el texto. | En `css/styles.css`, `.car-list` y `.driver-list` comparten `repeat(auto-fit, minmax(min(100%, 17rem), 1fr))`. | El número de columnas responde al espacio disponible y una sola columna puede ocupar todo el ancho en móvil. |
| En `mcp-export/mobile-contacto.css`, `.mobile-viewport` tenía `max-width: 428px` y `.contact-card-mobile` tenía `max-width: 360px` y `min-height: 660px`. | El fondo y el formulario quedaban dentro de una maqueta de ancho móvil incluso al abrirla en escritorio. La altura mínima de la tarjeta se imponía aunque su contenido necesitara menos espacio. | En `css/styles.css`, `.theme-contact main` aplica la imagen como fondo del área principal y centra la tarjeta con `place-items: center`. `.theme-contact .contact-card` usa `width: min(100%, 36rem)` y toma su altura del contenido. | Un mismo diseño mantiene los márgenes laterales en móvil y ofrece más espacio al formulario en escritorio. |
| En `mcp-export/rally.css` y `mcp-export/mobile-contacto.css`, cada `:root` definía `--color-gold` con un valor distinto. `.hero-title-line2` y `.btn-submit` dependían de ese nombre. | En hojas separadas el nombre funcionaba localmente, pero al compartir estilos podía confundir el amarillo de Rally con el del botón de Contacto. | En `css/tokens.css`, separé `--color-logo-rally` y `--color-contact-button`. En `css/styles.css` los usan `.theme-rally .hero > h1 span` y el botón de envío de `.theme-contact .contact-form`, respectivamente. | Cada token identifica su uso y permite ajustar el color de un componente sin alterar el otro. |
| En `mcp-export/mobile-contacto.html`, `.header-nav-icons` agrupaba enlaces de icono en un `<div>`, con la página actual indicada por la clase `active` del enlace de Contacto. | La agrupación carecía de un punto de referencia de navegación y la clase solo comunicaba la página actual visualmente. | En `index.html`, `rally.html` y `contacto.html`, usé `<nav aria-label="Navegación principal">`, enlaces de texto en `#nav-links` y `aria-current="page"` en el enlace correspondiente. En `js/menu.js`, la interacción de `.menu-toggle` actualiza `aria-expanded`. | Los enlaces son reconocibles por su texto, la página actual se comunica también a las tecnologías de asistencia y el menú móvil se abre con un botón nativo. |
| En `mcp-export/mobile-contacto.html`, `.checkbox-row` mostraba una marca con `span.custom-checkbox` y una imagen `check.svg`. | La marca dibujada no se podía marcar ni desmarcar con teclado. | En `contacto.html`, `.form-checkbox` contiene `input#novedades[type="checkbox"]`, opcional y desmarcado por defecto, con `label[for="novedades"]`. | La casilla nativa funciona con Tab y Espacio y la etiqueta asociada amplía la zona que permite cambiar su estado. |
| En `mcp-export/mobile-contacto.html`, `form.card-form` incluía los campos `#m-email` y `#m-nombre`, sin un campo de consulta ni mensajes de error propios. | El visitante podía dar sus datos, pero no escribir una consulta ni consultar un aviso específico junto a cada campo. | En `contacto.html`, añadí `textarea#mensaje` y vinculé cada aviso al campo con `aria-describedby`. En `css/styles.css`, la regla `:invalid:user-invalid + .form-error` muestra el aviso correspondiente. | Los controles mantienen la validación nativa y el texto indica cómo corregir cada campo cuando el navegador detecta un error tras la interacción o el intento de envío. |
