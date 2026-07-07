# Plataforma Web Multi-Concesionaria — Análisis de autocity.com.ar y Plan de Proyecto

> **Objetivo:** documento maestro para construir con Claude Code una plataforma web white-label para concesionarias (autos, motos, camionetas, utilitarios), configurable por cliente, con panel de administración propio. Basado en el análisis completo de https://autocity.com.ar/ (verificado el 07/07/2026).

---

## PARTE 1 — ANÁLISIS Y VALIDACIÓN DE AUTOCITY.COM.AR

### 1.1 Stack técnico detectado

| Componente | Tecnología |
|---|---|
| CMS | WordPress + Elementor 3.33.4 |
| Theme | Child theme custom `ed-theme-child` (desarrollo a medida sobre WP) |
| Catálogo | App JS embebida en WP (loader.gif, filtros dinámicos, resultados AJAX) |
| Analytics | Google Tag Manager (GTM-K2JZZ78) |
| CDN / Assets | Google Cloud Storage (`storage.googleapis.com/cdn.autocity.com.ar`) |
| Color de marca | `#ff6a00` (naranja, definido en theme-color/msapplication) |
| Imágenes | Lazy-load con placeholder base64 (GIF 1x1) + swap a imagen real |
| SEO | URLs jerárquicas limpias, canonical, meta description por página, sitemap por marca/modelo/versión |

**Validación:** el sitio funciona correctamente, es indexable y está bien estructurado para SEO. Sus debilidades: dependencia de WordPress/Elementor (rendimiento, mantenimiento), catálogo renderizado con mucho HTML repetido (el mega-buscador imprime TODAS las marcas/modelos/versiones en el DOM en cada página), sin PWA, sin comparador persistente entre sesiones y formularios que solo derivan a un asesor (no hay reserva/seña online).

### 1.2 Arquitectura de URLs (patrón a replicar)

```
/                                        → Home
/catalogo/0km/                           → Listado 0km
/catalogo/0km/{marca}/                   → 0km por marca      (ej: /catalogo/0km/fiat)
/catalogo/0km/{marca}/{modelo}/          → 0km por modelo     (ej: /catalogo/0km/fiat/cronos)
/catalogo/usados/                        → Listado usados
/catalogo/usados/m-{marca}/              → Usados por marca   (prefijo m- para taxonomía)
/catalogo/usados/m-{marca}/m-{modelo}/   → Usados por modelo
/catalogo/usados/m-{marca}/m-{modelo}/{version-slug}/ → Ficha de unidad individual
/catalogo/.../page/2/                    → Paginación SEO-friendly
/planes-de-ahorro/                       → Planes de ahorro
/posventa/                               → Turnos posventa (wizard)
/empresas/                               → Ventas corporativas
/seguros/                                → Seguros
/novedades/                              → Blog/noticias
/nosotros/ /terminos-y-condiciones/ /politica-de-calidad/ /legales/
/#seccion-mapa                           → Anchor a sucursales en el home
```

Nota: cada unidad usada tiene su propia URL (con sufijo `-2`, `-3` si hay varias unidades de la misma versión). Esto genera miles de páginas indexables → estrategia SEO de long-tail muy fuerte.

### 1.3 Secciones del sitio, componente por componente

#### A. Header (global, sticky)
- Logo SVG a la izquierda (versión blanca sobre header oscuro).
- Menú horizontal: `0km | Usados | Planes de ahorro | Posventa | Empresas | Seguros | ¿Dónde estamos? | Novedades`.
- "¿Dónde estamos?" es un anchor-link al mapa del home (scroll suave).
- Mobile: menú hamburguesa con drawer lateral.
- **Animaciones:** transición de fondo al hacer scroll (transparente → sólido), subrayado/hover en items, drawer con slide-in.

#### B. Hero — Slider principal (home)
- Carrusel full-width de ~5 slides con autoplay, dots de navegación y flechas.
- Cada slide: título H2 + bajada + CTA (botón). Slides observados:
  1. "El futuro ya llegó: BYD en Autocity" → link a microsite de marca (bydautocity.com.ar)
  2. "Nuevo salón de Autocity Usados" → anchor al mapa
  3. "Conocé los mejores planes para llegar a tu 0km" → planes de ahorro
  4. "Todo lo que necesitás para elegir tu auto" (6 marcas, usados seleccionados) → catálogo 0km
  5. "Animate a sumarle kilómetros" → seguros
