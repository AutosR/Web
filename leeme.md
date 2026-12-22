# Autos R

Sitio web estático para la venta de vehículos. Está construido con HTML, CSS y JavaScript nativos. El inventario se lee desde `autos.json`; no utiliza base de datos, servidor propio, paquetes de pago ni frameworks.

La carpeta está preparada para publicarse en Firebase Hosting en el proyecto `autosr-da29f`.

## Dirección visual y de experiencia

El sitio se plantea como una página comercial para personas que están evaluando comprar o cambiar de vehículo. La jerarquía es editorial y asimétrica, con base grafito, superficies sobrias y un único acento rojo. La propuesta prioriza una llamada principal, contenido directo, ocho secciones distintas y movimiento moderado: respuestas rápidas en botones, transiciones cortas en fichas y respeto por la preferencia de movimiento reducido del dispositivo.

La composición se implementa con CSS nativo y reglas de diseño adaptables desde pantallas pequeñas. No se usan tarjetas repetitivas para los beneficios ni se inventan vehículos, ubicaciones, empleados o cifras comerciales.

## 1. Estructura de carpetas y archivos

```text
autosr/
├── index.html
├── estilos.css
├── app.js
├── autos.json
├── legal.html
├── 404.html
├── sitemap.xml
├── robots.txt
├── firebase.json
├── .firebaserc
├── leeme.md
├── fotos/
│   ├── portada.webp
│   ├── peritaje.webp
│   └── interior.webp
├── videos/
│   └── leerme.md
└── iconos/
    └── favicon.svg
```

| Archivo o carpeta | Función |
| --- | --- |
| `index.html` | Página principal, catálogo, filtros, beneficios, ubicación y formulario. |
| `estilos.css` | Diseño adaptable, colores, tipografía, estados y movimiento. |
| `app.js` | Lee el inventario, filtra vehículos, abre las fichas, calcula cuotas y gestiona los contactos y las cookies. |
| `autos.json` | Lista de vehículos. Se entrega vacía: `[]`. |
| `legal.html` | Aviso legal, política de privacidad y política de cookies. |
| `404.html` | Página propia para direcciones que no existen. |
| `sitemap.xml` | Direcciones principales para buscadores. |
| `robots.txt` | Reglas de rastreo y dirección del mapa del sitio. |
| `firebase.json` | Configuración de Firebase Hosting, cabeceras y redirección. |
| `.firebaserc` | Selecciona el proyecto de Firebase `autosr-da29f`. |
| `fotos/` | Fotografía de portada y fotografías de los vehículos que agregues. |
| `videos/` | Videos locales de los vehículos. |
| `iconos/` | Favicon de Autos R. |

Las fotografías `fotos/portada.webp`, `fotos/peritaje.webp` y `fotos/interior.webp` son imágenes ambientales e ilustrativas del sitio. No representan vehículos a la venta, una sede real ni un servicio efectivamente prestado, y no se incorporan al catálogo.

## 2. Cómo agregar un vehículo

Abre `autos.json` con un editor de texto. El archivo se entrega exactamente como una lista vacía:

```json
[]
```

Para agregar el primer vehículo, reemplaza ese contenido por un objeto dentro de una lista. El siguiente bloque es una plantilla: sustituye todos los valores de ejemplo por datos reales y revisados antes de publicarlo. El precio y el kilometraje deben ser números, no textos.

```json
[
  {
    "id": "carro1",
    "marca": "Marca real",
    "linea": "Línea real",
    "modelo": 2024,
    "precio": 0,
    "kilometraje": 0,
    "transmision": "Automática",
    "combustible": "Gasolina",
    "color": "Color real",
    "ciudad": "Ciudad real",
    "descripcion": "Describe el estado, el equipamiento y los datos confirmados del vehículo.",
    "fotos": [
      "fotos/carro1a.jpg",
      "fotos/carro1b.jpg"
    ],
    "video": "videos/carro1.mp4",
    "destacado": false,
    "version": "Versión, si aplica",
    "carroceria": "Tipo de carrocería, si aplica",
    "cilindraje": "Cilindraje, si aplica",
    "motor": "Motor, si aplica",
    "puertas": "Número de puertas, si aplica",
    "traccion": "Tracción, si aplica"
  }
]
```

