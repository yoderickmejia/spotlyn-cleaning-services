# Análisis de referencia — `anghelscleanservices.com/contact-us`

> **Propósito:** entender la **estructura y la lógica de conversión** de la página de referencia (otra empresa, Cincinnati OH) para construir algo **mejor y 100% original** para **Spotlyn Cleaning Services LLC** (limpieza residencial, Florida, público EE. UU., sitio en inglés).
>
> ⚠️ Nada del texto, marca, imágenes, reseñas ni datos de contacto de la referencia se reutiliza. Esto es solo un mapa de patrones.

**Método:** renderizado con Playwright/Chromium headless (la página es GoHighLevel, JS-rendered). Scroll completo para disparar lazy-load. Capturas a **390px** y **1440px** + una por sección en `/analysis/reference`. Datos estructurados (campos, labels, secciones, headings) en `analysis/reference/contact-data.json`.

- Altura total de la página renderizada: **5375 px** (desktop) / ~11050 px (mobile).
- Stack de la referencia: GoHighLevel page builder + Cloudflare Turnstile en el form.

---

## Capturas disponibles

| Archivo | Qué es |
|---|---|
| `contact-desktop-full.png` / `contact-mobile-full.png` | Página completa 1440 / 390 |
| `sec-01-topbar-header.png` | Top bar + header/nav |
| `sec-02-hero.png` | Hero |
| `sec-03-contact-cards.png` | Tarjetas de contacto |
| `sec-04-quote-form.png` | Formulario Get A Quote |
| `sec-05-why-reach-out.png` | Why Reach Out |
| `sec-06-how-it-works.png` | How It Works |
| `sec-07-why-choose-a.png` | Why Choose (primera instancia) |
| `sec-08-service-areas.png` | Service Areas + mapa |
| `sec-09-reviews.png` | Reviews |
| `sec-10-cta.png` | CTA final |
| `sec-11-follow-footer.png` | Follow Us + footer |

---

## Recorrido sección por sección

### 1. Top bar (`#section-9qRi5IlZM1`)
- **Objetivo:** contacto siempre visible arriba (teléfono, email, horario).
- **Contenido:** 3 ítems con emoji ☎️ ✉️ 📅.
- **Layout:** desktop en una fila; mobile los apila.
- **Funciona:** pone el teléfono/horario por encima del pliegue; da sensación "local y disponible".
- **Mal:** emojis como iconografía (se ven baratos e inconsistentes entre SO); barra roja saturada; contraste texto/fondo justo; en mobile ocupa mucho alto antes de ver nada de valor.
- **Spotlyn mejor:** iconos SVG propios (teléfono, correo, reloj) en la paleta teal; top bar delgada y sobria, click-to-call real (`tel:`) y `mailto:`; en mobile **colapsar** a solo el botón de llamada para no gastar altura.

### 2. Header / Nav (`#section-8_ef4CiDWu`)
- **Objetivo:** branding + navegación (Home, Services, Recurring Cleaning, About Us, Join Our Team, FAQ, Contact) + CTA.
- **Layout:** logo izquierda, nav centro/derecha, botón "Get a Quote"; mobile = hamburguesa.
- **Funciona:** CTA persistente en el header.
- **Mal:** logo tipo "mascota" (hombre con gorra) genérico de banco de imágenes; demasiados ítems de menú para una landing; jerarquía plana (todo mismo peso).
- **Spotlyn mejor:** como es **una landing**, nav mínima con **anchor links** (Services · How It Works · Service Areas · FAQ) + CTA "Free Quote" sólido. Logo circular real de Spotlyn. Header sticky con cambio sutil de sombra al hacer scroll.

