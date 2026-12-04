# Frontend público de Premium Plaza

Next.js App Router, JavaScript y Tailwind CSS. Se requiere Node.js 24 y npm.

```bash
npm ci
npm run dev
```

El entorno Debian usa Node.js 24.23.0 bajo `/root/.local/opt/node-v24.23.0-linux-x64/bin`. Agrega esa carpeta al `PATH` si el binario aún no está disponible en la sesión.

La raíz redirige a `/es`. El Home está disponible en `/es` y `/en` y se renderiza desde `src/features/home/home-view.jsx`. Las demás páginas se incorporarán cuando estén implementadas.

El Home obtiene sus datos de `src/mocks/home.js` mientras no se configure `NEXT_PUBLIC_API_URL`. Los recursos pendientes de exportar a `public/` incluyen el logo, los banners, el popup promocional y las imágenes de marcas y eventos.

```bash
npm run lint
npm run build
```

## Documentación obligatoria del código

Antes de modificar este frontend, los asistentes de código y quienes contribuyan al proyecto deben leer esta sección. Todo cambio de código debe quedar documentado en español, en la misma entrega. Esto aplica a componentes, rutas, hooks, utilidades, servicios, datos de ejemplo, estilos, configuración y pruebas.

### Encarpetado obligatorio

Respeta la estructura de carpetas de este proyecto al crear o modificar una sección. La ruta en `src/app/[locale]/<ruta>/page.jsx` carga los datos y llama a la vista de `src/features/<sección>/`. La vista coordina el estado y las interacciones. Las piezas visuales específicas van en `src/features/<sección>/components/`. Reutiliza los componentes existentes cuando mantienen el mismo comportamiento, y coloca en `src/components/` los que deban ser compartidos por secciones sin pertenecer a una sola.

Los servicios de datos van en `src/services/` y los datos de muestra de cada sección en su archivo correspondiente de `src/mocks/`. Documenta en el README la ubicación de los archivos relevantes al agregar o reorganizar una sección.

### Qué documentar en el código

- **Archivos y responsabilidades.** Al crear un archivo, explica qué resuelve, quién lo usa y de dónde recibe sus datos cuando esa información ayude a mantenerlo. Al modificar un archivo, actualiza la documentación de la parte afectada.
- **Componentes, funciones y hooks.** Describe su propósito y el contrato de sus entradas y salidas. Usa JSDoc cuando haga falta precisar tipos, valores opcionales, valores por defecto o la forma de los datos. Incluye las condiciones de error y los efectos secundarios relevantes, como peticiones HTTP, temporizadores o cambios en el navegador.
- **Interacciones y decisiones.** Explica junto al código las reglas que alguien podría pasar por alto. En un carrusel, por ejemplo, documenta el intervalo, cómo se elige la tarjeta central, cuándo se pausa y qué ocurre al llegar al final. Justifica las restricciones y las decisiones que condicionan cambios futuros.
- **Estilos y configuración.** Documenta los tokens compartidos, las reglas de diseño adaptable y las opciones que afectan la compilación o la ejecución. Para una variable de entorno nueva, indica dónde se configura, qué controla y si se usa en el servidor o en el navegador. Usa valores ficticios en los ejemplos.
- **Código temporal.** Marca las pruebas visuales, los datos duplicados y los atajos con un comentario identificable, como `TEMPORAL`. Indica qué parte se puede retirar, en qué momento y qué comportamiento debe quedar al hacerlo.

### Dónde complementar la documentación

Actualiza este README cuando el cambio afecte cómo instalar, ejecutar, configurar o verificar el frontend. Si cambia una ruta, un contrato de datos, una dependencia o el origen de imágenes y otros recursos, indica el impacto y los archivos que un mantenedor debe consultar. Usa ejemplos concretos para los pasos que otra persona tenga que repetir.

### Revisión antes de entregar