**Importante:** `precio: 0` está puesto solo para señalar dónde debes ingresar el precio real. El catálogo descarta registros con precio igual a cero. No publiques el ejemplo sin completar los datos.

### Campos del vehículo

| Campo | Tipo y uso |
| --- | --- |
| `id` | Texto único, corto, en minúsculas y solo con letras sin tildes o números. Ejemplo: `carro1`. No uses espacios, guiones ni guion bajo. |
| `marca` | Texto. Marca del vehículo. |
| `linea` | Texto. Línea o referencia comercial. |
| `modelo` | Número entero. Año modelo. |
| `precio` | Número entero en pesos colombianos, sin puntos ni símbolo de moneda. Ejemplo: `78500000`. |
| `kilometraje` | Número entero de kilómetros. |
| `transmision` | Texto. Usa un valor claro, por ejemplo `Automática` o `Mecánica`. |
| `combustible` | Texto. Ejemplo: `Gasolina`, `Diésel`, `Híbrido` o `Eléctrico`. |
| `color` | Texto. Color real del vehículo. |
| `ciudad` | Texto. Ciudad donde está disponible el vehículo. |
| `descripcion` | Texto breve y verificable. No agregues promesas o características que no hayas confirmado. |
| `fotos` | Lista de rutas locales. Cada ruta comienza por `fotos/`. Puede ser una lista vacía si todavía no has cargado fotografías. |
| `video` | Ruta local que comienza por `videos/`. Usa `""` si el vehículo no tiene video. |
| `destacado` | Valor lógico: `true` o `false`, sin comillas. |
| `version` | Opcional. Versión del vehículo. |
| `carroceria` | Opcional. Tipo de carrocería. |
| `cilindraje` | Opcional. Cilindraje del motor. |
| `motor` | Opcional. Descripción del motor. |
| `puertas` | Opcional. Cantidad de puertas. |
| `traccion` | Opcional. Tipo de tracción. |

El catálogo valida como obligatorios `id`, `marca`, `linea`, `modelo`, `precio`, `kilometraje`, `transmision`, `combustible`, `color`, `ciudad`, `descripcion` y `fotos`. Si falta un dato requerido o el precio no es mayor que cero, ese registro no se mostrará. Los campos técnicos opcionales solo aparecen en la ficha cuando tienen contenido.

### Agregar un segundo vehículo

Deja el primer objeto, escribe una coma después de su llave de cierre y pega el segundo objeto. No coloques una coma después del último objeto. Un archivo JSON no admite comentarios dentro de la lista.

Antes de guardar, comprueba que:

- Todo texto esté entre comillas dobles.
- Los números no tengan puntos de miles ni comillas.
- `true` y `false` estén escritos sin comillas.
- Cada vehículo tenga un `id` diferente.
- El archivo conserve los corchetes `[` y `]` que rodean la lista.

Al guardar `autos.json`, los filtros de marca, año, transmisión y precio se actualizan automáticamente. No necesitas editar `app.js` para agregar o quitar un vehículo.

## 3. Dónde guardar las fotografías

Guarda las fotografías directamente en la carpeta `fotos/`, que está en la raíz del proyecto.

Ejemplo de nombres para el primer vehículo:

```text
fotos/carro1a.jpg
fotos/carro1b.jpg
fotos/carro1c.webp
```

En el campo `fotos` escribe las rutas exactas:

```json
"fotos": [
  "fotos/carro1a.jpg",
  "fotos/carro1b.jpg",
  "fotos/carro1c.webp"
]
```

Recomendaciones:

