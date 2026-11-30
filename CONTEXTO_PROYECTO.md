# CONTEXTO DEL PROYECTO — NO LIMITS

> **Documento de Contexto Maestro y Traspaso de Sesión**  
> **Proyecto:** Landing Page Oficial — NO LIMITS Sports Nutrition  
> **Ubicación:** `c:\Users\usuario\Desktop\NoLimitsPage`  
> **Fecha de actualización:** 15 de Noviembre de 2026  
> **Estado:** Fase de Revisión Final y Control de Calidad completada (Etapas 1, 2, 3 y 4 aprobadas e implementadas al 100%)

---

## 1. Objetivo y Finalidad de la Página Web

**NO LIMITS** es una marca de nutrición y suplementación deportiva de alto rendimiento y grado competitivo. 

### Finalidad Principal
- Funcionar como la **vidriera digital oficial y catálogo interactivo** de la marca.
- Transmitir de forma inmediata una **identidad visual premium, atlética, sobria y sofisticada** (alejada de plantillas baratas, estilos gamer o estéticas de gimnasio improvisado).
- Facilitar la **conversión comercial y el asesoramiento directo** canalizando consultas y pedidos a través de **WhatsApp** y un formulario de contacto directo.
- No utiliza actualmente pasarelas de pago automatizadas, cuentas de usuario ni backend con base de datos: es una **Single Page Application (SPA) estática de alto rendimiento**, diseñada para carga ultrarrápida sin dependencias complejas.

### Valores de Marca
- Disciplina y constancia atlética.
- Precisión técnica y formulación con dosis activas reales (sin mezclas propietarias engañosas ni rellenos).
- Excelencia, estética de lujo y sobriedad cinematográfica.

---

## 2. Estructura y Organización de Archivos

El proyecto está organizado en una arquitectura limpia, modular y desacoplada de dependencias externas:

```text
NoLimitsPage/
│
├── index.html                           # Landing page principal (Hero, Filosofía, Teaser Catálogo, Contacto)
├── catalogo.html                        # Página dedicada del catálogo con filtros interactivos y productos
├── CONTEXTO_PROYECTO.md                 # Este documento de referencia y traspaso
├── contexto_del_proyecto_no_limits.md  # Especificaciones de diseño originales
│
├── css/
│   └── styles.css                       # Sistema de diseño, tokens, componentes, WCAG, filtros y media queries
│
├── js/
│   ├── products-data.js                 # Base de datos estructurada y desacoplada de los 11 productos
│   └── main.js                          # Lógica vanilla JS (buscador, filtros dinámicos, render, menú, form)
│
└── assets/
    └── images/
        ├── logo-brand.png               # Logo oficial provisto (isotipo + texto)
        ├── logo-emblem.png              # Isotipo oficial extraído y optimizado (elimina redundancia)
        ├── hero-presentation.jpg        # Gráfica oficial de lanzamiento del Hero
        ├── gym-bg.jpg                   # Fotografía de fondo oscurecida con viñeta
        ├── iso-whey.svg                 # Mockup vectorial SVG oficial: ISO Whey Pure
        ├── creatine.svg                 # Mockup vectorial SVG oficial: Creapure Ultra
        ├── pre-workout.svg              # Mockup vectorial SVG oficial: Apex Pre-Workout
        ├── omega-ultra.svg              # Mockup vectorial SVG oficial: Omega-3 Pro IFOS
        └── products/                    # Fotografías oficiales de productos
            ├── citrato-magnesio.jpg
            ├── colageno-magnesio-pgn.jpg
            ├── collagen-star-nutrition.jpg
            ├── enaccion-multivitaminico.jpg
            ├── l-carnitine-1000.jpg
            ├── lipo-xtreme.jpg
            ├── omega-3-fish-oil.jpg
            ├── testo-prmx.jpg
            └── whey-protein-bar.jpg
```

---

## 3. Tecnologías Utilizadas

- **HTML5 Semántico:** Estructura estructurada con `<header>`, `<main>`, `<section>`, `<article>`, `<nav>`, `<footer>` y atributos de accesibilidad ARIA (`aria-label`, `aria-hidden`, `aria-expanded`).
- **CSS3 Moderno:**
  - Variables y Custom Properties CSS (`:root`) para tokens de color, tipografía, transiciones y espaciados.
  - Flexbox y CSS Grid para layouts fluidos y bidimensionales.
  - Efectos visuales de superficie: `backdrop-filter: blur(12px-14px)` para efecto frosted glass translúcido.
  - Degradados metálicos lineales (`linear-gradient`) y radiales (`radial-gradient`).
  - Accesibilidad WCAG AA (`:focus-visible`, `@media (prefers-reduced-motion: reduce)`).