### 3. Hero (`#section-puENsCscw`)
- **Objetivo:** promesa + doble CTA ("Get a Free Quote", "Talk to Our Team").
- **Contenido:** H1 "Let's Make Your Home Shine." + párrafo + 2 botones + foto (mujer con laptop al teléfono).
- **Layout:** desktop 2 columnas (texto izq / imagen der); mobile apilado texto→imagen.
- **Funciona:** promesa clara, doble CTA, prueba de localidad ("Cincinnati and nearby areas").
- **Mal:** la foto es stock de oficina (una señora con laptop) **que no comunica limpieza**; el H1 está partido en dos `<h1>` ("Let's Make Your" / "Home Shine") → **dos H1**, mal para SEO/accesibilidad; apóstrofo tipográfico roto (`Let´s`); contraste del párrafo flojo sobre fondo claro.
- **Spotlyn mejor:** **un solo H1**. Foto real de **casa/espacio impecable** (tenemos fotos propias). Hook creativo de marca: *"From spot to spotless."* Badge de confianza inline (Licensed FL LLC · Free quotes). CTA primario → ancla `#quote`.

### 4. Tarjetas de contacto (`#section-6stFkmvqva`)
- **Objetivo:** 4 tarjetas (Phone, Email, Location, Business Hours).
- **Layout:** fila de 4 en desktop; 1 columna en mobile.
- **Funciona:** repite los datos clave en formato escaneable.
- **Mal:** **redundante** con el top bar (mismos datos 2–3 veces en la misma página); **datos inconsistentes** entre secciones: el top bar dice `(513) 960-5978` / `info@anghelscleaning.com` y las tarjetas dicen `(513) 555-0108` (número de ejemplo 555) / `info@anghelcleaning.com` (dominio mal escrito). Iconos circulares rojos genéricos.
- **Spotlyn mejor:** **una sola fuente de verdad** para datos de contacto (`src/config/site.ts` vía env). Tarjetas con iconos SVG propios, cada una **accionable** (`tel:`, `mailto:`, link a mapa). Evitar duplicar: estos datos viven en footer + top bar, no en 3 lugares.

### 5. Formulario Get A Quote (`#section-FTz1eF7AC3` / `#form-builder`)
- **Objetivo:** capturar el lead (el core de conversión de la página).
- **Contenido:** título "Get A Quote⬇️" + "Request My Free Quote". Ver **mapeo de lógica** abajo.
- **Layout:** tarjeta con borde rojo; grid de 2 columnas en desktop, 1 en mobile; textarea a ancho completo; consentimiento + botón.
- **Funciona:** form **cualificado** (tipo de limpieza, dormitorios, baños, ft², ZIP) → leads útiles. Disclaimer legal correcto: "Submitting this request does not create a confirmed booking", links a Privacy/Terms, consentimiento SMS con STOP/HELP y "Consent is not a condition of purchase". Campos UTM/referrer ocultos para atribución.
- **Mal:** **sin asteriscos reales de validación visible / sin estados** aparentes (todo `required=false` en el DOM; la validación es JS de GHL). El **select de servicio es un input de texto** estilizado (frágil, mala accesibilidad). Hay **dos checkboxes de consentimiento pero el promocional está oculto** (`hidden`), así que en la práctica solo se muestra uno → la separación de consentimientos que la ley de SMS recomienda **no se cumple visualmente**. Emoji en el título. Mucho campo "required" puede bajar completion.
- **Spotlyn mejor:** `react-hook-form` + **Zod**, `<select>` nativo accesible para servicios, labels asociadas, `aria-invalid`, foco visible, mensajes de error inline, estados **loading / success / error**. **Dos** checkboxes de consentimiento **visibles, separados y sin marcar** (servicio + promocional), redactados para Spotlyn. Campos duros opcionales salvo los 4–5 esenciales para subir conversión. UTM/referrer ocultos autollenados desde la URL. Honeypot anti-spam.