- **Animaciones:** fade/slide entre slides, texto con entrada animada (fade-up), imágenes con Ken Burns sutil, autoplay ~5s con pausa on-hover.

#### C. Buscador inteligente (home, debajo del hero)
- Título: "Encontrá el auto perfecto para vos entre nuestra variedad de 0km y usados".
- Tabs `0Km / Usados` que cambian el dataset del buscador.
- Input con autocompletado + mega-dropdown en 3 niveles: **Marcas → Modelos → Versiones** (con rango de años en versiones).
- Botón "limpiar búsqueda" (ícono X).
- **Animaciones:** dropdown con expand, resaltado del texto coincidente, spinner (loader.gif) durante la búsqueda.

#### D. Secciones intermedias del home
- Bloques promocionales por unidad de negocio (0km, usados, planes, empresas) con imagen + CTA.
- Carrusel de logos de marcas oficiales (Renault Tagle, Fiat Motcor, Peugeot Avant, Nissan Nix, VW Rolen, Jeep Rubic + BYD/Leapmotor/Ram).
- Sección financiación: 3 cards con bancos/financieras (Banco Nación, RCI, Santander): "Financiá hasta el 100% con tasa UVA hasta 72 meses", etc.
- **Animaciones:** reveal on scroll (fade-up escalonado), carrusel infinito de logos, hover con elevación (shadow) en cards.

#### E. Sección mapa / sucursales (`#seccion-mapa`)
- Mapa interactivo (Google Maps embed) + selector de sucursal.
- 4 ciudades: Córdoba, Río Cuarto, Villa María, San Luis, con horarios diferenciados por sede.

#### F. Catálogo (listado) — la pieza central
- **Header de página** con propuesta de valor: "Que tu próximo usado se sienta como cero" + 3 cards de financiación con logos de bancos.
- **Contador de resultados** ("24 resultados") con loader durante el filtrado.
- **Filtros laterales (desktop) / drawer "Filtrar" (mobile):**
  - Versiones (con contador de unidades por opción: "1.8 Precision At L21 (4)")
  - Transmisión (Automático/Manual + contador)
  - Combustible (Nafta/GNC/Diésel/Eléctrico + contador)
  - Kilometraje (range slider)
  - Precio (range slider)
  - Año (range slider)
  - Botón "Limpiar filtros" (ícono papelera)
- **Ordenamiento:** Menor/Mayor precio, Menor/Mayor kilometraje, Menor/Mayor antigüedad.
- **Cards de vehículo:** foto, badge "Oportunidad" (destacado), marca + modelo + versión, condición (Usado/0km), año | km, combustible, transmisión, precio en ARS. Click → ficha.
- **Paginación numerada** con flechas (SEO-friendly, URLs /page/2/).
- **Breadcrumb implícito** por jerarquía Marca → Modelo.
- **Animaciones:** skeleton/loader al filtrar, transición fade de la grilla, drawers mobile con slide-up ("Volver" para cerrar), hover en cards (zoom sutil de imagen + sombra).

#### G. Ficha de vehículo (detalle)
- **Galería de fotos** (carrusel con thumbnails, zoom).
- **Encabezado:** Marca Modelo Versión / segmento | condición | combustible / año | km | color.
- **Precio destacado** + leyenda "Financiación recomendada: hasta $12.000.000 a tasa 0%".
- **Ficha técnica completa** en acordeones/tabs: Resumen (dimensiones, cilindrada, transmisión, dirección, tracción, baúl, tanque, potencia, etc.), Equipamiento (A/C, crucero, techo, etc.), Otras características (frenos, suspensión, airbags, conectividad — lista de ~50 atributos Sí/No).
- **Comparador:** "Seleccioná hasta 3 modelos y compará sus características".
- **Compartir publicación** (redes/WhatsApp).
- **Presupuestador interactivo (el diferencial más importante del sitio):** flujo multi-paso en modales:
  1. **Cotizador de usado como parte de pago:** Marca (lista completa del mercado, incluye motos y camiones) → Modelo → Año → Versión → Kilometraje → Estado (Excelente/Bueno/Regular con descripciones) → cotización instantánea.
  2. **Elección de línea financiera:** entidad (Santander, etc.), monto a financiar, cuota promedio, plazo, TNA/CFT.
  3. **Resumen del presupuesto** con gastos de entrega aproximados y disclaimers.
  4. **Formulario final** (nombre, apellido, teléfono, email, horario de contacto, sucursal) → descarga del presupuesto + derivación a asesor.