- **JavaScript (ES6+ Vanilla):** Sin frameworks pesados (cero dependencias de Node.js, React o librerías de terceros). Ejecución 100% nativa y ligera en el navegador del cliente.
- **Tipografías Web (Google Fonts):**
  - **Outfit (700 Bold, 800 ExtraBold, 900 Black):** Tipografía de impacto geométrica para titulares principales, nombres de marca y métricas.
  - **Inter (400 Regular, 500 Medium, 600 SemiBold):** Tipografía de interfaz y lectura técnica para descripciones, fichas, botones y formularios.
- **Gráficos Vectoriales SVG:** Íconos y mockups de empaques deportivos ultralivianos y nítidos en cualquier densidad de píxeles (Retina / 4K).

---

## 4. Diseño Visual e Identidad de Marca

### Paleta de Colores Oficial (Tokens HEX)
| Rol | Token / Código HEX | Uso / Función |
| :--- | :--- | :--- |
| **Fondo Base** | `#08090C` (Negro Obsidiana) | Fondo general; evita el negro plano `#000` para generar profundidad cinematográfica. |
| **Fondo Alterno** | `#0E1015` | Superficies de elevación y contrastes secundarios. |
| **Superficie / Cards** | `rgba(16, 18, 24, 0.88)` | Tarjetas con `backdrop-filter: blur(12px)`. |
| **Acento Primario** | `#D4AF37` (Oro Olímpico Cepillado) | Botones primarios, acentos activos, badges y bordes destacados. |
| **Gradiente Oro** | `linear-gradient(135deg, #FFF0BD 0%, #D4AF37 50%, #A37016 100%)` | Resaltados tipográficos y barras de hover de tarjetas. |
| **Acento Secundario** | `#E2E8F0` / `#94A3B8` (Plata Titanio) | Botones secundarios, bordes sutiles y contraste frío que equilibra el oro. |
| **Texto Primario** | `#FFFFFF` | Titulares, nombres de productos y precios. |
| **Texto Secundario** | `#94A3B8` | Párrafos y descripciones técnicas. |
| **Bordes Neutros** | `rgba(255, 255, 255, 0.08)` | Delimitaciones discretas de tarjetas y separadores de sección. |

### Componentes de UI Clave
1. **Botón Oro Primario (`.btn-gold`):** Gradiente dorado, texto oscuro `#08090B`, peso 800, mayúsculas, elevación en hover con sombra difusa y micro-interacción `:active` (`scale(0.98)`).
2. **Botón Plata Secundario (`.btn-silver`):** Fondo translúcido blanco al 6%, borde blanco al 25%, texto blanco, efecto de iluminación en hover.
3. **Botón de Acción de Producto (`.btn-product-action`):** Botón horizontal completo con texto visible "CONSULTAR" y flecha SVG, con altura mínima táctil de 44px (eliminó la antigua flecha solitaria ambigua).
4. **Botón Flotante de WhatsApp (`.floating-whatsapp-btn`):** FAB fijo inferior derecho (54px en desktop, 48px en móvil), fondo carbón, borde oro, halo de resplandor, con tooltip lateral en desktop y espaciado de seguridad en footer móvil.
5. **Tarjetas de Producto y Filosofía (`.product-card`, `.pillar-card`):** Fondo grafito translúcido con desenfoque vítreo, borde de 1px a 0.08 de opacidad, línea superior dorada reactiva al hover (`::before`), y elevación fluida `translateY(-5px)`.

---

## 5. Funcionalidades Ya Implementadas

- **Navegación Fluida (Smooth Scroll):** Desplazamiento animado suave entre las secciones `#hero`, `#catalogo`, `#marca` y `#contacto`.
- **Header Reactivo con Scroll:** Se oscurece progresivamente agregando borde dorado y sombra de profundidad (`.scrolled`) al superar los 40px de scroll vertical.
- **Menú Drawer Móvil con Backdrop Táctil:**
  - Botón hamburguesa accesible (`aria-expanded`, `aria-label`).
  - Menú desplegable con efecto blur oscuro.
  - Cierre automático al tocar cualquier enlace de navegación o al pulsar el fondo semitransparente (`#navBackdrop`).
  - Bloqueo de scroll del body (`body.menu-open`) para prevenir desplazamientos fantasma de fondo.
