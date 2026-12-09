# Especificación de Diseño y Arquitectura — Bocado Rápido (`spec.md`)

Este documento es la fuente única de verdad para el diseño visual, la arquitectura funcional, los activos multimedia y las reglas de implementación de **Bocado Rápido**. Cualquier agente o desarrollador que modifique o amplíe la aplicación debe ceñirse estrictamente a estas especificaciones.

---

## 1. Identidad y Propósito del Producto

- **Nombre de la app:** `Bocado Rápido`
- **Idioma de la interfaz y contenido:** Español (`lang="es"`).
- **Propuesta de valor:** Aplicación web todo-en-uno para amantes de la comida rápida que une dos pilares:
  1. **Radar exterior (Cupones, 2x1 y Menú Secreto):** Centraliza descuentos activos por día de la semana y guías paso a paso para pedir combinaciones personalizadas en caja o app.
  2. **Fast Food Fantasía en casa (≤ 15 min):** Recetas rápidas de comida rápida con estética y colores fantasía, emparejamiento inteligente según ingredientes en despensa, lista de compras automática y temporizadores regresivos por paso.
- **Principios de alcance:**
  - Sin fricción de registro ni pantallas de login obligatorias; la experiencia es inmediata.
  - No incluir chatbots, asistentes ni llamadas a LLM salvo solicitud explícita.
  - Todo control visible debe tener un manejador funcional real (sin botones decorativos ni datos ficticios de telemetría).

---

## 2. Stack Tecnológico y Estructura del Proyecto

- **Framework:** React 19 + TypeScript (`tsc --noEmit`) + Vite 8.
- **Estilos:** Tailwind CSS v4 (`@import "tailwindcss";` en `src/index.css`), sin estilos inline arbitrarios ni archivos CSS adicionales.
- **Iconografía:** `lucide-react` (uso exclusivo para affordances funcionales: copiar, guardar, buscar, temporizador, cesta, cerrar).
- **Scripts de verificación obligatorios tras cualquier cambio:**
  - `npm run build` (`vite build`)
  - `npm run lint` (`tsc --noEmit`)

### Mapa de archivos
- `/index.html`: Metadatos SEO/OG en español y carga de fuentes de Google Fonts.
- `/metadata.json`: Nombre `"Bocado Rápido"` y descripción oficial.
- `/src/index.css`: Variables tipográficas, fondo aurora fantasía, utilidades `.font-mono-tabular` y soporte `prefers-reduced-motion`.
- `/src/types.ts`: Contratos TypeScript (`FoodCategory`, `DealOffer`, `SecretMenuHack`, `PantryItem`, `RecipeIngredient`, `RecipeStep`, `FastRecipe`, `ShoppingListItem`).
- `/src/data/fastFoodData.ts`: Catálogo estático curado de `PANTRY_ITEMS`, `DEAL_OFFERS`, `SECRET_MENU_HACKS`, `FAST_RECIPES` y `HERO_IMAGE`.
- `/src/App.tsx`: Estado raíz, persistencia en `localStorage` y orquestación de modales/drawers.
- `/src/components/Navbar.tsx`: Barra superior fija de 3 zonas.
- `/src/components/HeroSection.tsx`: Portada dividida en 2 columnas + tira de 4 métricas clave.
- `/src/components/DealsAndSecretSection.tsx`: Radar de cupones y hacks del menú secreto.
- `/src/components/HomeRecipesSection.tsx`: Despensa Express y catálogo de recetas en ≤ 15 min.
- `/src/components/RecipeCookModal.tsx`: Modal de cocina paso a paso con temporizadores integrados y campana Web Audio.
- `/src/components/SavedDrawer.tsx`: Panel lateral deslizable **Mi Lista** (lista de compras + ofertas/hacks guardados).
- `/src/assets/images/*`: Activos locales generados mediante `generate_image` (nunca URLs externas frágiles).

---

## 3. Sistema de Diseño Visual ("Colores Fantasía")

### 3.1. Paleta de Color y Contraste (WCAG AA)
Toda la interfaz adopta una estética de **colores fantasía** luminosa, iridiscente y legible:

