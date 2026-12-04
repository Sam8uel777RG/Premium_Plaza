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
| Eventos, servicios y visita | Los componentes en `src/features/home/components/` muestran los eventos destacados, los servicios y la ubicación. El popup registra por ID el cierre de cada promoción en la sesión de la pestaña. |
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