Revisa cada archivo creado o modificado y confirma que sus comentarios coinciden con el comportamiento implementado. Explica el propósito, las decisiones y las condiciones relevantes con suficiente detalle para que otra persona pueda mantener el código. Mantén los comentarios cerca del bloque que describen y usa nombres expresivos para las operaciones evidentes. En la entrega, indica dónde quedó la documentación y qué comprobaciones se realizaron.

## Guía del código actual

El flujo de la portada va de `src/app/[locale]/page.jsx` a `src/features/home/home-view.jsx`. El layout genera las rutas para español e inglés y comparte los datos del encabezado y el pie. `src/locales/index.js` contiene los textos de ambos idiomas. `src/constants/Site.js` y `src/utils/Locale.js` definen los idiomas admitidos, la navegación y la construcción de enlaces.

| Área | Archivos y responsabilidades |
| --- | --- |
| Componentes compartidos | `src/components/layout/` contiene la navegación y el pie. `src/components/ui/` reúne el botón, el diálogo, el título de sección y los enlaces sociales. |
| Carrusel de portada | `hero-carousel.jsx` controla la posición, las flechas y los indicadores. `home-view.jsx` contiene los dos fondos grises temporales que se muestran si faltan los banners. |
| Carrusel de marcas | `featured-brands.jsx` calcula la tarjeta central a partir del desplazamiento, avanza cada 2 segundos hacia la izquierda. Las copias a ambos lados permiten continuar de la última marca a la primera y recolocar el riel entre posiciones equivalentes. `BrandCard.jsx` define el contenido de cada tarjeta. La duplicación temporal está marcada en `src/mocks/home.js`. |
| Eventos, servicios y visita | Los componentes en `src/features/home/components/` muestran los eventos destacados, los servicios y la ubicación. El popup se abre al entrar o recargar el Home. El logo del encabezado vuelve a cargar la portada para mostrar la promoción de nuevo. |
| Datos e imágenes | `src/services/HomeServices.js` prepara los datos y comprueba qué imágenes locales están en `public/`. `src/services/api.js` carga el JSON desde la API si existe una URL configurada. Los datos en `src/mocks/home.js` se usan cuando falta esa configuración. |
| Estilos | `src/app/[locale]/globals.css` carga Tailwind, define los tokens y controla las animaciones globales, incluida la preferencia de movimiento reducido. |

### Configuración y comprobaciones

- `package.json` declara las dependencias y los comandos. `npm run dev` inicia Next.js en desarrollo, `npm run build` compila para producción, `npm start` sirve esa compilación y `npm run lint` ejecuta ESLint. `package-lock.json` fija las versiones resueltas para instalaciones reproducibles con `npm ci`.
- `next.config.mjs` declara las redirecciones y el cargador de Tailwind para Turbopack. `jsconfig.json` resuelve el alias `@/` dentro de `src/`. `eslint.config.mjs` aplica Core Web Vitals y excluye artefactos generados.
- `NEXT_PUBLIC_API_URL` es la base de la API del Home, por ejemplo `https://api.example.com`. Configúrala en `.env.local` cuando exista el backend. Es un valor público. La consulta solicita `/home` y puede revalidarse a los 60 segundos.
- `.gitignore` excluye dependencias, resultados generados y archivos de entorno locales. `.env.example` sirve como plantilla de configuración versionable.

## Panel de carga de imágenes

Abre `/admin` en el mismo puerto que usa el frontend. El panel tiene un layout independiente. La clave `IMAGE_ADMIN_PASSWORD` se configura en `.env.local` y se comprueba en el servidor. Puedes consultarla en la terminal SSH con `grep '^IMAGE_ADMIN_PASSWORD=' .env.local`. Mantén ese valor fuera de Git y de los mensajes compartidos.

Selecciona una carpeta, adjunta un JPG, PNG o WebP de hasta 8 MB e indica el nombre de destino si quieres usar una ruta que ya espera el Home. Por ejemplo, selecciona **Banners y popup** y usa `banner-1.jpg`. El panel guarda el archivo en `public/images/banners/` y devuelve `/images/banners/banner-1.jpg`. Los nombres existentes requieren escoger otro nombre.