- **Lienzo base (`html`):** `#F5F0FF` con gradientes radiales fijos suaves en rosa (`rgba(236, 72, 153, 0.14)`), cian (`rgba(6, 182, 212, 0.14)`) y violeta (`rgba(139, 92, 246, 0.14)`).
- **Superficies estructurales:**
  - Tarjetas principales de cupones: `bg-gradient-to-br from-white via-[#FAF5FF] to-[#FDF2F8]` con borde `border-purple-200`.
  - Tarjetas de menú secreto: `bg-gradient-to-br from-white via-[#FAF5FF] to-[#ECFEFF]` con borde `border-fuchsia-200`.
  - Tarjetas de recetas y despensa: `bg-white/90` o degradado `#FAF5FF` → `#ECFEFF` con bordes `border-purple-200`.
  - Cabecera y pie: `#FAF5FF/90` con `backdrop-blur-md` y degradados suaves hacia `#FDF2F8` y `#ECFEFF`.
- **Tinta / Tipografía (contraste $\ge 4.5:1$):**
  - Tinta principal (títulos y texto clave): `#1F1135` (ciruela profundo).
  - Tinta secundaria (descripciones y etiquetas): `#5B4678` (violeta apagado).
  - Enlaces/acentos sobre fondo claro: `#4C1D95`, `#6D28D9`, `#9333EA`, `#C026D3`, `#0D9488`.
- **Acentos y CTAs:**
  - Acción primaria: Degradado violeta-magenta-rosa (`from-[#7C3AED] via-[#A855F7] to-[#EC4899]` o `from-[#7C3AED] to-[#C026D3]`) con texto `#FFFFFF`.
  - Estado activo de despensa / pasos completados: Degradado turquesa (`from-[#0D9488] to-[#0891B2]`) con texto `#FFFFFF`.
  - Temporizador activo y filtro "Válidos hoy": Degradado magenta-rosa (`from-[#C026D3] to-[#EC4899]` / `from-[#DB2777] to-[#EC4899]`).

### 3.2. Tipografía (Regla 2+1)
- **Display (`--font-display`):** `Bricolage Grotesque` (pesos `600`, `700`) para `h1`, `h2`, `h3` y wordmark.
- **Cuerpo (`--font-sans`):** `Plus Jakarta Sans` (pesos `400`, `500`, `600`, `700`).
- **Datos y códigos (`--font-mono` + `tabular-nums`):** `JetBrains Mono` en `.font-mono-tabular` exclusivamente para códigos de cupón, precios, contadores y relojes regresivos.
- **Titular Hero:** Fluido con `clamp(2.25rem, 4vw, 3.5rem)`, `line-height: 1.08` y `text-balance` para evitar palabras huérfanas.

### 3.3. Reglas Estrictas de Composición (Anti-Slop)
1. **Contrato de Barra Superior (`Navbar.tsx`):**
   - Exactamente 1 fila con 3 zonas separadas por `gap-8`:
     1. Wordmark de texto único (`Bocado Rápido`), `whitespace-nowrap shrink-0`, sin subtítulos ni insignias anexas.
     2. 4 enlaces de navegación de 1 línea (`Ofertas`, `Menú Secreto`, `En Casa 15m`, `Despensa`) con subrayado sutil en hover.
     3. 1 acción primaria (`Mi Lista` + contador numérico).
   - En móvil (`< md`), el botón hamburguesa tiene área táctil $\ge 44\text{px}$ (`w-11 h-11`).
2. **Disciplina Zero-Pill en Metadatos:**
   - Prohibido encerrar metadatos estáticos (cadenas, días válidos, tiempos, precios por ración) en cápsulas o chips redondeados con borde.
   - Renderizar metadatos en línea de texto limpia separados por `·` (ejemplo: `Burger King · Martes y jueves · Activo hoy`).
   - Los controles interactivos de filtro sí son elementos `<button>` con estado activo/inactivo.
3. **Sin bordes izquierdos gruesos ni adornos mecánicos:**
   - Prohibido `border-l-4` / `border-l-2` de acento en tarjetas o bloques de cita.
   - Prohibido puntos de estado decorativos/pulsantes (`animate-pulse`), prefijos tipo código (`//`, `>_`), textos fantasma de fondo o barras de telemetría.
