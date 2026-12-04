# Centro Comercial Premium Plaza

Monorepositorio del sitio público, la API y el panel administrativo. JavaScript será el lenguaje principal.

## Estructura inicial

```text
/srv/premium-plaza/
├── frontend/
├── backend/
├── admin/
├── infrastructure/
├── docs/
├── .gitignore
└── README.md
```

### Sitio público

`frontend/` usará React, Next.js con App Router y Tailwind CSS. El sitio será adaptable a distintos tamaños de pantalla y tendrá contenido en español e inglés. Cada idioma tendrá navegación, contenido y metadatos SEO coherentes. Se priorizarán la accesibilidad y el rendimiento desde los primeros componentes.

Las rutas se ubicarán en `src/app/`. Los componentes compartidos, las funcionalidades, las traducciones, los datos simulados y el acceso a datos se organizarán en sus carpetas correspondientes. El sitio cubrirá inicio, marcas, servicios, eventos, noticias, plan maestro, sostenibilidad, mapa, contacto y PQRSF. Durante la primera etapa, las funcionalidades obtendrán sus datos simulados a través de la capa de acceso a datos para facilitar la integración posterior con la API.

### API

`backend/` expondrá una API REST con Node.js y Express. Prisma gestionará el acceso a PostgreSQL, las migraciones y la carga inicial de datos.

Los módulos de negocio seguirán Clean Architecture. El dominio contendrá entidades y contratos de repositorio, con independencia de Express, Prisma y otras dependencias externas. La aplicación contendrá casos de uso y DTO. La infraestructura implementará los contratos de persistencia. La presentación HTTP agrupará rutas, controladores y validadores. Los casos de uso dependerán de los contratos del dominio y recibirán las implementaciones al componer la aplicación.

Los módulos previstos son autenticación, usuarios, roles, banners, marcas, categorías, servicios, eventos, noticias, plan maestro, sostenibilidad, PQRSF y configuración.

### Panel administrativo

`admin/` usará React, Vite y Tailwind CSS. Consumirá la API REST para gestionar el contenido dinámico del sitio público con autenticación y permisos por rol. Las pantallas se organizarán por funcionalidad, con componentes reutilizables y acceso a la API agrupado en servicios.

### Infraestructura y documentación

`infrastructure/` alojará la configuración de Nginx cuando corresponda. Los archivos de Docker y Compose se incorporarán conforme avance cada fase, con configuraciones previstas para desarrollo y producción. Git y GitHub se usarán para el control de versiones. `docs/` alojará las decisiones arquitectónicas. Los servicios del proyecto se configurarán de forma que se preserven los servicios y contenedores existentes del servidor.

## Identidad visual

Montserrat será la tipografía principal. Los componentes usarán variables globales y tokens de diseño para centralizar la paleta institucional.

| Uso | Color |
| --- | --- |
| Negro principal | `#191919` |
| Blanco | `#FFFFFF` |
| Azul principal | `#004D77` |
| Morado | `#412063` |
| Gris | `#999999` |
| Negro para textos | `#000000` |
| Azul grisáceo | `#829CAA` |
| Naranja | `#FA8F03` |

## Fases

1. Configuración del entorno.
2. Frontend público con datos simulados.
3. Análisis de los requisitos de información.
4. Modelado de la base de datos.
5. Desarrollo del backend.
6. Integración del frontend con la API.
7. Desarrollo del panel administrativo.
8. Pruebas funcionales, de seguridad y de rendimiento.
9. Despliegue en producción.

## Convenciones

Usar nombres en inglés para archivos de código, variables y funciones. Aplicar SOLID, DRY, KISS y separación de responsabilidades con componentes reutilizables. Mantener las credenciales fuera del código y versionar únicamente plantillas de entorno con valores ficticios. Crear las subcarpetas y los archivos de cada módulo a medida que se implementen.

Para iniciar el frontend se requerirá una versión LTS de Node.js compatible con Next.js y un gestor de paquetes como npm. Next.js, React y Tailwind CSS se incorporarán durante la inicialización, cuando se autorice esa fase. [Requisitos oficiales de Next.js](https://nextjs.org/docs/app/getting-started/installation).