### 6. Why Reach Out to US? (`#section-bQ4lbO-nb4`)
- **Objetivo:** reducir fricción emocional antes del form (Fast Responses, Friendly Support, Flexible Scheduling, Local Trusted Team).
- **Layout:** 4 columnas desktop / apiladas mobile, icono + título + texto.
- **Funciona:** responde "¿por qué contactar ya?".
- **Mal:** **errores de ortografía por todas partes**: "Fiendly", "Schedulling", "We respons", "yor life", "Cicinnati". Títulos marcados como `<h1>` (múltiples H1). Diseño de tarjeta plano y genérico.
- **Spotlyn mejor:** copy impecable en inglés, jerarquía correcta (`h2` sección + `h3` tarjetas), iconos de marca, microcopy que refuerza el beneficio (respuesta rápida, agenda flexible, equipo local con licencia FL).

### 7. How It Works (`#section-PjzT3uPNTf`)
- **Objetivo:** proceso en 4 pasos (Request a Quote → We Confirm Details → We Clean Your Home → Enjoy More Free Time).
- **Layout:** 4 pasos numerados en fila (desktop) / columna (mobile), iconos de línea.
- **Funciona:** **muy bueno** — clarifica expectativas y baja la ansiedad de "¿qué pasa después de enviar?". Numeración clara.
- **Mal:** iconos de línea grises genéricos; sin conexión visual entre pasos (no hay línea/flecha que guíe el ojo).
- **Spotlyn mejor:** mantener 4 pasos (patrón ganador), con iconos propios, conector visual (línea punteada/flecha), y animación on-scroll escalonada. Copy de marca.

### 8. Why Choose (DUPLICADA — `#section-bb7lrPXY6K` **y** `#section-gmqOndaVVP`)
- **Objetivo:** razones para elegirlos.
- **Problema grave:** la sección aparece **dos veces** con contenido casi idéntico:
  - Instancia A "We Treat Home Like It´s Our Own": Quick Response, Friendly Service, Respectful Home Care, Clear Communication, Satisfaction Focused.
  - Instancia B "We Treat Your Home Like It's Our Own": Punctuality, Confidentiality, Friendly Service, Real Relationships, Extra Care Every Visit.
- **Mal:** duplicación evidente (descuido de armado en GHL), redundante con "Why Reach Out", infla la página sin aportar, apóstrofo roto, fondo oscuro con contraste irregular.
- **Spotlyn mejor:** **una sola** sección de diferenciadores, fusionando los mejores puntos (puntualidad, equipo con licencia/confiable, atención al detalle, comunicación clara, satisfacción). Sin duplicados.

### 9. Service Areas (`#section-ydIFslV1RC`)
- **Objetivo:** cobertura geográfica (Cincinnati, Hyde Park, Oakley, Blue Ash, West Chester, Norwood…).
- **Layout:** lista de áreas + mapa a la derecha (desktop); apilado en mobile.
- **Funciona:** SEO local + tranquiliza "¿trabajan en mi zona?". El mapa refuerza localidad.
- **Mal:** mapa como imagen decorativa pesada; lista hardcodeada.
- **Spotlyn mejor:** áreas de servicio desde `NEXT_PUBLIC_SERVICE_AREAS` (config), chips/pills accesibles, texto "and nearby areas", mapa ligero/estático opcional. Localizado a Florida.

### 10. Reviews (`#section-HvVG5ZRQ9L`)
- **Objetivo:** prueba social (3 testimonios con foto, estrellas, nombre + ciudad).
- **Layout:** 3 cards en fila (desktop) / carrusel-columna (mobile).
- **Funciona:** la prueba social sube conversión… **si es real**.
- **Mal (crítico):** los testimonios son **claramente fabricados** (Sarah M. / Michael T. / Jessica R. con fotos de stock, texto con erratas "so work with"). Riesgo legal/credibilidad.
- **Spotlyn mejor:** **NO inventar testimonios.** Componente alimentado por `src/data/reviews.ts` (vacío al inicio); la sección se **oculta** mientras no haya reseñas reales. En su lugar, **franja de confianza con datos verificables**: "Licensed Florida LLC", "Free quotes", "Flexible scheduling" (y "Satisfaction guarantee" **solo si el cliente lo aprueba**).