- **Vehículos relacionados:** carrusel de 6 unidades similares por precio.
- **Formulario de contacto** con horario preferido y sucursal.
- **Animaciones:** modales con fade+scale, steps con slide horizontal, acordeones con expand, mensajes de éxito ("¡Mensaje enviado correctamente! Un asesor se estará contactando en el transcurso de las 24hs").

#### H. Planes de ahorro
- Slider de planes destacados por marca (Fiat Cronos, Nissan Kicks, Peugeot 2008, Renault Kardian, VW Amarok, Jeep Renegade, Ram Rampage) con: nombre del plan (70/30, 75/25, 60/40), condiciones de adjudicación, "Cuotas desde $X", CTA "Quiero este plan".
- Selector de marca (tabs con logos) que filtra planes.
- Buscador de planes con filtros.
- Bloque "¿Ya sos cliente?" → consultas de suscriptores.
- **FAQ en acordeón** (9 preguntas: qué es un plan, contratos descargables en PDF por marca, formas de adjudicación, composición de cuota, grupos, moneda, cambio de modelo, cupón de pago).
- Modal "Seleccioná tu marca" con links a las administradoras oficiales (fiatplan, jeepplan, nissanplandeahorro, peugeotplan, planrombo, autoahorro).
- **Botón flotante de WhatsApp** con mensaje pre-armado contextual a la página.
- Formulario "Quiero asesorarme" (plan + modelo + datos).

#### I. Posventa
- **Wizard de 4 pasos** ("Paso 1 de 4"): tipo de servicio (Service Oficial / Repuestos / Accesorios) → marca → sucursal/fecha → datos de contacto.
- **Animaciones:** progreso por pasos, transición slide entre pasos.

#### J. Otras páginas
- **Empresas:** ventas corporativas/flotas con formulario B2B.
- **Seguros:** cotización de seguros con formulario.
- **Novedades:** blog con notas (SEO de contenido).
- **Nosotros / Legales / Términos / Política de calidad.**

#### K. Footer (global)
- Logo (versión negra), redes sociales (Instagram, Facebook, YouTube, LinkedIn).
- 3 columnas de links: Autos / Servicios / Autocity.
- Teléfono 0810 + horarios por sucursal.
- Copyright + legales + logo del grupo (Grupo Tagle).
- Modal de baja de suscripción de emails.

### 1.4 Patrones UX/UI transversales

- Paleta: naranja `#ff6a00` como acento, fondos oscuros en header/hero, blanco en contenido.
- Loaders GIF durante operaciones asíncronas.
- Modales de confirmación consistentes ("Un asesor se contactará en 24hs").
- Todos los formularios derivan a un CRM/asesor (lead-first, no e-commerce).
- WhatsApp como canal principal de conversión con deep-links contextuales.
- Contadores de stock en filtros (evita filtrar a cero resultados).
- Badge "Oportunidad" como sistema de destacados.
- Mobile-first en catálogo: filtros y orden en bottom-sheets.

---

## PARTE 2 — MEJORAS DETECTADAS (para ofrecer como diferencial)

### Rendimiento y técnica
1. **Eliminar WordPress/Elementor** → stack moderno (Next.js) con SSR/ISR: mejor Core Web Vitals, seguridad y mantenimiento.
2. **No renderizar todo el árbol marca/modelo/versión en el DOM** (Autocity imprime cientos de links ocultos en cada página) → buscador con API + índice de búsqueda (typeahead server-side o Meilisearch/Typesense).
3. Imágenes en AVIF/WebP con `srcset` responsivo y CDN con resize on-the-fly.
4. PWA + soporte offline básico del catálogo visitado.

### Producto / conversión
5. **Reserva online con seña** (Mercado Pago/tarjeta) — Autocity solo genera leads.
6. **Favoritos y alertas**: guardar búsquedas y notificar por email/WhatsApp cuando entra stock que coincide.
7. **Comparador persistente** (hoy existe pero limitado) con tabla lado a lado exportable/compartible.
8. **Vista 360° del vehículo** y videos en la ficha.
9. **Chat con IA** entrenado en el stock: responde "¿tenés una pickup automática diésel hasta $30M?" y agenda test drive.
10. **Calculadora de cuotas visible en cada card** del listado (no solo en la ficha).
11. **Turnos de test drive online** con calendario real por sucursal.
12. **Historial del usado**: informe de verificación, service, dominio (genera confianza).
13. **Trade-in con foto**: cotizador del usado que además acepte fotos para pre-tasación más precisa.