- **Página Dedicada de Catálogo (`catalogo.html`) con Buscador, Filtros y Renderizado Dinámico:**
  - Base de datos estructurada en `js/products-data.js` con 11 productos oficiales, especificaciones y precios de referencia (proteínas ~$55k, creatinas ~$28k y resto variado).
  - Buscador por texto en tiempo real con normalización de acentos, botón de borrado rápido y atajo con tecla `Escape`.
  - Filtros combinados instantáneos en JavaScript: *Todos*, *Proteínas & Barras*, *Fuerza & Rendimiento*, *Salud & Recuperación*, *Control de Peso*.
  - Estado vacío ("Sin Coincidencias") con mensaje explicativo y botón para restablecer filtros al instante.
  - Encuadre estético perfeccionado: tarjetas con contenedor de imagen `aspect-ratio: 1 / 1`, fondo de estudio con viñeta, borde reactivo al hover y visualización completa sin recortes para fotos y mockups.
  - Enlaces de consulta directa que abren WhatsApp con el producto y precio precargados en el mensaje.
  - La página principal (`index.html`) queda limpia, enfocada en branding, con un banner teaser de acceso al catálogo.
- **Formulario de Contacto Interactivo:**
  - Validación de campos nativa.
  - Prevención de recarga (`event.preventDefault()`).
  - Simulación de envío con estado de botón deshabilitado y mensaje de confirmación visual inmediato (`.form-feedback`) que se oculta automáticamente a los 5 segundos.
  - Prevención de zoom automático molesto en iPhone (`font-size: 16px` en inputs para iOS Safari).
- **Acceso Directo WhatsApp (Línea Oficial Conectada: +54 9 2657 28-1365):**
  - Enlaces dinámicos `https://wa.me/5492657281365?text=...` con el producto y mensaje estructurado pre-cargados para iniciar la consulta comercial de forma directa y sin fricción.
- **Pie de Página Estructurado:**
  - 4 columnas con enlaces a fórmulas, compañía y transparencia.
  - Año de copyright dinámico mediante JavaScript (`#currentYear`).
  - Botón "Volver arriba" (`.scroll-top-link`) con margen de seguridad para evitar colisión con el botón flotante de WhatsApp.

---

## 6. Decisiones Importantes Tomadas Durante el Desarrollo

1. **Extracción del Isotipo de Marca (`logo-emblem.png`):**
   - El archivo provisto originalmente (`logo-brand.png`) contenía tanto el isotipo como la frase de marca. Al colocarlo en la barra de navegación junto al texto tipográfico HTML, se generaba una duplicación redundante y poco estética ("NO LIMITS NO LIMITS").
   - **Solución:** Se recortó quirúrgicamente el isotipo oficial a `assets/images/logo-emblem.png`, logrando una visualización nítida y una jerarquía limpia.
2. **Eliminación Total del Texto "SIN CONCESIONES":**
   - Por directiva explícita de diseño, se retiró de forma permanente ese eslogan de todos los títulos, badges y contenidos de la página.
3. **Rediseño del Call-to-Action en Tarjetas de Productos:**
   - La versión inicial contaba con un botón circular pequeño que sólo mostraba una flecha, lo cual perjudicaba la usabilidad y la tasa de conversión.
   - **Solución:** Se transformó en un botón horizontal descriptivo "CONSULTAR" de 44px de altura mínima táctil (cumpliendo estándares de usabilidad táctil).
4. **Remoción de los Badges "01 / PRINCIPIO" en Filosofía:**
   - En la sección `#marca`, los badges numerados rompían la sobriedad y la armonía visual de las tarjetas de pilares.
   - **Solución:** Se retiraron y se unificó el estilo de las tarjetas de pilares con la misma terminación estética de las tarjetas de producto (borde fino, línea dorada superior en hover).
5. **Solución a la Colisión del Footer con WhatsApp FAB:**
   - El botón flotante de WhatsApp tapaba parcialmente el enlace "Volver arriba" en resoluciones de escritorio y móviles.
   - **Solución:** Se agregó un padding de seguridad en el extremo derecho del footer en escritorio (`5.5rem`) y un padding inferior en móviles (`3.5rem`), garantizando 100% de legibilidad y clicabilidad independiente.