Los archivos se guardan en el sistema de archivos del servidor. El proceso de Next.js necesita permiso de escritura y el almacenamiento debe ser persistente si se ejecuta en un contenedor.

### Diseño adaptable del Home

El encabezado usa el menú desplegable hasta 1023 px. En orientación horizontal, el menú se puede desplazar dentro de la pantalla. La portada aumenta el área táctil de los indicadores del banner y limita la altura del popup al espacio disponible. La sección de eventos mantiene su texto encima del carrusel en tablet para que la tarjeta destacada quepa completa. El mapa reserva una altura mínima y el footer pasa de filas apiladas a una cuadrícula según el ancho disponible.

### Servicio en la red del servidor

El frontend compilado se sirve en `http://10.240.30.6:3000` mediante la unidad transitoria `premium-plaza-frontend.service`. La IP solo es accesible desde una red con ruta hacia el servidor. La unidad funciona aunque se cierre SSH y requiere volver a iniciarse después de reiniciar el servidor. Consulta su estado con `systemctl status premium-plaza-frontend.service`.

El encabezado y el pie usan el archivo blanco `public/images/logos/Logo_Blanco.png`. Conserva las mayúsculas del nombre al subirlo al servidor.

### Directorio de marcas

`/es/marcas` y `/en/marcas` comparten las tarjetas del Home. El directorio combina la búsqueda con categorías, torre, piso y orden. La cuadrícula muestra hasta 12 marcas por página y el panel lateral muestra hasta 18 categorías en escritorio o 9 en móvil y tablet y el parámetro `marca` permite abrir el detalle desde un enlace del Home.

La portada y la promoción tienen sus imágenes en `public/images/bannerhero/` y `public/images/bannerbrands/`, respectivamente. Las fotos y logos de cada marca usan las rutas definidas en `src/mocks/brandsMocks.js` o las que devuelve la API. Si falta una foto, la tarjeta conserva su información con un icono de tienda.

En `/admin`, elige **Banner principal de Marcas** para guardar archivos en `public/images/bannerhero/`. La portada usa `bannerhero.png`. Elige **Mini banners de Marcas** para guardar archivos en `public/images/bannerbrands/`. El carrusel incorpora los archivos JPG, PNG y WebP de esa carpeta en orden por nombre.

La ruta de lectura de `bannerbrands` y `bannerhero` permite que los archivos recién subidos se vean de inmediato en la web publicada, incluso si se añadieron después de iniciar Next.js.

El mini banner pasa a la siguiente imagen según `ROTATION_INTERVAL` en `PromoBanner.jsx`, incluso después de elegir una mediante un indicador. Los cambios al código requieren compilar y reiniciar el servicio publicado. Las líneas inferiores muestran todos los banners disponibles y permiten elegir uno. Tras subir una imagen desde **Mini banners de Marcas**, recarga el directorio para verla en el carrusel.

En el directorio, pulsar una tarjeta abre la ficha de la marca. **Ver ubicación** y **Ver en el mapa** llevan a la página de mapa con la marca en la consulta. Allí se muestra el mapa general del centro comercial junto a la torre, el piso y el local de la marca.

Las marcas destacadas abren la misma ficha del directorio sobre el Home. Al cerrarla, se conserva la página y su posición de desplazamiento.

### Agenda de eventos

El enlace **Eventos** del encabezado abre `/es/eventos` o `/en/eventos`. La ruta carga la agenda del mes en Colombia y admite un mes concreto con `?mes=AAAA-MM`. La vista comparte los filtros entre la agenda y el calendario.

### Diseño de Agenda y Calendario