### SEO / marketing
14. Schema.org `Vehicle` + `Offer` + `AutoDealer` (rich results con precio en Google).
15. Open Graph dinámico por vehículo (compartir en WhatsApp muestra foto+precio).
16. Páginas de aterrizaje programáticas: "usados automáticos en {ciudad}", "pickups 4x4 hasta ${precio}".
17. Feed automático a Marketplace/portales (MercadoLibre, marketplaces de FB, portales locales).

### Gestión (lo que la concesionaria no ve pero paga)
18. **Panel de administración propio** (Autocity depende de WP + integraciones a medida).
19. Integración con DMS/stock existente vía API o importación CSV/Excel.
20. CRM de leads integrado con asignación a vendedores, estados y métricas de conversión.
21. Multi-sucursal con stock, horarios y formularios por sede.
22. Analítica de negocio: vehículos más vistos, tasa lead/visita, tiempo en stock.

---

## PARTE 3 — ESPECIFICACIÓN DEL PRODUCTO: PLATAFORMA WHITE-LABEL MULTI-CONCESIONARIA

### 3.1 Concepto

Un solo código base → N concesionarias. Cada cliente (tenant) tiene:
- Su dominio propio (`concesionariax.com.ar`) o subdominio (`x.tuplataforma.com`).
- Su branding: logo, paleta de colores, tipografías, imágenes de hero.
- Su catálogo: **autos, motos, camionetas/pickups, utilitarios, camiones, cuatriciclos, náutica** (tipos de vehículo configurables con atributos propios por tipo).
- Sus módulos activables: usados, 0km, planes de ahorro, posventa, seguros, empresas, blog (se activan/desactivan por tenant).
- Su panel de administración con usuarios y roles.

### 3.2 Stack recomendado

| Capa | Tecnología | Justificación |
|---|---|---|
| Frontend público | **Next.js 15 (App Router) + TypeScript** | SSR/ISR para SEO, rutas dinámicas por tenant |
| Estilos | **Tailwind CSS + CSS variables por tenant** | theming en runtime sin rebuild |
| Animaciones | **Framer Motion** | reveals, carruseles, modales, page transitions |
| Panel admin | Next.js (mismo repo, ruta `/admin`) + **shadcn/ui** | velocidad de desarrollo |
| Backend/API | **Next.js API routes o NestJS** (según escala) | monolito modular al inicio |
| Base de datos | **PostgreSQL + Prisma** | multi-tenant con `tenant_id` en cada tabla (row-level security) |
| Búsqueda | **Meilisearch** (o Postgres full-text al inicio) | typeahead marca/modelo/versión instantáneo |
| Imágenes | **Cloudinary o S3+CloudFront** con transforms | resize/format automático |
| Auth (admin) | **Auth.js o Clerk** | roles: superadmin, admin-tenant, vendedor, editor |
| Emails | **Resend** + plantillas React Email | notificación de leads |
| Pagos (señas) | **Mercado Pago** | estándar en Argentina |
| Deploy | **Vercel** o VPS con Docker + Coolify | multi-dominio con wildcard SSL |
| Analytics | GTM por tenant + dashboard propio | cada cliente carga su contenedor |

### 3.3 Modelo de datos (núcleo)

