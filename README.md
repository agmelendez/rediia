# Portal Web Institucional · RedIIA UNED Costa Rica (v3.0)

Sitio web oficial de la **Red Institucional de Inteligencia Artificial (RedIIA)** de la **Universidad Estatal a Distancia (UNED)** de Costa Rica, creada por la *Política Institucional de Inteligencia Artificial en la UNED* (Acuerdo del Consejo Universitario `CU-2025-385A`).

Este documento está dirigido a equipos técnicos de la **Dirección de Tecnología, Información y Comunicaciones (DTIC)** y personal de TI encargado de auditar, instalar, desplegar y mantener el portal en entornos de pruebas o producción.

---

## 1. Resumen Técnico y Arquitectura

| Característica | Especificación |
|---|---|
| **Tipo de aplicación** | Sitio web estático multipágina (HTML5 + CSS3 modular + JavaScript Vanilla ES5/ES6 sin transpilación) |
| **Dependencias de compilación o ejecución** | **Ninguna** (no requiere Node.js, PHP, Python, bases de datos ni gestor de paquetes en producción) |
| **Superficie de ataque** | Mínima: sin backend dinámico, sin formularios de escritura a base de datos, sin librerías JS de terceros, sin `innerHTML` |
| **Accesibilidad** | W3C WCAG 2.1 Nivel AA / Ley N.° 7600 (widget asistivo persistente en `localStorage`, atajos `Alt + A / S / 0..6`, contraste verificado) |
| **Visibilidad en IA (GEO / LLMO)** | `/llms.txt`, `Schema.org` JSON-LD, `robots.txt`, `sitemap.xml` y Fichas Factuales Ejecutivas para cada PDF |
| **Compatibilidad de despliegue** | Nginx, Apache HTTP Server, IIS, contenedores estáticos, GitHub Pages o subcarpeta institucional (`/rediia/`) |
| **Licencia de contenidos** | Creative Commons BY-NC-SA 4.0 Internacional (Ley N.° 6683) |

---

## 2. Estructura del Repositorio

```text
.
├── index.html                        # Inicio: Hero, Arquitectura de la red y las 5 funciones claves (CU-2025-385A)
├── quienes-somos.html                # Lógica de red (holocracia/redarquía) y Directorio en 4 bloques
├── principios-y-protocolos.html      # 9 principios éticos específicos (modelo RAFTS) y protocolos de operación
├── nodos-tematicos.html              # Ciclo de vida en 6 etapas, seguimiento de nodos e inscripción
├── nodo-sandbox.html                 # Nodo Sandbox Institucional de IA y solicitud de apoyo
├── repositorio.html                  # Visor dual PDF / referentes mundiales con 4 categorías y Fichas Factuales
├── contacto.html                     # Ventanilla única, Preguntas Frecuentes (FAQ) y citación APA 7
├── accesibilidad.html                # Declaración de Accesibilidad Web (Ley N.° 7600 / WCAG 2.1 AA)
├── llms.txt                          # Resumen semántico estructurado para agentes e indexadores de IA
├── robots.txt                        # Directivas de rastreo (incluye bots generativos autorizados)
├── sitemap.xml                       # Mapa XML del sitio y documentos PDF oficiales
├── .nojekyll                         # Desactiva procesamiento Jekyll en GitHub Pages
├── LICENSE                           # Licencia Creative Commons BY-NC-SA 4.0
├── README.md                         # Documentación técnica y guía de despliegue en producción
├── assets/
│   ├── css/
│   │   ├── styles.css                # Sistema de diseño institucional UNED (paleta, tipografía y responsive)
│   │   └── a11y-widget.css           # Estilos del panel flotante de accesibilidad y modo alto contraste AAA
│   ├── js/
│   │   ├── rediia-app.js             # Lógica del Repositorio (catálogo, filtros, visor PDF/externos), copiado y menú móvil
│   │   └── a11y-widget.js            # Widget de accesibilidad (10 herramientas asistivas y atajos Alt + A/S/0..6)
│   └── img/                          # Logotipos oficiales UNED/RedIIA e imágenes optimizadas
└── documentos/                       # Documentos PDF oficiales (rutas ASCII limpias sin espacios ni tildes)
    ├── politica-institucional-ia-uned-2025.pdf
    ├── acuerdo-conre-cr-1136-2026.pdf
    ├── propuesta-ruta-trabajo-rediia-conre-2026.pdf
    ├── marco-aplicacion-ia-docencia-uned-2026.pdf
    ├── guia-operativa-docentes-ia-uned-2026.pdf
    ├── guia-estudiantes-ia-uned-2026.pdf
    └── plan-accion-enia-micitt-2025.pdf
```

> **Nota sobre rutas relativas:** Todos los enlaces internos entre páginas, hojas de estilo, scripts, imágenes y PDFs utilizan **rutas relativas limpias** (sin `/` inicial). Esto permite desplegar el sitio indistintamente en la raíz de un dominio (`https://rediia.uned.ac.cr/`) o en una subcarpeta (`https://www.uned.ac.cr/rediia/`) sin recompilar ni reescribir rutas internas.