- `src/features/events/events-view.jsx` comparte el mes, la búsqueda y la categoría entre ambas vistas. Agenda muestra cuatro eventos por página y Calendario permite seleccionar un día para ver sus eventos.
- `src/features/events/components/events-hero.jsx` presenta los textos de Eventos. Si falta el hero configurado, `src/services/events.js` toma la imagen compartida de `public/images/bannerhero/bannerhero.png`.
- `event-card.jsx` comparte las tarjetas entre Agenda y Calendario. Pulsar la tarjeta abre el detalle y el botón «Ver en el mapa» conserva su enlace independiente.
- Los archivos `public/images/events/<slug>-concept.webp` son ilustraciones temporales. Para sustituirlas, coloca las piezas oficiales como `public/images/events/<slug>.jpg` o configura el campo `image` del evento. El servicio da prioridad a esa imagen y retira la etiqueta de ilustración al encontrarla.

El selector de mes usa `src/components/ui/filter-menu.jsx`, compartido con Marcas. Su panel permanece montado para animar la apertura y el cierre incluso con clics rápidos. Se cierra al elegir un mes, pulsar Escape o hacer clic fuera. La cápsula de Agenda y Calendario se desliza entre las dos opciones y respeta la preferencia de movimiento reducido. El paginador de Agenda usa la variante amplia de `src/components/ui/pagination.jsx`.

Las tarjetas de Agenda y Calendario se amplían un 2 % al pasar el cursor. El efecto se define en `event-card.jsx` y respeta la preferencia de movimiento reducido. El riel de destacados deja espacio interior para que la ampliación sea visible.

En `/admin` puedes agregar varias fotos en una selección y repetir la operación para completar la lista. Cada foto conserva la carpeta elegida cuando se añadió y permite indicar un nombre de destino. Al pulsar «Subir fotos», se envía una foto por petición para conservar el límite de 8 MB por archivo. Las cargas correctas muestran su enlace y los archivos que fallan quedan en la lista para corregirlos y reintentarlos. Quitar una foto de la lista solo la retira del formulario.

### Noticias Premium

- `src/app/[locale]/noticias/page.jsx` carga el directorio en español e inglés. `src/features/news/news-view.jsx` reutiliza la portada, los filtros animados y el paginador de Agenda. La vista abre con todos los meses y muestra hasta cuatro noticias por página.
- `src/mocks/news.js` contiene las notas generales de muestra y `src/mocks/sustainability.js` contiene las de Sostenibilidad. Cada entrada tiene una fecha ISO, textos por idioma y una ruta de imagen principal. `src/services/news.js` prioriza esa imagen y usa la alternativa solo mientras falte el archivo principal.
- Desde `/admin`, elige la carpeta Noticias y sube la pieza con el nombre configurado en el campo `image` de la entrada. Las alternativas generadas terminan en `-concept.webp` y llevan la etiqueta «Imagen ilustrativa».

El detalle de Noticias limita su altura a la pantalla. La imagen, el título y el botón de cierre quedan fijos, y solo la región «Texto de la noticia» se desplaza cuando el contenido supera el espacio disponible. Esta región también se puede desplazar con el teclado.

Cada sección tiene su propia vista, portada y tarjetas. Los filtros, la cuadrícula paginada, el detalle y el diseño base de la portada se comparten desde `src/components/editorial/`. El detalle limita el desplazamiento al texto para mantener fijos la imagen, el título y el botón de cierre.

### Sostenibilidad

La ruta `src/app/[locale]/sostenibilidad/page.jsx` solicita la categoría temática y llama a `src/features/sustainability/sustainability-view.jsx`. Sus archivos `components/sustainability-hero.jsx` y `components/sustainability-card.jsx` definen la portada y la tarjeta de la sección. Los equivalentes de Noticias están en `src/features/news/components/`.

Las notas de Sostenibilidad se editan en `src/mocks/sustainability.js`. Cada entrada lleva `category: "sostenibilidad"` y se muestra en la sección temática. Noticias muestra las entradas generales.