```prisma
// Multi-tenancy
Tenant        { id, slug, name, domain, plan, active, createdAt }
TenantConfig  { tenantId, logoUrl, logoDarkUrl, primaryColor, secondaryColor,
                fontFamily, whatsappNumber, phone, socialLinks(Json),
                modules(Json: {usados, cero_km, planes, posventa, seguros,
                empresas, blog, cotizador, reservas}), gtmId, metaPixelId }

// Organización
Branch        { id, tenantId, name, city, address, lat, lng, phone,
                schedule(Json), mapEmbedUrl }
User          { id, tenantId?, email, role: SUPERADMIN|ADMIN|SELLER|EDITOR,
                branchId? }

// Catálogo — jerarquía tipo → marca → modelo → versión → unidad
VehicleType   { id, tenantId, name, slug, icon, attributeSchema(Json) }
                // auto, moto, camioneta, camion, utilitario, nautica...
                // attributeSchema define qué campos aplican (cilindrada en cc
                // para motos, capacidad de carga para camiones, etc.)
Brand         { id, name, slug, logoUrl }            // catálogo global compartido
Model         { id, brandId, name, slug, vehicleTypeId }
Version       { id, modelId, name, slug, yearFrom, yearTo, specs(Json) }

Vehicle       { id, tenantId, branchId, versionId, condition: NUEVO|USADO,
                year, km, price, currency, color, fuel, transmission,
                featured(bool), badge?, status: DISPONIBLE|RESERVADO|VENDIDO,
                specsOverride(Json), createdAt, soldAt? }
VehicleImage  { id, vehicleId, url, order, is360? }

// Módulos
SavingsPlan   { id, tenantId, brandId, modelName, planName, planType(70/30...),
                monthlyFrom, conditions(Json), active }
Lead          { id, tenantId, branchId?, vehicleId?, type: CONSULTA|PRESUPUESTO|
                COTIZACION|TEST_DRIVE|PLAN|POSVENTA|SEGURO|EMPRESA,
                name, lastName, email, phone, contactHours?, payload(Json),
                status: NUEVO|CONTACTADO|EN_PROCESO|GANADO|PERDIDO,
                assignedTo?, createdAt }
TradeInQuote  { id, leadId, brand, model, year, version, km,
                condition: EXCELENTE|BUENO|REGULAR, photos(Json), estimatedValue? }
FinanceLine   { id, tenantId, entityName, entityLogo, maxAmount, maxTerm,
                rateType: FIJA|UVA|TASA_0, tna, cft, description }
Post          { id, tenantId, title, slug, excerpt, body, coverUrl, publishedAt }
Appointment   { id, tenantId, branchId, type: SERVICE|REPUESTOS|ACCESORIOS|TEST_DRIVE,
                date, vehicleInfo(Json), leadId }
Reservation   { id, vehicleId, leadId, amount, mpPaymentId, status }
```

### 3.4 Sitio público — páginas (replicando y mejorando Autocity)

1. **Home:** hero slider configurable desde admin (slides con imagen/video, título, bajada, CTA), buscador con tabs por condición Y por tipo de vehículo (Autos | Motos | Camionetas...), bloques promocionales configurables, carrusel de marcas, cards de financiación, vehículos destacados, sección sucursales con mapa, novedades recientes.
2. **Catálogo `/catalogo/[condicion]/[...filtros]`:** grilla con filtros dinámicos según tipo de vehículo (facetas con contadores), orden, paginación SSR, cards con badge, cuota estimada por card, botón favorito.
3. **Ficha `/vehiculo/[slug]`:** galería + 360, ficha técnica por acordeones (schema dinámico según tipo), presupuestador multi-paso (cotizador de usado + financiación + resumen + PDF), comparador (hasta 3), relacionados, compartir con OG dinámico, reserva con seña, formulario/WhatsApp.
4. **Planes de ahorro** (módulo activable): slider de planes, filtro por marca, FAQ, formulario.
5. **Posventa** (módulo): wizard de turnos con calendario por sucursal.
6. **Seguros / Empresas** (módulos): landings con formularios B2C/B2B.
7. **Novedades:** blog con editor en admin.
8. **Comparador `/comparar`**, **Favoritos `/favoritos`**, institucionales y legales.

### 3.5 Panel de administración — módulos

1. **Dashboard:** KPIs (leads del mes, vehículos publicados, más vistos, tasa de conversión, tiempo medio en stock), gráficos.
2. **Inventario:** CRUD de vehículos con carga rápida (marca→modelo→versión autocompletados desde catálogo global), multi-upload de fotos con reordenamiento drag&drop, duplicar publicación, estados (disponible/reservado/vendido), importación masiva CSV/Excel, badge/destacados.
3. **Catálogo maestro** (superadmin): marcas, modelos, versiones y schemas de atributos por tipo de vehículo, compartidos entre tenants.
4. **Leads/CRM:** bandeja con filtros por tipo/estado/sucursal, asignación a vendedores, timeline de contacto, exportación, notificaciones email/WhatsApp al vendedor.
5. **Planes de ahorro:** CRUD de planes con condiciones.
6. **Financiación:** CRUD de líneas (entidad, tasas, plazos) que alimentan el presupuestador.
7. **Turnos posventa:** agenda por sucursal, capacidad por franja.
8. **Contenido:** slides del hero, bloques del home, novedades, páginas legales, FAQ.
9. **Configuración del sitio:** branding (logo, colores con preview en vivo), datos de contacto, redes, WhatsApp, sucursales, módulos on/off, GTM/Pixel, dominio.
10. **Usuarios y roles** por tenant.
11. **Superadmin (tú):** alta de tenants, planes de suscripción, facturación, métricas globales, feature flags.