### 11. CTA final (`#section-KYOqby2JSY`)
- **Objetivo:** último empujón ("Ready for a Cleaner, Happier Home." + botones).
- **Funciona:** buen cierre, recuerda el CTA tras scrollear todo.
- **Mal:** muy corto/plano, repite botones sin nuevo argumento.
- **Spotlyn mejor:** banda CTA con contraste de marca, recordatorio del beneficio + "Free quote in minutes", botón → `#quote`.

### 12. Follow Us + Footer (`#section-HsM9Fue4rk`)
- **Objetivo:** redes, Quick Links, Services, Service Areas, Legal, Contact, copyright.
- **Layout:** multi-columna desktop / apilado mobile.
- **Funciona:** footer completo, links legales presentes.
- **Mal:** fondo oscuro con contraste variable; repite (otra vez) datos de contacto; "LEGAL" aparece varias veces.
- **Spotlyn mejor:** footer limpio en teal oscuro, columnas ordenadas, datos desde config, links a `/privacy-policy` y `/terms`, redes reales de Spotlyn (o placeholder TODO), `HouseCleaning` JSON-LD coherente.

---

## Tabla resumen

| # | Sección (ref.) | Objetivo | Qué funciona | Qué está mal | Qué hace Spotlyn mejor |
|---|---|---|---|---|---|
| 1 | Top bar | Contacto visible | Tel/horario arriba | Emojis, rojo saturado, altura en mobile | SVG propios, `tel:`, colapsa en mobile |
| 2 | Header/Nav | Branding + nav | CTA persistente | Logo mascota stock, menú largo | Nav de anclas, logo real, sticky sutil |
| 3 | Hero | Promesa + CTA | Doble CTA, localidad | Foto de oficina, **2 H1**, apóstrofo roto | 1 H1, foto de casa real, "From spot to spotless" |
| 4 | Contact cards | Datos escaneables | Formato claro | **Datos duplicados e inconsistentes** | Fuente única (config), tarjetas accionables |
| 5 | Form Get A Quote | Captar lead | Cualificado, legal SMS, UTM | Select=input texto, consent promo oculto | Zod+RHF, select nativo, 2 consents visibles, estados |
| 6 | Why Reach Out | Bajar fricción | Responde "por qué ya" | **Muchas erratas**, múltiples H1 | Copy impecable, jerarquía correcta |
| 7 | How It Works | Expectativas | **Muy efectivo** (4 pasos) | Iconos genéricos, sin conector | 4 pasos con iconos propios + animación |
| 8 | Why Choose | Diferenciadores | Argumentos de confianza | **DUPLICADA**, redundante | Una sola sección fusionada |
| 9 | Service Areas | Cobertura/SEO local | Tranquiliza + SEO | Mapa pesado, hardcode | Áreas desde config, chips, FL |
| 10 | Reviews | Prueba social | Sube conversión si real | **Testimonios falsos** | Data-driven, oculta si vacío + trust bar |
| 11 | CTA final | Último empujón | Buen cierre | Plano, repetitivo | Banda de marca con beneficio |
| 12 | Follow/Footer | Links + legal | Completo | Contraste, datos repetidos | Footer limpio, config, legal, JSON-LD |

---

## Mapeo de la lógica del formulario (patrón, no copia)

Campos detectados en el DOM de la referencia (`contact-data.json`):