1. Usa nombres cortos en minúsculas, sin espacios, tildes, guiones ni guion bajo.
2. Mantén una secuencia fácil de reconocer: `carro1a`, `carro1b`, `carro1c`; para el siguiente vehículo usa `carro2a`, `carro2b`.
3. Prefiere WebP. Si necesitas JPG, exporta con calidad aproximada de 80 a 85.
4. Para la galería, procura que el lado largo tenga entre 1400 y 1800 píxeles. Recorta antes de subir y evita archivos excesivamente pesados.
5. Usa fotografías propias o con licencia para publicación comercial. No uses fotos de otro vehículo.
6. Las imágenes `portada.webp`, `peritaje.webp` e `interior.webp` son recursos ambientales del diseño. No las agregues a la lista de fotos de un vehículo.

Las fotografías de las tarjetas se cargan de forma diferida y cada imagen recibe un texto alternativo construido con la marca, línea y modelo del vehículo.

## 4. Dónde guardar los videos

Guarda cada video en `videos/` y utiliza un nombre corto, por ejemplo:

```text
videos/carro1.mp4
```

Después escribe esta ruta en el vehículo:

```json
"video": "videos/carro1.mp4"
```

Para un vehículo sin video, deja el campo así:

```json
"video": ""
```

Se recomienda formato MP4 con video H.264 y audio AAC. Comprime el video antes de subirlo, conserva una resolución adecuada para celular y evita archivos de gran tamaño. El reproductor se carga sin descargar el video hasta que la persona decida reproducirlo.

## 5. Configurar WhatsApp y los datos de Autos R

Abre `app.js` y busca el objeto `configuracion`, que está al comienzo del archivo:

```javascript
const configuracion = {
  whatsapp: "",
  telefono: "",
  correo: "",
  ciudad: "",
  direccion: "",
  enlaceubicacion: "",
  fichagoogle: "",
  tasamensual: 1.6
};
```

Completa los datos reales:

- `whatsapp`: número con indicativo de país, solo dígitos. Para Colombia comienza por `57`. No agregues `+`, espacios ni paréntesis.
- `telefono`: teléfono público que deseas mostrar en la sección de ubicación.
- `correo`: correo de atención al cliente.
- `ciudad`: ciudad real de la sede o zona de atención.
- `direccion`: dirección real de la sede.
- `enlaceubicacion`: enlace público de Google Maps con el punto exacto. Puede quedar vacío si aún no existe.
- `fichagoogle`: enlace público de la ficha de Autos R en Google. No pegues aquí un enlace de administración privado.
- `tasamensual`: tasa mensual de ejemplo para la calculadora de fichas. El valor inicial de `1.6` es una simulación editable, no una tasa ofrecida por Autos R ni por una entidad financiera.

Ejemplo de formato para WhatsApp, no es un número de Autos R:

```javascript
whatsapp: "573001112233"
```

Si el número está vacío, los enlaces de WhatsApp llevan a la sección de contacto y el formulario explica que falta configurarlo. No se ha inventado un teléfono para la empresa. Cuando agregues el número real, los botones abrirán WhatsApp con mensajes preparados y, desde una ficha, con la marca, línea y modelo del vehículo.

El formulario incluye validación del navegador, un campo trampa invisible y una espera mínima entre intentos. No envía datos a una base de datos ni a un servidor propio. El navegador prepara el mensaje y la persona decide enviarlo desde WhatsApp. La autorización de tratamiento de datos es obligatoria para preparar el mensaje. Al no existir un servidor, estas medidas reducen automatizaciones simples, pero no equivalen a un servicio de verificación ni bloquean abusos sofisticados; no debe entenderse como protección infalible contra el correo no deseado.

## 6. Configuración de Firebase incluida

El archivo `.firebaserc` ya apunta al proyecto:

```text
autosr-da29f
```

El archivo `firebase.json` publica la carpeta raíz, configura las cabeceras de seguridad, evita mantener el inventario en caché y define la página `404.html`. La configuración no crea ni utiliza Firestore, Realtime Database, Cloud Functions ni almacenamiento de vehículos.