6. **Ajuste del Breakpoint del Menú Móvil a 992px:**
   - En tablets (entre 768px y 992px), los enlaces del menú colisionaban horizontalmente con el logo y el botón CTA. Se extendió la activación del menú hamburguesa hasta `992px`, protegiendo la navegación en todas las tablets.
7. **Accesibilidad WCAG AA y Micro-interacciones:**
   - Se ocultaron SVGs decorativos de los lectores de pantalla (`aria-hidden="true"`).
   - Se diseñaron anillos de foco dorados con `outline-offset: 3px` para navegación accesible por teclado.
   - Se añadió feedback físico táctil en botones (`:active` con escala `0.98`) y soporte para `prefers-reduced-motion`.
8. **Separación del Catálogo en una Página Dedicada (`catalogo.html`):**
   - Para no sobrecargar la portada y ofrecer una experiencia de compra limpia, el catálogo se estructuró en su propia página con filtros interactivos por objetivo y 11 productos con imágenes oficiales y precios referenciales (proteínas ~$55k, creatinas ~$28k y resto variado).
   - En la portada principal (`index.html`) se incorporó un banner teaser que conecta con el catálogo sin invadir el diseño general.
9. **Desacoplamiento de Datos, Buscador en Tiempo Real y Encuadre Estético 1:1:**
   - Se migró la información a `js/products-data.js` para desacoplar datos de la presentación visual.
   - Se incorporó una barra de búsqueda con normalización de caracteres (insensible a tildes y mayúsculas), filtros combinados, estado vacío con botón de restablecimiento y contador dinámico.
   - Se calibró `.product-image-wrap` con `aspect-ratio: 1 / 1` y fondo de estudio con viñeta, logrando que tanto las fotos de afiche como los mockups SVG luzcan perfectamente encajados, proporcionados y sin recortes indeseados.

---

## 7. Estado del Plan de Revisión y Calidad

- **Etapa 1 (Resuelta y aprobada):** Colisión Footer-WhatsApp corregida y menú tablet calibrado a 992px.
- **Etapa 2 (Resuelta y aprobada):** Limpieza estética de la sección Filosofía (eliminados los títulos "01/principio" y unificadas las tarjetas).
- **Etapa 3 (Resuelta y aprobada):** Accesibilidad WCAG AA, focos visibles dorados, feedback táctil y movimiento reducido.
- **Etapa 4 (Resuelta e implementada):** **Adaptación móvil y ergonómica fina.**
  - Las métricas del Hero se unificaron en una grilla horizontal compacta de 3 columnas (`repeat(3, 1fr)`) en celulares y tablets, optimizando la altura vertical.
  - La grilla de catálogo muestra 2 columnas ordenadas en pantallas intermedias (576px a 992px) y 1 columna completa en móviles pequeños.
  - El espaciado vertical de secciones en móvil se redujo a un ritmo ergonómico (`3.75rem - 4.5rem`).
  - Botón hamburguesa calibrado a touch target mínimo de 44x44px.
  - El diseño en computadoras (`> 992px`) se mantuvo **100% intacto y sin ninguna alteración**.

---

## 8. Próximos Pasos Recomendados (Post-Lanzamiento Comercial)

1. **Conexión de Canales Reales:**
   - Línea comercial oficial de WhatsApp conectada exitosamente (`+54 9 2657 28-1365` / `5492657281365`).
   - Formulario de contacto conectado como Generador de Consulta Estructurada directo a WhatsApp oficial (Alternativa A): valida datos, formatea la plantilla de consulta del lead y abre la conversación con el mensaje precargado sin requerir servidores ni exponer credenciales.
2. **Fotografía de Producto Real (Cuando esté disponible):**
   - Reemplazar los mockups vectoriales SVG por fotos de alta resolución con fondo transparente de los envases reales de NO LIMITS cuando salgan de producción.
3. **Metadatos y SEO Open Graph (Implementado):**
   - Vinculado favicon oficial con isotipo (`logo-emblem.png`) y etiquetas Open Graph / Twitter Card con `hero-presentation.jpg` en `index.html` y `catalogo.html` para previsualizaciones impecables al compartir el link en redes sociales y WhatsApp.
   - Sincronizado enlace de correo directo (`contacto@nolimits-demo.com`).

---
*Fin del documento CONTEXTO_PROYECTO.md — Listo para retomar en cualquier sesión de trabajo.*
