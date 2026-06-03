/**
 * portfolio.js
 * Autor: Tu Nombre
 * Funciones: modo oscuro, navbar activa, menú hamburguesa,
 *            animaciones reveal, barras de habilidades, año footer,
 *            generación de CV en PDF para descarga.
 */

/* ============================================================
   FUNCIÓN: DESCARGAR CV EN PDF
   Genera una ventana de impresión estilizada con los datos del CV.
   El usuario puede guardar como PDF desde el diálogo de impresión.
   ============================================================ */
function descargarCV() {
  const btn = document.getElementById('btnDescargarCV');
  if (btn) { btn.textContent = 'Generando PDF…'; btn.disabled = true; }

  const cvHTML = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8"/>
<title>CV – Tu Nombre Completo</title>
<style>
  /* ===== RESET ===== */
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  /* ===== PÁGINA ===== */
  @page {
    size: A4 portrait;
    margin: 18mm 20mm 18mm 20mm;
  }

  html, body {
    font-family: 'Georgia', 'Times New Roman', serif;
    font-size: 11pt;
    color: #111;
    background: #fff;
    line-height: 1.55;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  /* ===== CABECERA ===== */
  .cv-header {
    text-align: center;
    border-bottom: 2.5px solid #1a3a5c;
    padding-bottom: 10px;
    margin-bottom: 12px;
  }
  .cv-header h1 {
    font-size: 22pt;
    font-weight: bold;
    letter-spacing: 0.04em;
    color: #0f1113;
    line-height: 1.1;
  }
  .cv-header .subtitulo {
    font-size: 10.5pt;
    color: #1a3a5c;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    margin-top: 3px;
  }
  .cv-header .contacto-info {
    font-size: 9.5pt;
    color: #444;
    margin-top: 6px;
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 0 14px;
  }
  .cv-header .contacto-info span::before {
    content: '•';
    margin-right: 6px;
    color: #1a3a5c;
  }
  .cv-header .contacto-info span:first-child::before { content: ''; margin: 0; }

  /* ===== SECCIONES ===== */
  .seccion { margin-top: 11px; page-break-inside: avoid; }
  .seccion-titulo {
    font-size: 9pt;
    font-weight: bold;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    color: #1a3a5c;
    border-bottom: 1px solid #c8c8c8;
    padding-bottom: 2px;
    margin-bottom: 7px;
  }
  p { margin-bottom: 4px; font-size: 10.5pt; color: #2a2a2a; text-align: justify; }

  /* ===== EDUCACIÓN ===== */
  .edu-item { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 6px; }
  .edu-item h3 { font-size: 10.5pt; font-weight: bold; color: #111; }
  .edu-item .inst { font-size: 9.5pt; color: #555; margin-top: 1px; }
  .edu-item .fecha { font-size: 9pt; color: #777; white-space: nowrap; padding-top: 1px; }

  /* ===== PROYECTOS ===== */
  .proyecto { margin-bottom: 8px; page-break-inside: avoid; }
  .proyecto-header { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 2px; }
  .proyecto-header h3 { font-size: 10.5pt; font-weight: bold; }
  .proyecto-tags { font-size: 8.5pt; color: #1a3a5c; background: #eef2f7; padding: 1px 6px; border-radius: 10px; }
  .proyecto p { font-size: 9.8pt; color: #3a3a3a; }

  /* ===== HABILIDADES ===== */
  .skills-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 20px; }
  .skill-grupo h3 { font-size: 9pt; font-weight: bold; text-transform: uppercase; letter-spacing: 0.08em; color: #1a3a5c; margin-bottom: 1px; }
  .skill-grupo p { font-size: 9.8pt; color: #3a3a3a; }

  /* ===== IDIOMAS ===== */
  .idiomas-row { display: flex; gap: 20px; flex-wrap: wrap; }
  .idioma { font-size: 10pt; }
  .idioma strong { color: #111; }
  .idioma span { color: #555; }

  /* ===== FOOTER ===== */
  .cv-footer { margin-top: 14px; border-top: 1px solid #ccc; padding-top: 5px; text-align: center; font-size: 8pt; color: #aaa; }
</style>
</head>
<body>

<!-- CABECERA -->
<header class="cv-header">
  <h1>Franklin Daniel Hernández Hernández</h1>
  <p class="subtitulo">Tecnólogo en Desarrollo de Software</p>
  <div class="contacto-info">
    <span>Colombia - Sevilla -  Valle del Cauca</span>
    <span>franklindhh127@gmail.com</span>
    <span>github.com/francescodela</span>
    <span>portfolio.html</span>
  </div>
</header>

<!-- PERFIL PROFESIONAL -->
<section class="seccion">
  <h2 class="seccion-titulo">Perfil Profesional</h2>
  <p>Estudiante de Tecnología en Desarrollo de Software en la Universidad del Valle, con formación en diseño de bases de datos relacionales, desarrollo backend con Python, construcción de interfaces y gestión de proyectos colaborativos. Cuento con experiencia en documentación de requerimientos funcionales y no funcionales, modelado de datos y aplicación de metodologías ágiles. Me caracterizo por un enfoque analítico orientado a la resolución de problemas, interés genuino en la arquitectura de software y compromiso constante con las buenas prácticas de desarrollo.</p>
</section>

<!-- EDUCACIÓN -->
<section class="seccion">
  <h2 class="seccion-titulo">Educación</h2>
  <div class="edu-item">
    <div>
      <h3>Tecnología en Desarrollo de Software</h3>
      <p class="inst">Universidad del Valle</p>
    </div>
    <span class="fecha">En curso</span>
  </div>
  <div class="edu-item">
    <div>
      <h3>Técnico en Análisis y Desarrollo de Software</h3>
      <p class="inst">SENA</p>
    </div>
    <span class="fecha">En curso </span>
  </div>
  <div class="edu-item">
    <div>
      <h3>Bachillerato Académico</h3>
      <p class="inst">Colegio General Santander · Sevilla, Valle del cauca, Colombia </p>
    </div>
    <span class="fecha">Graduado</span>
  </div>
</section>

<!-- PROYECTOS DESTACADOS -->
<section class="seccion">
  <h2 class="seccion-titulo">Proyectos Destacados</h2>

  <div class="proyecto">
    <div class="proyecto-header">
      <h3>Sistema de Gestión Cafetera</h3>
      <span class="proyecto-tags">MySQL · Django · Python</span>
    </div>
    <p>Software de gestión y trazabilidad de procesos en finca cafetera. Participé en modelado de base de datos, documentación de requerimientos y desarrollo parcial del frontend.</p>
  </div>

  <div class="proyecto">
    <div class="proyecto-header">
      <h3>Reproductor de Música</h3>
      <span class="proyecto-tags">Python · Tkinter</span>
    </div>
    <p>Aplicación de escritorio para reproducción de audio. Responsable del frontend y parte de la lógica backend.</p>
  </div>

  <div class="proyecto">
    <div class="proyecto-header">
      <h3>Sistema de Gestión de Restaurante</h3>
      <span class="proyecto-tags">Python · Tkinter</span>
    </div>
    <p>Sistema para gestión de pedidos y operaciones de restaurante. Participé en backend y módulo de autenticación para meseros.</p>
  </div>

  <div class="proyecto">
    <div class="proyecto-header">
      <h3>Simulación Empresa Cafexcoop</h3>
      <span class="proyecto-tags">Packet Tracer</span>
    </div>
    <p>Simulación de infraestructura de red empresarial. Responsable del diseño y configuración de equipos en la sede Tuluá.</p>
  </div>

  <div class="proyecto">
    <div class="proyecto-header">
      <h3>Simulación CURP</h3>
      <span class="proyecto-tags">Python · Tkinter</span>
    </div>
    <p>Aplicación que simula la generación de claves de identificación tipo CURP procesando datos personales en algoritmo alfanumérico.</p>
  </div>
</section>

<!-- HABILIDADES TÉCNICAS -->
<section class="seccion">
  <h2 class="seccion-titulo">Habilidades Técnicas</h2>
  <div class="skills-grid">
    <div class="skill-grupo">
      <h3>Lenguajes</h3>
      <p>JavaScript, HTML5, CSS3, Python, SQL, Java</p>
    </div>
    <div class="skill-grupo">
      <h3>Frameworks</h3>
      <p>Django, JavaFX</p>
    </div>
    <div class="skill-grupo">
      <h3>Bases de Datos</h3>
      <p>MySQL, MariaDB</p>
    </div>
    <div class="skill-grupo">
      <h3>Herramientas</h3>
      <p>Git / GitHub, Docker, VSCode, Notion, Trello, Figma</p>
    </div>
  </div>
</section>

<!-- IDIOMAS -->
<section class="seccion">
  <h2 class="seccion-titulo">Idiomas</h2>
  <div class="idiomas-row">
    <div class="idioma"><strong>Español</strong> <span>— Nativo</span></div>
    <div class="idioma"><strong>Inglés</strong> <span>— B1 · Intermedio</span></div>
    <div class="idioma"><strong>Portugués (Brasil)</strong> <span>— B2 · Intermedio Alto</span></div>
  </div>
</section>

<!-- INTERESES -->
<section class="seccion">
  <h2 class="seccion-titulo">Intereses Profesionales</h2>
  <p>Arquitectura de software limpia y escalable · Optimización de bases de datos · Desarrollo backend con APIs robustas · Metodologías ágiles (Scrum, Kanban) · Aprendizaje continuo y adopción de buenas prácticas (SOLID, Clean Code).</p>
</section>

<footer class="cv-footer">Documento generado para uso profesional y académico.</footer>

</body>
</html>`;

  const ventana = window.open('', '_blank', 'width=900,height=700');
  ventana.document.write(cvHTML);
  ventana.document.close();

  // Espera a que cargue y abre el diálogo de impresión/guardar como PDF
  ventana.onload = () => {
    setTimeout(() => {
      ventana.focus();
      ventana.print();
      if (btn) { btn.innerHTML = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg> Descargar CV'; btn.disabled = false; }
    }, 400);
  };
}


/* ============================================================
   1. AÑO AUTOMÁTICO EN EL FOOTER
   ============================================================ */
(function setYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();


/* ============================================================
   2. MODO OSCURO / CLARO (toggle + persistencia en localStorage)
   ============================================================ */
(function initTheme() {
  const btn  = document.getElementById('themeToggle');
  const html = document.documentElement;

  // Lee el tema guardado o usa la preferencia del sistema
  const saved = localStorage.getItem('portfolio-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = saved || (prefersDark ? 'dark' : 'light');

  applyTheme(initialTheme);

  btn.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('portfolio-theme', next);
  });

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    const isDark = theme === 'dark';
    btn.setAttribute('aria-label', isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
    btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
  }
})();


/* ============================================================
   3. MENÚ HAMBURGUESA (mobile)
   ============================================================ */
(function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const nav       = document.getElementById('main-nav');

  if (!hamburger || !nav) return;

  hamburger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen.toString());
    hamburger.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  });

  // Cierra el menú al hacer clic en un enlace (mobile UX)
  nav.querySelectorAll('.navbar__link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.setAttribute('aria-label', 'Abrir menú');
    });
  });

  // Cierra con tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      nav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.focus();
    }
  });
})();


/* ============================================================
   4. ENLACE ACTIVO EN NAVBAR (IntersectionObserver por sección)
   ============================================================ */
(function initActiveNav() {
  const links    = document.querySelectorAll('.navbar__link[data-section]');
  const sections = document.querySelectorAll('section[id]');

  if (!links.length || !sections.length) return;

  // Observa qué sección está más visible
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Quita la clase activa de todos
          links.forEach(l => l.classList.remove('active'));
          // Activa el enlace correspondiente a la sección visible
          const activeLink = document.querySelector(
            `.navbar__link[data-section="${entry.target.id}"]`
          );
          if (activeLink) activeLink.classList.add('active');
        }
      });
    },
    {
      rootMargin: `-${getNavHeight()}px 0px -60% 0px`,
      threshold: 0
    }
  );

  sections.forEach(s => observer.observe(s));

  function getNavHeight() {
    const nav = document.querySelector('.navbar');
    return nav ? nav.offsetHeight : 68;
  }
})();


/* ============================================================
   5. ANIMACIONES REVEAL (entran al hacer scroll)
   ============================================================ */
(function initReveal() {
  const elements = document.querySelectorAll('.reveal');

  if (!elements.length) return;

  // Si el navegador no soporta IntersectionObserver, muestra todo
  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target); // Solo se anima una vez
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach(el => observer.observe(el));
})();


/* ============================================================
   6. BARRAS DE HABILIDADES ANIMADAS
   Las barras se activan cuando entran al viewport.
   El CSS usa la variable --target para el ancho final.
   ============================================================ */
(function initSkillBars() {
  const fills = document.querySelectorAll('.skill-bar__fill');

  if (!fills.length) return;

  if (!('IntersectionObserver' in window)) {
    // Fallback: anima inmediatamente
    fills.forEach(fill => {
      fill.style.width = fill.style.getPropertyValue('--target') || '0%';
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const fill = entry.target;
          // Toma el valor de la variable CSS --target (ej. "80%")
          const target = fill.style.getPropertyValue('--target') || '0%';
          // Pequeño delay para que la animación sea perceptible
          requestAnimationFrame(() => {
            fill.style.width = target;
          });
          obs.unobserve(fill);
        }
      });
    },
    { threshold: 0.3 }
  );

  fills.forEach(fill => observer.observe(fill));
})();


/* ============================================================
   7. SCROLL SUAVE para enlaces ancla (fallback para Safari iOS)
   ============================================================ */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navH   = document.querySelector('.navbar')?.offsetHeight || 68;
      const top    = target.getBoundingClientRect().top + window.scrollY - navH - 16;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();


/* ============================================================
   8. EFECTO "SCROLLED" EN NAVBAR (añade sombra al bajar)
   ============================================================ */
(function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  const update = () => {
    if (window.scrollY > 20) {
      navbar.style.boxShadow = '0 2px 30px rgba(0,0,0,.14)';
    } else {
      navbar.style.boxShadow = '';
    }
  };

  window.addEventListener('scroll', update, { passive: true });
  update(); // Estado inicial
})();
