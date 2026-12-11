# 🍣 Sushihiguerote - Memoria Técnica de Avances (Advance)

**Última actualización:** 10 de Diciembre, 2026  
**Repositorio:** `https://github.com/rhectoroc/sushihiguerote.git`  
**Rama:** `main`  
**Despliegue:** Easypanel (Docker + Nginx multi-stage)

---

## 📌 Resumen de lo Realizado

### 1. Inicialización y Despliegue de la Aplicación
- **Stack Base:** React 19 + TypeScript + Vite + Hono (Backend API) + Framer Motion + Lucide React + Swiper v14.
- **Configuración de Despliegue:**
  - `Dockerfile` multi-stage (Node 20 Alpine para build + Nginx Alpine para servir archivos estáticos).
  - `nginx.conf` con soporte para React Router (`try_files $uri $uri/ /index.html`).
- **SEO & Branding:**
  - Metadatos Open Graph, Twitter Cards, títulos y descripciones optimizadas en `index.html`.
  - Favicon corporativo configurado con el logo oficial.

---

### 2. Experiencia de Usuario, Animaciones y Micro-interacciones
- **Botones de Llamado a la Acción (CTA):**
  - Animación continua de pulso (`pulse`) y estados táctiles activos optimizados para móviles y escritorio.
- **Sección "Super Promos" (Cards Swiper 3D):**
  - Componente [`CardsSwiper.tsx`](src/components/CardsSwiper.tsx) con efecto 3D `EffectCards`.
  - Autoplay ajustado a 2.5s para dinamismo.
  - Blobs de luz flotantes y difuminados de fondo (`glowing-blob`).
- **Sección "Promociones" (Coverflow Swiper 3D):**
  - Componente [`CoverflowSwiper.tsx`](src/components/CoverflowSwiper.tsx) implementando efecto `EffectCoverflow`.
  - Corrección de escalado forzado de diapositivas en CSS para evitar tarjetas desproporcionadas.
  - Proporción vertical ~1:2 adaptada a pósteres (310x600 px en escritorio, 260x500 px en móviles), eliminando cortes de imagen.
- **Ajuste de Scroll y Navegación:**
  - Configuración de `scroll-padding-top: 110px` en `html` (`index.css`), evitando que el navbar fijo tape los encabezados al hacer clic en los enlaces del menú.
- **Sección "Nuestro Menú" (Efecto Lupa + Fondo Animado):**
  - Implementación de animación interactiva estilo **lupa** en [`GridSection.tsx`](src/components/GridSection.tsx): calcula dinámicamente `transform-origin` según la posición del cursor/mouse en las imágenes del menú (`scale(2.2)`).
  - Blobs ambientales flotantes agregados al fondo de la sección para dar profundidad visual.

---

### 3. Herramientas y Utilidades
- **Generador de Código QR:**
  - Script [`generate_qr.cjs`](generate_qr.cjs) para generar códigos QR de alta resolución con el logo de Sushihiguerote incrustado en el centro y nivel de corrección de error 'H'. Generó `QR_Sushihiguerote.png`.

---

### 4. Auditoría y Parches de Seguridad
- **Vulnerabilidades de Dependencias (`npm audit`):**
  - De **7 vulnerabilidades** (2 críticas en `shell-quote` y 5 moderadas en `jimp`/`file-type`/`phin`) a **0 vulnerabilidades**.
  - Se configuró `overrides` en `package.json` para fijar `shell-quote@^1.12.0`.
  - Se eliminó la dependencia huérfana de `jimp` en producción.
- **Hardening de Nginx (`nginx.conf`):**
  - `server_tokens off;` para evitar fingerprinting de versión.
  - Cabeceras de seguridad agregadas:
    - `X-Frame-Options "SAMEORIGIN"` (protección contra clickjacking).
    - `X-Content-Type-Options "nosniff"` (previene MIME sniffing).
    - `X-XSS-Protection "1; mode=block"`.
    - `Referrer-Policy "strict-origin-when-cross-origin"`.
    - `Permissions-Policy "camera=(), microphone=()"`.
  - Cache inmutable (`max-age=31536000, immutable`) para bundles en `/assets/`.
- **Hardening de API Hono (`server/index.ts`):**
  - Middleware `secureHeaders()` activado en todas las rutas `/api/*`.
- **Protección contra Reverse Tabnabbing:**
  - Todos los enlaces con `target="_blank"` (`Navbar.tsx`, `Hero.tsx`, `Footer.tsx`, `ImageModal.tsx`) actualizados con `rel="noopener noreferrer"`.
- **Protección de Secretos (`.gitignore`):**
  - Agregadas reglas estrictas para bloquear archivos `.env`, `.env.*` y credenciales locales.

---

### 5. Lanzamiento de Delivery en Guatire
- **Cinta Continua / Marquee Ticker ([`DeliveryMarquee.tsx`](src/components/DeliveryMarquee.tsx)):**
  - Barra animada horizontal situada estratégicamente entre el Hero y las Super Promos.
  - Íconos interactivos (`Bike`, `Flame`, `Sparkles`, `MapPin`) y mensajes rotativos en loop continuo.
  - Pausa automática de desplazamiento al interactuar (`hover`).
  - Botón de acción rápida *"Pedir a Guatire"* con enlace personalizado a WhatsApp.
  - Evento de clic en la cinta configurado para abrir el modal informativo.