### 3.6 Sistema de theming por tenant

```css
:root {
  --color-primary: /* desde TenantConfig, ej. #ff6a00 */
  --color-secondary: ...;
  --font-heading: ...;
  --radius: ...;
}
```
- Layout raíz lee el tenant por dominio (middleware de Next.js: `host` → `tenantId`) e inyecta variables CSS + logo + módulos activos.
- 2–3 plantillas de home (clásica tipo Autocity, minimal, premium) seleccionables por tenant.

---

## PARTE 4 — PLAN DE CONSTRUCCIÓN PASO A PASO CON CLAUDE CODE

> Cada fase es una sesión (o varias) de Claude Code. Al final de cada fase: commit, tests y verificación en browser. Usar este archivo como contexto inicial (`CLAUDE.md` puede referenciarlo).

### Fase 0 — Setup (1 sesión)
```
Prompt: "Creá un monorepo con Next.js 15 + TypeScript + Tailwind + Prisma +
PostgreSQL (docker-compose para dev). Estructura: /app (público), /app/admin
(panel), /lib, /components. Configurá ESLint, Prettier, y un CLAUDE.md con las
convenciones del proyecto y el modelo de datos del archivo
PROYECTO-PLATAFORMA-CONCESIONARIAS.md."
```
Entregables: repo inicial, DB en Docker, CI básico (lint + build).

### Fase 1 — Multi-tenancy y modelo de datos (1-2 sesiones)
```
Prompt: "Implementá el schema Prisma de la Parte 3.3. Creá el middleware de
Next.js que resuelve el tenant por hostname (con fallback ?tenant= para dev).
Seed con 2 tenants de prueba (uno de autos con naranja tipo Autocity, otro de
motos con otra paleta) y ~30 vehículos de ejemplo con imágenes placeholder."
```
Verificar: mismo código, dos dominios locales, branding distinto.

### Fase 2 — Sitio público: layout + home (2 sesiones)
```
Prompt: "Construí el layout público: header sticky con menú configurable por
módulos activos del tenant, footer con columnas/redes/horarios. Home: hero
slider (Framer Motion o Embla) con slides desde DB, buscador con tabs por
condición y tipo de vehículo con typeahead (marca→modelo→versión), bloques
promocionales, carrusel de logos de marcas, cards de financiación, grilla de
destacados, sección mapa de sucursales. Animaciones: reveal on scroll, hover
en cards, transiciones del header."
```

### Fase 3 — Catálogo con filtros (2 sesiones)
```
Prompt: "Implementá /catalogo/[condicion] con SSR: facetas dinámicas según
vehicleType (versiones, transmisión, combustible, rangos de precio/km/año) con
contadores de resultados, ordenamiento, paginación SEO /page/n, cards con badge
y cuota estimada. Mobile: filtros y orden en bottom-sheets animados. URLs
canónicas por marca/modelo como Autocity (/catalogo/usados/m-fiat/m-cronos)."
```

### Fase 4 — Ficha de vehículo (2 sesiones)
```
Prompt: "Construí la ficha: galería con thumbnails y zoom, encabezado con
precio, ficha técnica en acordeones generada desde el attributeSchema del tipo
de vehículo, vehículos relacionados, compartir (OG dinámico con imagen+precio),
formulario de contacto con horario y sucursal, botón WhatsApp con mensaje
contextual. JSON-LD schema.org Vehicle+Offer."
```

### Fase 5 — Presupuestador y cotizador de usado (2 sesiones)
```
Prompt: "Implementá el flujo multi-paso en modal: (1) cotizador del usado del
cliente: marca/modelo/año/versión/km/estado con valor estimado desde tabla
editable en admin, (2) selección de línea de financiación con cálculo de cuota
(sistema francés, TNA/CFT), (3) resumen con gastos aproximados, (4) formulario
final que genera PDF del presupuesto y crea el Lead. Animaciones slide entre
pasos, estado con Zustand."
```