| Label | `name` (ref.) | Tipo | Notas |
|---|---|---|---|
| First Name * | `full_name` | text | placeholder "Enter your first name" |
| Phone Number * | `phone` | tel | "+1 (555) 000-0000" |
| Email Address * | `email` | email | "your@email.com" |
| ZIP Code * | `postal_code` | text | "Enter your ZIP code" |
| What type of cleaning do you need? * | (id GHL) | **input de texto** con dropdown | debería ser `<select>` |
| Number of Bedrooms * | (id GHL) | number | |
| Number of Bathrooms * | (id GHL) | number | |
| Square Feet * | (id GHL) | number | "Approximate square feet" |
| Anything else we should know? | (id GHL) | textarea | opcional |
| UTM Source/Medium/Campaign/Content/Term | 5 inputs | hidden text | atribución |
| Referrer | 1 input | hidden text | atribución |
| Consentimiento **servicio** | checkbox "I Agree" | visible | ver texto abajo |
| Consentimiento **promocional** | checkbox "I Agree" | **oculto** | ver texto abajo |
| (anti-bot) | `cf-turnstile-response` | hidden | Cloudflare Turnstile |

**Servicios ofrecidos (del footer/página Services):** Basic Clean · Deep Clean · Recurring Cleaning · Move-In/Move-Out · Post-Construction · Airbnb Cleaning.

**Texto de consentimiento 1 (servicio, patrón):** *"I agree to receive informational and service-related text messages … regarding my quote request, … scheduling, appointment confirmations/reminders, property access, service updates, and customer support. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for assistance. Consent is not a condition of purchase."*

**Texto de consentimiento 2 (promocional, patrón):** *"I agree to receive occasional promotional text messages … including special offers, referral promotions, seasonal promotions, and cleaning service reminders. Message frequency varies. … Reply STOP … HELP … Consent is not a condition of purchase."*

**Disclaimer legal:** *"By submitting this form, you acknowledge our Privacy Policy and Terms of Service. Submitting this request does not create a confirmed booking."*

> Para Spotlyn: mismo **patrón estructural y de cumplimiento** (SMS/TCPA: frecuencia variable, cargos, STOP/HELP, consentimiento no condicionado a la compra, consentimientos separados), pero **copy nuevo** redactado para **Spotlyn Cleaning Services LLC** y **ambos checkboxes visibles y sin marcar**.

### Servicios para el select de Spotlyn (solicitados en el brief)
Standard Clean · Deep Clean · Recurring Cleaning · Move-In / Move-Out · Post-Construction · Airbnb / Vacation Rental.

---

## Aprendizajes de las páginas de navegación

**Services:** 6 servicios (Basic/Standard, Deep, Recurring, Move-In/Out, Post-Construction, Airbnb). Ejes de calidad: planes a medida, productos eco-friendly, equipo entrenado, agenda flexible.

**Recurring Cleaning:** 3 planes **Weekly · Bi-Weekly · Monthly** ("Bi-Weekly" suele ser el "Most Popular"). *What's included:* Kitchen Surfaces, Bathroom Sanitizing, Dusting, Vacuuming & Mopping, Bedrooms & Living Areas, High-Touch Surfaces.

**FAQ típicas del rubro (base para la sección FAQ de Spotlyn):**
- What areas do you serve?
- What is included in a standard clean?
- Do I need to be home during the cleaning?
- Do you bring your own cleaning supplies?
- How do I book a cleaning?
- What if I need to reschedule?
- (añadir Spotlyn) Are you licensed/insured? · Do you offer free quotes? · How is pricing calculated (ft²/rooms)? · Are products pet/child-safe?

---

## Arquitectura propuesta para la landing de Spotlyn

Concepto creativo central: **"From Spot to Spotless"** (del logo). Paleta de marca: **teal profundo + turquesa brillante + menta/crema** (extraída del logo). Nada de Inter ni gradientes morados genéricos.

### Intro (una vez por sesión, ~3–4s, skippeable, respeta `prefers-reduced-motion`)
Pantalla sucia → entra atomizador SVG → rocía bruma → pasa el paño (máscara) → destello del "spot" del logo → revela la landing. La landing se renderiza debajo desde el inicio (no afecta LCP). En **mobile** al terminar/skip abre directo en `#quote`; en **desktop** en el hero.

### Orden de secciones (landing única)