- **Ventana Emergente / Modal de Bienvenida ([`GuatireModal.tsx`](src/components/GuatireModal.tsx)):**
  - Pop-up informativo diseñado con glassmorphism oscuro, borde superior de neón rojo y badge pulsante (`¡NUEVA ZONA DE COBERTURA! 🛵`).
  - Activación automática diferida a los 1.2s de ingresar a la página si no ha sido cerrado previamente en la sesión (`sessionStorage`).
  - Botón principal de llamada a la acción con mensaje pre-cargado para WhatsApp:  
    `"Hola! Quiero hacer un pedido con delivery en Guatire 🍣🛵"`.
  - Botón secundario para cerrar la ventana y realizar scroll suave hacia la sección `#super-promos`.
- **Corrección de Visibilidad del Cursor (`CustomCursor.tsx`):**
  - Se identificó colisión de `z-index` entre el cursor personalizado y el fondo de la ventana emergente.
  - Elevación de prioridad del cursor a `z-index: 2147483647` (máximo nivel del estándar CSS) y ajuste del modal a `99999`, garantizando visibilidad total y comportamiento hover fluido sobre todos los elementos interactivos.

---

### 6. Optimización Responsive Integral en toda la Web
- **Optimización de la Ventana Emergente Guatire en Móviles:**
  - Eliminación de dimensiones excesivamente alargadas mediante `max-height: calc(100dvh - 1.5rem)`.
  - Desplazamiento vertical interno suave e invisible (`scrollbar-width: none`).
  - Reducción ergonómica del padding interno en móviles (`1.25rem 1rem 1rem`).
  - Adaptación de fuentes y espaciados de la lista de características para lectura rápida en pantallas pequeñas sin saturación visual.
- **Espaciados Verticales de Secciones:**
  - Reducción del padding entre secciones en dispositivos móviles de `7rem` (112px) a `3.5rem` / `2.75rem`, eliminando vacíos innecesarios.
- **Escalabilidad Tipográfica:**
  - Encabezados de secciones adaptados dinámicamente de `3.5rem` a `2.4rem` / `2.0rem` / `1.8rem` en smartphones.
  - Subtítulos ajustados para no sobrecargar el ancho de pantalla.
- **Hero & Dynamic Viewport (`100dvh`):**
  - Migración a unidades `100dvh` en móviles para prevenir saltos de layout cuando se muestra u oculta la barra de direcciones del navegador.
- **Swipers 3D en Teléfonos Pequeños:**
  - Dimensiones adaptadas a `245x470px` (Super Promos) y `230x440px` (Coverflow) en resoluciones `< 480px`, asegurando márgenes laterales limpios.
- **Menú Grid & Modales de Imagen:**
  - Distribución a 1 columna centrada en pantallas menores a 600px.
  - Reposicionamiento del botón de cierre y botones de compra en el modal de imágenes para fácil toque con el pulgar.
- **Navbar Móvil:**
  - Escala de logo optimizada (44px) y ajuste de altura del menú desplegable (`mobile-menu-overlay`) para evitar solapamientos con cabeceras de sistema.

---

### 7. Limpieza Temporal de Promociones y Desactivación de Delivery en Guatire (10 de Dic, 2026)
- **Retiro de Promociones en Vista Principal ([`Home.tsx`](src/pages/Home.tsx)):**
  - Se removieron temporalmente las secciones **Super Promos** (`CardsSwiper`) y **Promociones** (`CoverflowSwiper`) a la espera de las nuevas imágenes/actualizaciones.
  - Se mantienen los archivos de componentes intactos para su rápida reactivación.
- **Desactivación de Anuncio y Banner de Guatire:**
  - Se retiraron [`DeliveryMarquee.tsx`](src/components/DeliveryMarquee.tsx) y [`GuatireModal.tsx`](src/components/GuatireModal.tsx) de [`Home.tsx`](src/pages/Home.tsx), limitando nuevamente la cobertura visible a Higuerote.
- **Actualización de Navegación ([`Navbar.tsx`](src/components/Navbar.tsx)):**
  - Se eliminaron los enlaces `#super-promos` y `#promos` tanto en la barra de escritorio como en el menú móvil, dejando únicamente `Inicio`, `Menú` y `Haz tu pedido`.
- **Control de Caché y Recarga Automática en Producción:**
  - **Nginx ([`nginx.conf`](nginx.conf)):** Reglas estrictas `Cache-Control: no-store, no-cache, must-revalidate, max-age=0` para `index.html` y `version.json`, manteniendo caché de 1 año solo para `/assets/` con hash.
  - **Meta Tags ([`index.html`](index.html)):** Cabeceras `Cache-Control`, `Pragma` y `Expires` para WebViews móviles.
  - **Manifiesto de Versión ([`vite.config.ts`](vite.config.ts) y [`App.tsx`](src/App.tsx)):** Generación automática de `dist/version.json` por build y verificación en el cliente al abrir o volver a la pestaña (`visibilitychange`) para recargar automáticamente ante un nuevo despliegue.

---

## 🚀 Estado Actual
- **Build de producción:** `npm run build` compila con éxito (0 errores).
- **Vulnerabilidades:** 0 vulnerabilidades reportadas por `npm audit`.
- **Git:** Todos los cambios sincronizados con la rama `main` de GitHub.

---

## 📋 Tareas Pendientes / Próximos Pasos (Backlog)
1. **Configuración de Dominio & DNS:**
   - Apuntar registros DNS de `sushihiguerote.com` al servidor / Easypanel si aún requiere verificación SSL final.
2. **Optimización de Assets:**
   - Posible conversión de imágenes pesadas a formato WebP o AVIF para acelerar tiempos de carga inicial.
3. **Google Maps / Redirecciones:**
   - Validar enlace directo a Google Maps o reseña de Google My Business en el footer.