---

## 3. Control de Versiones y Respaldos en Git

- **`main`**: Rama de producción vigente (**v3.0** multipágina).
- **`v3.0`** *(tag)*: Lanzamiento multipágina alineado a la Política Institucional `CU-2025-385A` y observaciones del Nodo Gestor.
- **`v2.0-respaldo`** *(tag)* y **`respaldo/v2.0-dic2026`** *(rama)*: Respaldo íntegro de la versión 2.0 (página única anterior, incluyendo módulos en pausa como Verificador de Matriz de Umbrales, Campaña, Diagnóstico e Infografías para consulta o reactivación futura).

---

## 4. Requisitos Previos e Instalación Local (Pruebas y Auditoría)

No requiere instalación de dependencias. Para levantar una vista previa local en cualquier equipo con Git y Python 3 (o cualquier servidor estático):

```bash
git clone https://github.com/agmelendez/rediia.git
cd rediia
python3 -m http.server 8765
```

Abrir en el navegador: `http://localhost:8765/index.html`

> **Importante:** Utilice un servidor HTTP local (no `file://`) para validar correctamente el visor PDF en `repositorio.html`, las cabeceras CSP y la navegación entre páginas.

---

## 5. Despliegue en Servidor de Producción (DTIC / UNED)

### 5.1 Preparación de archivos y permisos (Linux)

```bash
# Clonar en la ruta de publicación institucional (ejemplo: /var/www/rediia)
sudo git clone --branch main --single-branch https://github.com/agmelendez/rediia.git /var/www/rediia

# Ajustar propietario y permisos de solo lectura para el servidor web
sudo chown -R root:www-data /var/www/rediia
sudo find /var/www/rediia -type d -exec chmod 755 {} \;
sudo find /var/www/rediia -type f -exec chmod 644 {} \;
```

Para actualizaciones posteriores en producción:

```bash
cd /var/www/rediia
sudo git fetch origin
sudo git reset --hard origin/main
```

> **Seguridad de metadatos Git:** Bloquee el acceso HTTP al directorio `.git/` (incluido en las configuraciones de Nginx y Apache abajo) o despliegue una exportación limpia sin `.git` mediante `git archive main | tar -x -C /var/www/rediia`.

---

### 5.2 Configuración recomendada para Nginx (con cabeceras DTIC)

#### Opción A: Subcarpeta institucional (`https://www.uned.ac.cr/rediia/`)

```nginx
location /rediia/ {
    alias /var/www/rediia/;
    index index.html;
    try_files $uri $uri/ =404;

    # Bloquear archivos ocultos (.git, .gitignore, etc.)
    location ~ /rediia/\. {
        deny all;
        return 404;
    }

    # Cabeceras de Ciberseguridad (Estándar DTIC / Acuerdo CU-1604-2002)
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains; preload" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
    add_header Permissions-Policy "geolocation=(), microphone=(), camera=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=()" always;
    add_header Content-Security-Policy "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data:; frame-src 'self'; frame-ancestors 'self'; object-src 'self'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests;" always;

    # Caché diferenciada por tipo de recurso
    location ~* \.(?:css|js|png|jpg|jpeg|svg|woff2)$ {
        expires 7d;
        add_header Cache-Control "public, max-age=604800";
    }

    location ~* \.pdf$ {
        expires 1d;
        add_header Cache-Control "public, max-age=86400";
        add_header X-Content-Type-Options "nosniff" always;
    }
}
```

#### Opción B: VirtualHost dedicado (`https://rediia.uned.ac.cr/`)

Use las mismas directivas dentro de un bloque `server { listen 443 ssl http2; server_name rediia.uned.ac.cr; root /var/www/rediia; index index.html; ... }` con certificado TLS institucional vigente y redirección permanente `HTTP -> HTTPS` (301).

---

### 5.3 Configuración recomendada para Apache HTTP Server (`.htaccess` o `VirtualHost`)

Requiere los módulos `mod_headers`, `mod_expires` y `mod_deflate` habilitados:

```apache
<Directory "/var/www/rediia">
    Options -Indexes +FollowSymLinks
    AllowOverride None
    Require all granted
    DirectoryIndex index.html

    # Bloquear archivos ocultos y repositorio .git
    RedirectMatch 404 /\.git

    <IfModule mod_headers.c>
        Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains; preload"
        Header always set X-Frame-Options "SAMEORIGIN"
        Header always set X-Content-Type-Options "nosniff"
        Header always set Referrer-Policy "strict-origin-when-cross-origin"
        Header always set Permissions-Policy "geolocation=(), microphone=(), camera=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=()"
        Header always set Content-Security-Policy "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data:; frame-src 'self'; frame-ancestors 'self'; object-src 'self'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests;"
    </IfModule>

    <IfModule mod_expires.c>
        ExpiresActive On
        ExpiresByType text/html "access plus 10 minutes"
        ExpiresByType text/css "access plus 7 days"
        ExpiresByType application/javascript "access plus 7 days"
        ExpiresByType image/png "access plus 30 days"
        ExpiresByType image/jpeg "access plus 30 days"
        ExpiresByType application/pdf "access plus 1 day"
    </IfModule>
</Directory>
```

