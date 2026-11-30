# NO LIMITS — Sports Nutrition

Sitio web oficial y catálogo interactivo de **NO LIMITS**, marca de suplementación deportiva de alto rendimiento y grado competitivo.

---

## ⚡ Características Principales

* **Portada Oficial (Hero):** Presentación de marca con estética sobria y prémium (paleta en oro metálico, negro obsidiana y plata).
* **Catálogo Dinámico e Interactivo:** 
  * Separación modular de datos en `js/products-data.js` con 11 productos catalogados.
  * Buscador en tiempo real por nombre, componentes y categorías con normalización de acentos.
  * Filtros dinámicos por objetivo: *Proteínas & Barras*, *Fuerza & Rendimiento*, *Salud & Recuperación* y *Control de Peso*.
  * Estado de *"Sin coincidencias"* (*Empty State*) con botón para restablecer filtros al instante.
* **Lead Generator y Enlace a WhatsApp Oficial:**
  * Botones de consulta individual en cada tarjeta de producto con mensaje estructurado.
  * Formulario de contacto con validaciones de front-end y derivación directa a la línea comercial de WhatsApp (`+54 9 2657 28-1365`).
* **Diseño 100% Responsive:**
  * Optimizado para computadoras de escritorio, tablets y teléfonos móviles.
  * Menú de navegación móvil con cortina (*backdrop*) y cierre táctil.
  * Tipografías de campos adaptadas a `16px` en celulares para evitar zoom forzado en iOS Safari.
* **Optimización Web & SEO:**
  * Favicon oficial (`logo-emblem.png`) vinculado para navegadores y accesos directos en celulares.
  * Metaetiquetas Open Graph y Twitter Cards para previsualización con imagen en WhatsApp y redes sociales.
  * Carga diferida (*lazy loading*) en imágenes de catálogo para un rendimiento veloz.

---

## 🛠️ Tecnologías Utilizadas

* **HTML5 Semántico:** Estructura limpia, accesible y optimizada para buscadores.
* **CSS3 Nativo:** Custom properties (variables de diseño), Flexbox, CSS Grid y Media Queries avanzadas.
* **JavaScript Moderno (ES6+ Vanilla):** Sin frameworks pesados; interactividad nativa y ligera.
* **Google Fonts:** Tipografías oficiales *Outfit* (títulos de impacto) e *Inter* (cuerpo de lectura).

---

## 📂 Estructura del Proyecto

```text
NoLimitsPage/
├── assets/
│   └── images/
│       ├── products/              # Fotografías de productos del catálogo
│       ├── hero-presentation.jpg  # Imagen de portada y previsualización OG
│       ├── logo-emblem.png        # Isotipo oficial y favicon
│       └── *.svg                  # Ilustraciones vectoriales
├── css/
│   └── styles.css                 # Hoja de estilos central y responsive
├── js/
│   ├── main.js                    # Motor interactivo del catálogo y formulario
│   └── products-data.js           # Base de datos desacoplada de productos
├── index.html                     # Página principal de entrada
├── catalogo.html                  # Página dedicada del catálogo
├── .gitignore                     # Configuración de exclusión para Git
└── README.md                      # Documentación del proyecto
```

---

## 🚀 Cómo Visualizar el Proyecto Localmente

Al ser un sitio web estático nativo, no requiere comandos de compilación ni instalación de dependencias:

1. Cloná o descargá este repositorio en tu computadora.
2. Hacé doble clic en el archivo `index.html` para abrirlo en tu navegador favorito (Chrome, Edge, Safari, Firefox).
3. *(Opcional)* Si usás Visual Studio Code, podés hacer clic derecho sobre `index.html` y seleccionar **"Open with Live Server"**.

---

## 📄 Derechos

© 2026 **NO LIMITS Sports Nutrition**. Todos los derechos reservados.