| # | Sección | Origen | Cambio vs. referencia |
|---|---|---|---|
| 0 | **Intro animada** | NUEVO | No existe en la ref.; diferenciador de marca |
| 1 | **Top bar** (slim, colapsa en mobile) | ref. §1 | SVG, `tel:`, sin emojis, 1 fuente de datos |
| 2 | **Header sticky** (anclas + "Free Quote") | ref. §2 | Nav mínima de landing, logo real |
| 3 | **Hero** (1 H1, foto de casa, trust inline) | ref. §3 | 1 H1, imagen real, hook de marca, CTA→#quote |
| 4 | **Trust bar** (Licensed FL LLC · Free quotes · Flexible scheduling) | NUEVO (reemplaza reviews falsas) | Datos verificables en vez de testimonios inventados |
| 5 | **Get A Quote** `#quote` (form Zod+RHF) | ref. §5 | Form robusto, 2 consents visibles, estados, UTM |
| 6 | **Services** (6 tipos, cards) | ref. Services | Resumen de servicios en la landing (la ref. no lo tenía en /contact) |
| 7 | **How It Works** (4 pasos + conector + animación) | ref. §7 | Patrón ganador, mejorado |
| 8 | **Why Choose Spotlyn** (1 sección fusionada) | ref. §6+§8 | Elimina duplicado, copy impecable |
| 9 | **Service Areas** (FL, chips desde config) | ref. §9 | Config-driven, localizado FL |
| 10 | **Reviews** (data-driven, oculta si vacío) | ref. §10 | Sin testimonios falsos |
| 11 | **FAQ** (acordeón accesible) | ref. FAQ | Preguntas reales del rubro, accesible |
| 12 | **CTA final** (banda de marca → #quote) | ref. §11 | Con beneficio, no solo botones |
| 13 | **Footer** (config, legal, redes, JSON-LD) | ref. §12 | Limpio, datos únicos |
| + | **Botón flotante "Free Quote"** (mobile) | NUEVO | Siempre a un tap del form |
| + | Páginas `/privacy-policy` y `/terms` (plantilla TODO) | NUEVO | Soporte legal del form |

### Qué se **agrega** frente a la referencia
- Intro animada de marca (atomizador + paño + revelado).
- Trust bar verificable (en lugar de reviews falsas).
- Sección Services dentro de la landing.
- FAQ accesible en la landing.
- Botón flotante mobile; apertura mobile directa en `#quote`.
- SEO real: metadata, OG, **JSON-LD `HouseCleaning`**, `sitemap.xml`, `robots.txt`.
- Datos de negocio **configurables** (`src/config/site.ts` ← env).

### Qué se **mejora**
- Un solo H1; jerarquía `h2/h3` correcta.
- Datos de contacto en una única fuente de verdad (fin de inconsistencias).
- Form accesible y validado (Zod), con estados y **2 consentimientos SMS visibles y separados**.
- Eliminación del duplicado "Why Choose".
- Copy impecable en inglés (sin erratas) y tono cercano/confiable/profesional.
- Imágenes reales de casas con `next/image` + `sizes`.
- Accesibilidad AA, responsive 320–1920px sin scroll horizontal, Lighthouse ≥90 mobile.

### Qué se **descarta**
- Testimonios inventados.
- Datos de contacto duplicados en 3 sitios.
- Emojis como iconos.
- Nav de sitio multi-página (es una landing).

---

## Stack propuesto (para Fase 2, a confirmar en la aprobación)
- **Next.js (App Router) + TypeScript + Tailwind**, `output: "standalone"`.
- **Framer Motion** para la intro y animaciones on-scroll (API declarativa, `prefers-reduced-motion` nativo, excelente para secuencias cortas y entra/sale por scroll; GSAP sería overkill para este alcance).
- Route handler `/api/quote` → reenvía a `QUOTE_WEBHOOK_URL`.
- Docker multi-stage + compose.

---

**➡️ Siguiente paso:** revisar y aprobar esta propuesta antes de pasar a la Fase 2 (Impeccable: init → shape → craft → …).