La configuración web que compartiste está integrada al inicio de `app.js`, dentro de `configuracionfirebase`. El sitio es estático y no necesita importar el SDK de Firebase para mostrar el contenido ni para publicar en Hosting. El identificador de medición se usa para activar Google Analytics 4 después de aceptar las cookies.

### Requisitos para publicar desde Windows

Instala una versión vigente de Node.js, que incluye npm. Después abre PowerShell o la terminal de Windows en la carpeta del proyecto.

Instala la herramienta de Firebase una sola vez:

```powershell
npm install -g firebase-tools
```

Inicia sesión con la cuenta que tiene acceso al proyecto:

```powershell
firebase login
```

Verifica que el proyecto esté disponible:

```powershell
firebase projects:list
```

Selecciona el proyecto configurado:

```powershell
firebase use autosr-da29f
```

Publica únicamente el sitio web:

```powershell
firebase deploy --only hosting
```

Firebase mostrará la dirección de Hosting cuando termine la publicación. Para este proyecto, la dirección predeterminada esperada es:

```text
https://autosr-da29f.web.app
```

Si Firebase indica que el sitio de Hosting aún no existe, abre Firebase Console, entra al proyecto `autosr-da29f` y habilita Hosting. También puedes inicializar Hosting desde la carpeta del proyecto con `firebase init hosting`, seleccionando el proyecto existente y conservando la carpeta pública `.`. No reemplaces los archivos de configuración que ya vienen preparados sin revisar sus valores.

### Probar localmente antes de publicar

Desde PowerShell, dentro de la carpeta `autosr`, ejecuta:

```powershell
py -m http.server 8000
```

Abre esta dirección en el navegador:

```text
http://localhost:8000
```

Para detener el servidor local, vuelve a la terminal y presiona `Ctrl + C`. La lectura de `autos.json` usa `fetch`, por eso conviene probar mediante un servidor local y no abriendo `index.html` directamente como archivo.

## 7. HTTPS y cabeceras de seguridad

Firebase Hosting sirve los sitios mediante HTTPS y redirige el tráfico HTTP a HTTPS. Además:

- `firebase.json` envía la cabecera `Strict-Transport-Security` y otras cabeceras de seguridad.
- La política de seguridad del contenido actualiza solicitudes de recursos inseguros a HTTPS.
- `app.js` contiene una redirección adicional a HTTPS para visitas externas que lleguen por HTTP. La redirección se omite en `localhost` para permitir pruebas locales.

No cambies el dominio en el sitemap hasta confirmar el dominio público que quedó activo. Si conectas un dominio propio, actualiza también los enlaces canónicos, las direcciones del bloque de datos estructurados, `sitemap.xml` y `robots.txt`.

## 8. Google Analytics 4 y aviso de cookies

El identificador de medición que compartiste ya está en `configuracionfirebase.measurementid` dentro de `app.js`:

```javascript
measurementid: "G-M67PKWQM76"
```

El sitio carga el script de Google Analytics solo cuando la persona pulsa **Aceptar** en el aviso de cookies. Si pulsa **Rechazar**, el código de medición no se ejecuta. La decisión se guarda en el almacenamiento local del navegador.

Para conectar otra propiedad de medición, reemplaza el identificador por el que aparece en la configuración de flujo web de Google Analytics 4. No pegues contraseñas, claves privadas ni credenciales de cuenta en `app.js`.

Antes de publicar, entra a la propiedad de Analytics y confirma que el flujo web use el mismo dominio público que vas a publicar. Revisa también la política de privacidad y la configuración de conservación de datos.

## 9. Conectar la ficha de Google Business Profile