### Fase 6 — Panel admin: inventario y configuración (2-3 sesiones)
```
Prompt: "Creá /admin con Auth.js y roles. Módulos: CRUD de vehículos (wizard de
carga con autocompletado del catálogo maestro, multi-upload de fotos con drag &
drop y reorder, importación CSV), configuración del tenant (branding con
preview en vivo de colores/logo, sucursales, módulos on/off, WhatsApp, GTM),
gestión de slides del home y bloques promocionales."
```

### Fase 7 — CRM de leads (1-2 sesiones)
```
Prompt: "Bandeja de leads con filtros, estados kanban o tabla, asignación a
vendedores, notas, notificación por email (Resend) al entrar un lead y
exportación CSV. Dashboard con KPIs: leads por origen, vehículos más vistos
(tracking de pageviews propio), tiempo en stock."
```

### Fase 8 — Módulos opcionales (1 sesión c/u)
- Planes de ahorro (CRUD + página pública con slider/FAQ).
- Posventa (wizard de turnos + agenda en admin).
- Seguros y Empresas (landings + formularios).
- Blog/Novedades (editor markdown o TipTap).
- Favoritos + comparador + alertas de stock.
- Reserva online con seña (Mercado Pago).

### Fase 9 — SEO, performance y PWA (1-2 sesiones)
```
Prompt: "Auditá y completá: sitemap.xml dinámico por tenant, robots, metadata
por página, JSON-LD (AutoDealer, Vehicle, FAQPage, BreadcrumbList), OG images
dinámicas (@vercel/og), ISR con revalidación al editar en admin, next/image
con AVIF, Lighthouse > 90 en todas las métricas, PWA manifest."
```

### Fase 10 — Superadmin, deploy y onboarding (1-2 sesiones)
```
Prompt: "Panel superadmin: alta de tenants con wizard (nombre, dominio, paleta,
módulos, plan), verificación de dominio custom con wildcard SSL. Deploy a
producción con Docker/Vercel. Script de onboarding: importar stock inicial
desde Excel del cliente. Documentación de usuario del panel."
```

### Fase 11 — QA final (1 sesión)
- Tests E2E (Playwright): flujo búsqueda → ficha → presupuesto → lead.
- Test multi-tenant: aislamiento de datos entre tenants (crítico).
- Accesibilidad (axe), responsive en 320/768/1440.
- Carga: catálogo con 5.000 unidades.

**Estimación total: ~18-24 sesiones de trabajo con Claude Code.**

---

## PARTE 5 — MODELO COMERCIAL SUGERIDO

| Plan | Incluye | Precio orientativo (mensual) |
|---|---|---|
| **Básico** | Catálogo + fichas + leads + WhatsApp + 1 sucursal | ARS equivalente a ~USD 50-80 |
| **Pro** | + Presupuestador, cotizador de usado, financiación, multi-sucursal, blog | ~USD 120-180 |
| **Premium** | + Planes de ahorro, posventa, reservas con seña, alertas, dominio propio, soporte prioritario | ~USD 250+ |
| Setup inicial | Branding, carga de stock, dominio, capacitación | pago único |

Argumentos de venta contra la solución tipo Autocity (WP a medida): costo mensual predecible vs. desarrollo propio de millones, mejoras continuas compartidas entre todos los clientes, panel autoadministrable sin depender de una agencia, y todas las mejoras de la Parte 2 que Autocity no tiene.

---

## APÉNDICE — Checklist de paridad funcional con Autocity

- [ ] Header sticky con menú + anchor a mapa
- [ ] Hero slider autoplay con CTAs
- [ ] Buscador typeahead marca→modelo→versión con tabs 0km/usados
- [ ] Catálogo: facetas con contadores, orden, paginación SEO
- [ ] Badge "Oportunidad"/destacados
- [ ] Ficha técnica completa (~50 atributos) en acordeones
- [ ] Comparador hasta 3 vehículos
- [ ] Presupuestador multi-paso con cotizador de usado y líneas financieras
- [ ] Vehículos relacionados
- [ ] Formularios con horario de contacto y sucursal + confirmación "24hs"
- [ ] WhatsApp flotante con mensaje contextual
- [ ] Planes de ahorro: slider, filtro por marca, FAQ, contratos PDF
- [ ] Posventa: wizard 4 pasos
- [ ] Empresas y Seguros
- [ ] Blog de novedades
- [ ] Footer con horarios multi-sucursal y legales
- [ ] Mapa de sucursales
- [ ] GTM por tenant
- [ ] URLs jerárquicas SEO por marca/modelo/versión/unidad