---

### 5.4 Despliegue en entornos aislados (sin acceso a Google Fonts)

Las hojas HTML cargan las tipografías institucionales `Titillium Web` y `Open Sans` desde `fonts.googleapis.com` / `fonts.gstatic.com`, con respaldo local automático en `Arial, Helvetica, sans-serif`. Si el servidor de producción exige política *zero-external-requests*, se pueden alojar las fuentes `.woff2` en `assets/fonts/` y ajustar `style-src 'self'` y `font-src 'self' data:`.

---

## 6. Ciberseguridad y Cumplimiento Normativo (DTIC UNED)

| Control / Norma | Implementación verificada en el repositorio |
|---|---|
| **CSP estricta (XSS)** | Meta CSP en las 8 páginas con `script-src 'self'`, `default-src 'self'`, `base-uri 'self'`, `form-action 'self'`. Reforzar en producción con `frame-ancestors 'self'` vía cabecera HTTP. |
| **Prevención DOM XSS** | Todo el código en `assets/js/rediia-app.js` y `assets/js/a11y-widget.js` construye nodos exclusivamente con `document.createElement` y `textContent` (**cero `innerHTML` / `eval`**). |
| **Visor PDF seguro** | `frame-src 'self'` y `object-src 'self'` permiten visualizar exclusivamente los PDFs locales de `documentos/`. Los referentes internacionales (`Contexto Mundial`) se abren en nueva pestaña con `rel="noopener noreferrer"` y nunca dentro de un `<iframe>`. |
| **Enlaces externos seguros** | El 100% de enlaces con `target="_blank"` incluye `rel="noopener noreferrer"`. |
| **Higiene del repositorio** | `.gitignore` bloquea borradores (`.docx`, `.pptx`, `.xlsx`, `.py`, `.bak`, archivos de sesiones internas). Cero credenciales, llaves o tokens. |
| **Marco legal Costa Rica / UNED** | Acuerdo `CU-1604-2002`, Acuerdo `CONRE 498-2014`, Ley N.° 7600 (WCAG 2.1 AA), Ley N.° 6683 (`CC BY-NC-SA 4.0`), Ley N.° 8968 (PRODHAB / Derechos ARCO), Ley N.° 8292, Ley N.° 10554, `PUNED REC 03` y `PUNED VP 01`. |

---

## 7. Mantenimiento Técnico y Actualización de Contenidos

### 7.1 Ajuste de URL canónica (si cambia el dominio o ruta)

Las etiquetas `<link rel="canonical">`, el grafo `Schema.org` JSON-LD y `sitemap.xml` apuntan por defecto a:
`https://www.uned.ac.cr/rediia/`

Si DTIC asigna un subdominio o ruta distinta (por ejemplo `https://rediia.uned.ac.cr/`), reemplace esa URL base en:
- Los archivos `*.html` (`<link rel="canonical">` y JSON-LD en `index.html`)
- `sitemap.xml`
- `llms.txt`

### 7.2 Cómo agregar un nuevo documento oficial al Repositorio

1. Guarde el PDF en `documentos/` usando únicamente caracteres ASCII en minúsculas y guiones (sin espacios ni tildes, ej. `acuerdo-cetic-2026-01.pdf`).
2. Registre la ficha documental en el arreglo `documentosRedIIA` dentro de `assets/js/rediia-app.js` asignando una de las 4 categorías válidas: `acuerdos`, `vicerrectorias`, `nacional` o `mundial`.
3. Agregue la URL del nuevo PDF en `sitemap.xml` y en la sección correspondiente de `llms.txt`.

---

## 8. Lista de Verificación Pre-Producción (QA para TI)

- [ ] Acceso vía HTTPS con certificado TLS vigente y redirección automática desde HTTP.
- [ ] Cabeceras de seguridad verificadas con `curl -I https://<dominio>/rediia/` (HSTS, CSP, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).
- [ ] Acceso a `.git/` denegado (`404` o `403`).
- [ ] Las 8 páginas HTML devuelven `200 OK` y **0 errores** en consola del navegador (incluyendo consola CSP).
- [ ] En `repositorio.html`, carga de PDFs locales (`Acuerdos UNED`, `Vicerrectorías`, `Contexto Nacional`) y tarjetas de enlace externo (`Contexto Mundial`) funcionando sin errores.
- [ ] Widget de accesibilidad (`Alt + A`) y atajos de teclado (`Alt + 0..6`, `Alt + S`, `Esc`) verificados.
- [ ] Accesibles `robots.txt`, `sitemap.xml` y `llms.txt` en la raíz del sitio desplegado.

---

## 9. Contacto Técnico e Institucional

- **Correo oficial RedIIA:** `rediia@uned.ac.cr`
- **Teléfono central UNED:** +506 2527-2000
- **Sitio institucional:** https://www.uned.ac.cr