1. Entra a [Google Business Profile](https://business.google.com/).
2. Inicia sesión con la cuenta que administrará la empresa.
3. Crea o reclama la ficha de Autos R y completa el nombre comercial, categoría, teléfono, dirección o área de servicio, horarios y demás información real.
4. Completa el proceso de verificación que Google solicite.
5. Copia el enlace público de la ficha una vez esté visible para los clientes.
6. Pega ese enlace en `configuracion.fichagoogle` dentro de `app.js`.
7. Pega el enlace del punto exacto de Google Maps en `configuracion.enlaceubicacion`.
8. Publica los cambios otra vez con `firebase deploy --only hosting`.

Mientras no agregues el enlace público, el pie de página muestra una entrada para conectar o administrar la ficha. No se presenta una ubicación inventada ni un enlace que aparente ser la ficha ya verificada de Autos R.

## 10. Aviso legal y datos que debes completar

`legal.html` contiene el aviso legal, la política de tratamiento de datos personales y la política de cookies con referencias al marco colombiano, incluida la Ley 1581 de 2012 y el Estatuto del Consumidor.

Antes de poner el sitio en producción, reemplaza todos los campos entre corchetes con la información oficial de la empresa: razón social, NIT, domicilio, dirección de notificación, correo para privacidad, teléfono y fecha de vigencia de la política. Define también quién recibe y responde las consultas y reclamos de datos personales.

El texto es una base de implementación, no una certificación de cumplimiento legal. Las obligaciones concretas dependen de la razón social, las operaciones comerciales, los canales utilizados y los datos que Autos R decida tratar. Solicita revisión jurídica antes del lanzamiento.

## 11. Buscador, ficha y calculadora

- Los filtros se construyen a partir de las marcas, años y transmisiones presentes en `autos.json`.
- El precio se filtra por topes en pesos colombianos.
- La ficha se abre en un diálogo accesible y se puede cerrar con el botón, al pulsar fuera del panel o con la tecla `Esc`.
- Las fotos permiten avanzar y retroceder con botones y gesto horizontal táctil.
- El video se muestra solo si la ruta existe en `videos/`.
- La ficha presenta los campos técnicos opcionales solo cuando tienen contenido.
- La calculadora permite ajustar cuota inicial, tasa mensual y plazo. La tasa es editable y está señalada como ejemplo. No representa una oferta ni garantiza una aprobación.

## 12. SEO, accesibilidad y rendimiento

- Cada HTML tiene su título y descripción propios.
- `index.html` incluye datos estructurados `AutoDealer`. Cuando agregues vehículos válidos, `app.js` construye datos estructurados `Vehicle` para el inventario publicado.
- `sitemap.xml` y `robots.txt` están en la raíz.
- El favicon está en `iconos/favicon.svg` y se enlaza desde las tres páginas.
- Las imágenes de los vehículos reciben textos alternativos descriptivos y utilizan carga diferida y decodificación asíncrona.
- La fotografía principal se precarga para ayudar a la carga inicial.
- El diseño se adapta a pantallas pequeñas, usa etiquetas visibles en los formularios, estados de foco y movimiento reducido cuando el dispositivo lo solicita.
- No se descargan fuentes externas, bibliotecas de iconos, paquetes JavaScript ni frameworks.

Los enlaces locales utilizados por la navegación apuntan a páginas o secciones incluidas en el proyecto. Después de cambiar el dominio, actualiza los enlaces canónicos y los archivos de indexación.

## 13. Revisión de las 20 reglas del lanzamiento

| Regla | Implementación |
| --- | --- |
| Aviso legal | `legal.html#aviso`, con datos de identificación de la empresa pendientes de completar. |
| Política de privacidad | `legal.html#privacidad`, basada en la Ley 1581 de 2012; faltan los datos oficiales y el canal de privacidad de Autos R. |
| Aviso de cookies | Banner aceptar/rechazar en las tres páginas; preferencia guardada en almacenamiento local. |
| HTTPS | Firebase Hosting sirve el sitio por HTTPS; `firebase.json` aporta HSTS y actualización de solicitudes inseguras. `app.js` incluye una redirección de respaldo. |
| Títulos y descripciones | Metadatos diferenciados en `index.html`, `legal.html` y `404.html`. |
| Datos estructurados | `AutoDealer` en el encabezado de cada página y `Vehicle` generado para cada vehículo válido del inventario. |
| Sitemap y rastreo | `sitemap.xml` y `robots.txt` en la raíz. |
| Ficha de Google | Enlaces en ubicación y pie de página; agrega el enlace público real en `configuracion.fichagoogle`. |
| Favicon | `iconos/favicon.svg`, enlazado desde las tres páginas. |
| Texto alternativo | Texto alternativo en las imágenes editoriales y generación automática para las fotos del catálogo y la galería. |
| Optimización de imágenes | Archivos WebP locales, carga diferida y decodificación asíncrona para imágenes secundarias; la portada se precarga. |
| Velocidad | Sin bibliotecas bloqueantes, fuentes remotas, marcos de trabajo ni paquetes JavaScript. |
| Contraste | Se revisaron los colores de texto, enlaces, campos y botones en tema claro y oscuro; las combinaciones principales cumplen el nivel AA. |
| Adaptación móvil | Reglas base para pantallas pequeñas, ampliación desde 768 px, menú táctil y galería con gesto horizontal. La inspección visual automatizada del navegador no pudo ejecutarse en este entorno. |
| Página 404 | `404.html`, reconocida por Firebase Hosting. |
| Enlaces internos | Se comprobaron las anclas y los archivos locales de las tres páginas. |
| Protección básica del formulario | Campo trampa, validación nativa y límite de frecuencia local; no sustituye una defensa de servidor contra ataques sofisticados. |
| WhatsApp | Botones visibles con mensajes preparados; activa el envío al completar el número real en `configuracion.whatsapp`. |
| Analítica | Google Analytics 4 con el identificador entregado; el script se carga de forma asíncrona después de aceptar cookies. |
| Llamada principal | El primer llamado del inicio es `Ver catálogo`; los enlaces de navegación y los accesos a WhatsApp conservan etiquetas coherentes. |

La comprobación automática cubrió la sintaxis de JavaScript, las estructuras JSON y XML, los identificadores duplicados, las anclas y la existencia de los recursos locales. La prueba visual completa debes hacerla también en tu navegador, en escritorio y celular, siguiendo el procedimiento de prueba local de esta guía.

## 14. Qué es gratis y qué no está incluido

El código no tiene dependencias de pago y el sitio no requiere una base de datos. Firebase Hosting dispone de un nivel sin costo sujeto a los límites y condiciones vigentes de Google. El dominio personalizado, si compras uno, tiene un costo propio. Superar las cuotas gratuitas de una plataforma o activar servicios adicionales puede generar cobros.

El proyecto no incluye un sistema de administración, un panel para cargar vehículos, una base de datos, procesamiento de pagos, firma digital ni envío de formularios a un servidor. Para actualizar el inventario, edita `autos.json`, sube las fotos y videos y vuelve a publicar Hosting.

## 15. Lista de revisión antes del lanzamiento

- [ ] Completar WhatsApp, teléfono, correo, ciudad y dirección en `app.js`.
- [ ] Agregar los enlaces públicos de Maps y Google Business Profile cuando existan.
- [ ] Reemplazar los datos entre corchetes de `legal.html` y solicitar revisión jurídica.
- [ ] Revisar que `autos.json` siga siendo `[]` hasta que existan vehículos reales listos para publicar.
- [ ] Comprobar los nombres y las rutas de todas las fotos y videos.
- [ ] Confirmar que el identificador de Google Analytics corresponde a la propiedad correcta.
- [ ] Probar aceptar y rechazar cookies en una ventana privada.
- [ ] Probar formulario, campo trampa, validación y espera entre envíos.
- [ ] Probar menú, filtros, ficha, galería, video y calculadora en escritorio y celular.
- [ ] Confirmar el dominio final y actualizar `sitemap.xml`, `robots.txt` y los enlaces canónicos.
- [ ] Publicar con `firebase deploy --only hosting`.

---

Proyecto preparado para Autos R. El inventario inicial permanece vacío y no se publican vehículos ficticios.