Para cambiar la portada desde `/admin`, sube `hero.jpg` a la carpeta Noticias o Sostenibilidad, según la sección. También puedes configurar otro nombre en `newsMock.hero.image` de `src/mocks/news.js` o en `sustainabilityHero.image` de `src/mocks/sustainability.js`. Cada sección resuelve su imagen por separado y usa la portada institucional mientras no encuentre la suya.

Noticias y Sostenibilidad activan el título en una sola fila en sus componentes de portada. Los títulos parten de la escala tipográfica de Agenda. Cada portada limita el tamaño según la longitud de su título y el ancho disponible del panel de texto.

En Marcas, `src/features/brands/components/brands-sidebar.jsx` hace que las categorías y el mini banner acompañen el desplazamiento en escritorio. La fila de resultados limita el recorrido al borde inferior de las tarjetas. Los indicadores del banner y el paginador de resultados se sitúan debajo. El anclaje comienza cuando el inicio del panel de Categorías llega debajo del encabezado, con independencia de la altura del banner.

El panel de Categorías comparte la transición reversible de los filtros en escritorio y móvil. Las opciones quedan fuera del foco mientras el panel está cerrado. La transición respeta la preferencia de movimiento reducido.

### Servicios Premium

`src/app/[locale]/servicios/page.jsx` carga la vista de `src/features/services/services-view.jsx`. Los componentes propios de la portada, los destacados y las tarjetas están en `src/features/services/components/`. El orden, los textos en español e inglés y los nombres de fotos se editan en `src/mocks/services.js`. El catálogo de esta página tiene sus propios datos y el carrusel del Home sigue usando `src/mocks/home.js`.

Desde el admin, sube las fotos a la carpeta **Servicios**. El hero admite `hero.jpg` y cada tarjeta complementaria busca `<id>.jpg` cuando no tiene un nombre configurado. Mientras falte la foto oficial, se muestra la ilustración disponible con el aviso «Imagen ilustrativa». Los botones de ubicación de los destacados abren el directorio del centro comercial.

Los tres destacados de Servicios se apilan al desplazarse. Comparten una altura y se fijan debajo del encabezado con `position: sticky` hasta el final de su lista. La tarjeta siguiente cubre la anterior. En ventanas bajas o con movimiento reducido, las tarjetas se muestran en su flujo habitual.

`src/features/services/components/featured-service-list.jsx` revela de izquierda a derecha la foto de APH y NIDO mientras su tarjeta sube sobre la anterior. La foto parte oculta y se revela por completo desde el borde izquierdo. La altura y las proporciones de la foto se conservan. El recorte se invierte al volver hacia arriba y la foto se muestra completa con movimiento reducido o en ventanas bajas.

### Plan Maestro

`src/app/[locale]/plan-maestro/page.jsx` carga los datos con `src/services/master-plan.js` y delega la presentación a `src/features/master-plan/master-plan-view.jsx`. La portada, las fotos, la línea de tiempo y sus tarjetas se definen en `src/features/master-plan/components/`. Se conserva el encabezado y el pie del sitio.

`src/mocks/master-plan.js` contiene textos, fotos, cifras, iconos, estado, etapa, orden y visibilidad de cada proyecto en español e inglés. El servicio espera ese mismo contrato de `/master-plan` cuando se configure la API REST. Los datos de muestra se usan mientras el backend no esté configurado. Desde el admin de imágenes, la carpeta **Plan Maestro** acepta `hero.jpg`, `cierre.jpg` y el nombre indicado por cada proyecto. Si falta la foto individual de un proyecto, se encuadra su fotografía dentro del pendón institucional. La portada y el cierre usan por defecto las fotos de fachada y panorámica publicadas en la [sección Somos de Premium Plaza](https://ccpremiumplaza.com/somos/).

La línea avanza hasta el 68 % de la altura visible según la posición real del documento. Los nodos se activan al alcanzarlos y las tarjetas aparecen desde su lado de la línea. La posición y la aparición se recalculan al subir o redimensionar. Con movimiento reducido, se muestra el recorrido completo. En móvil, la línea se sitúa a la izquierda para dejar espacio a las tarjetas.