4. **Controles en una sola línea y accesibilidad:**
   - Todos los botones, pestañas y enlaces de navegación usan `whitespace-nowrap shrink-0` y altura mínima $\ge 40\text{px}$ (`44\text{px}$ en CTAs principales).
   - Foco visible (`focus-visible`) en controles principales y soporte para `prefers-reduced-motion` en `src/index.css`.

---

## 4. Dirección Creativa de Comidas y Activos Visuales

### 4.1. Regla de Comida Fantasía
Todas las fotografías y recetas de comida rápida casera deben mantener **colores fantasía comestibles y realistas** (textura culinaria apetitosa de estudio, nunca aspecto plástico ni ilustraciones 3D genéricas):

| Elemento / Receta | Especificación visual y culinaria | Archivo de imagen local |
| :--- | :--- | :--- |
| **Hero Principal** | Smash burger con **pan brioche azul cielo**, **queso fundido rosa**, papas violetas y salsa turquesa. | `/src/assets/images/hero_fantasy_fastfood_1796037217270.jpg` |
| **Smash Burger Azul con Queso Rosa** | Pan brioche azul fantasía (espirulina azul), doble carne smash, **queso cheddar rosa** (remolacha) y salsa lavanda. | `/src/assets/images/recipe_fantasy_smash_1796037218622.jpg` |
| **Tiras Crujientes Glaseado Magenta y Salsa Menta** | Tiras empanadas con **glaseado brillante magenta-mora** y picante, servidas con dip cremoso **turquesa menta**. | `/src/assets/images/recipe_fantasy_chicken_1796037219388.jpg` |
| **Crunchwrap Turquesa y Queso Rosa** | Tortilla **turquesa** sellada a la plancha, tostada de maíz **morado** y salsa fundida de **queso rosa**. | `/src/assets/images/recipe_fantasy_crunchwrap_1796037218408.jpg` |
| **Salsa Secreta Rosa y Papas Gajo Violetas** | Salsa cremosa **rosa pastel** con pepinillos y gajos crujientes de **papa violeta**. | `/src/assets/images/recipe_fantasy_sauce_1796037219713.jpg` |
| **Combo Fantasía: Pan Rosa y Queso con Purpurina** | Smash burger con **pan brioche rosa pastel**, queso fundido con **purpurina comestible iridiscente**, papas violetas y salsa turquesa. | `/src/assets/images/combo_fantasy_pink_glitter_1796037439947.jpg` |

### 4.2. Reglas de Imágenes
- Prohibido usar URLs externas (`unsplash`, `picsum`, `placeholder.com`). Todo activo visual nuevo debe generarse con `generate_image` y guardarse en `/src/assets/images/`.
- Todas las etiquetas `<img>` deben incluir `referrerPolicy="no-referrer"`, `alt` descriptivo en español y un contenedor CSS alternativo de respaldo en caso de error de carga (`onError`).
- Tarjetas de receta con proporción uniforme `aspect-[4/3]`; imagen Hero con `items-stretch` y `lg:h-full object-cover`.

---

## 5. Arquitectura Funcional y Flujos Interactivos

### 5.1. Portada (`HeroSection.tsx`)
- Distribución en 2 columnas (`lg:col-span-6` texto + `lg:col-span-6` imagen) seguida por una fila completa de 4 tarjetas KPI (`Cupones verificados`, `Guías de menú secreto`, `Recetas en casa`, `Ahorro medio estimado`).
- CTA primario (`#recetas`) y botón secundario que activa la pestaña de ofertas y desplaza a `#radar`.

### 5.2. Radar de Ofertas y Menú Secreto (`DealsAndSecretSection.tsx`)
- **Selector segmentado:** `Cupones y 2x1` vs `Menú Secreto`.
- **Filtros:** Categoría (`Todas`, `Hamburguesas`, `Pollo`, `Tacos`, `Pizza`), buscador por texto (cadena, título o código) y botón `Válidos hoy (<día>)` calculado dinámicamente con `new Date().getDay()`.
- **Cupones:** Botón para copiar el código (`Copiado` temporal 1.8s) y botón `Guardar` / `Guardado` sincronizado con `Mi Lista`.
- **Menú Secreto:** Checklist interactivo de personalización para marcar cada modificación al pedir, cuadro con la frase exacta para dictar en caja/app (con botón `Copiar frase`) y botón `Guardar hack`.
- **Estado vacío:** Si los filtros no devuelven resultados, mostrar tarjeta con botón `Restablecer filtros`.

### 5.3. En Casa en 15 Minutos (`HomeRecipesSection.tsx`)
- **Despensa Express (`#despensa`):** Botones multi-selección para marcar ingredientes disponibles en casa; al activar ingredientes:
  - Las recetas se reordenan de mayor a menor coincidencia.
  - Cada tarjeta muestra `Tienes X de Y ingredientes clave`.
- **Filtros de receta:** `Todas (≤ 15 min)`, `Ultra rápidas (≤ 12 min)`, `Hamburguesas`, `Pollo`, `Tacos`, `Salsas y Papas`.
- **Acciones por tarjeta:**
  - `Cocinar ahora`: Abre `RecipeCookModal`.
  - `Faltantes`: Añade a `shoppingList` únicamente los ingredientes cuyo `pantryKey` no esté marcado en `pantryKeys` y que no existan ya por nombre en la lista, devolviendo el conteo añadido de forma síncrona.

### 5.4. Modal de Cocina Paso a Paso (`RecipeCookModal.tsx`)
- Accesibilidad: `role="dialog"`, `aria-modal="true"`, cierre con tecla `Escape` o clic en el fondo.
- Lista de ingredientes diferenciando visualmente los ya disponibles en despensa (`En casa`) de los faltantes (`qty`), más botón `Añadir faltantes a Mi Lista`.
- **Temporizadores por paso:**
  - Reloj en formato `MM:SS` con `font-mono-tabular`.
  - Controles por paso: `Play/Pause`, `Reiniciar` y botón de paso completado.
  - Al llegar a `00:00`, el paso se marca como completado automáticamente y reproduce un tono suave mediante `AudioContext` (Web Audio API, sin archivos externos).

### 5.5. Panel Lateral "Mi Lista" (`SavedDrawer.tsx`)
- Dos pestañas:
  1. `Compras`: Formulario para añadir ingredientes manuales, lista con check/eliminación individual, botón `Limpiar marcados` y botón `Copiar pendientes` al portapapeles.
  2. `Cupones`: Muestra las ofertas y hacks del menú secreto guardados con acceso rápido para copiar códigos o frases y eliminar elementos.

---

## 6. Modelo de Datos y Persistencia Local

### 6.1. Persistencia (`window.localStorage`)
Se mantiene compatibilidad retroactiva con las siguientes claves:
- `br_saved_deals`: `string[]` (IDs de `DealOffer` guardados).
- `br_saved_hacks`: `string[]` (IDs de `SecretMenuHack` guardados).
- `br_pantry_keys`: `string[]` (claves `PantryItem.key` seleccionadas).
- `br_shopping_list`: `ShoppingListItem[]` (lista de compras persistente).

### 6.2. Claves de Despensa (`PANTRY_ITEMS`)
`carne`, `pollo`, `brioche`, `tortilla`, `cheddar`, `papas`, `mayonesa`, `pepinillos`, `miel`.  
*(Nota: Al actualizar textos de despensa, conservar estas claves para no invalidar los datos guardados del usuario).*

---

## 7. Checklist de Aceptación para Agentes

Antes de dar por finalizada cualquier modificación, el agente debe comprobar:
1. Toda la UI mantiene la paleta de **colores fantasía** y legibilidad WCAG AA ($\ge 4.5:1$).
2. Las comidas y recetas mantienen su temática visual **fantasía** con imágenes locales válidas en `/src/assets/images/`.
3. El header conserva las 3 zonas exactas sin envoltorio de línea ni píldoras decorativas.
4. No existen botones sin manejador ni regresiones en temporizadores, filtros, copia al portapapeles o `localStorage`.
5. `compile_applet` (`npm run build`) y `lint_applet` (`tsc --noEmit`) finalizan sin errores.
