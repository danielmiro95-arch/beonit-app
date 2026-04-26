const modules = [
  {
    title: "Como realizar el registro en el entorno REPSOL",
    tag: "Fundamentos",
    duration: "4 min",
    progress: 100,
    pattern: "",
    description: "Asegura un registro efectivo antes de ingresar en el entorno Sprinklr.",
  },
  {
    title: "El impacto de Sprinklr como plataforma unificada",
    tag: "Fundamentos",
    duration: "3 min",
    progress: 100,
    pattern: "pattern-2",
    description: "Proyecta una voz unica y coherente de la marca en todos los canales.",
  },
  {
    title: "Que canales hay dentro de Sprinklr",
    tag: "Fundamentos",
    duration: "4 min",
    progress: 75,
    pattern: "pattern-3",
    description: "Identifica que canales componen tu negocio y como se gestionan.",
  },
];

const projects = [
  ["Rol Publish Agent", "Certificacion", "27 Think Pills", "4 semanas"],
  ["Sprinklr Fundamentals", "Ruta base", "11 Think Pills", "2 semanas"],
  ["Rol Care Agent", "Certificacion", "25 Think Pills", "3 semanas"],
];

const catalogModules = [
  ...modules,
  {
    title: "Como es el funcionamiento de los roles y permisos",
    tag: "Gobernanza",
    duration: "3 min",
    progress: 0,
    pattern: "",
    description: "Identifica el rol que te corresponde y los permisos asociados.",
  },
  {
    title: "Que es el calendario editorial dentro de Social Publish",
    tag: "Social Publish",
    duration: "3 min",
    progress: 0,
    pattern: "pattern-2",
    description: "Visualiza de manera personalizada el contenido para redes sociales.",
  },
  {
    title: "Cuando y como transferir conversaciones a Salesforce",
    tag: "Integraciones",
    duration: "5 min",
    progress: 0,
    pattern: "pattern-3",
    description: "Escala casos cuando necesitan gestion de back office.",
  },
];

const routes = {
  home: renderHome,
  learning: renderLearning,
  projects: renderProjects,
  analytics: renderAnalytics,
  agent: renderAgent,
  profile: renderProfile,
  settings: renderSettings,
  admin: renderAdmin,
};

const app = document.querySelector("#app");
const sidebar = document.querySelector(".sidebar");
let toastTimer;

function moduleCard(module) {
  return `
    <article class="content-card">
      <div class="thumb ${module.pattern}">
        <span class="badge">${module.tag}</span>
        <span class="duration">${module.duration}</span>
      </div>
      <div class="card-body">
        <h3>${module.title}</h3>
        <p>${module.description}</p>
        <div class="card-actions">
          <div class="progress-track" aria-label="Progreso ${module.progress}%" style="width: 48%"><span style="width: ${module.progress}%"></span></div>
          <span class="badge orange">${module.progress}%</span>
        </div>
      </div>
    </article>
  `;
}

function renderHome() {
  app.innerHTML = `
    <section class="page">
      <div class="hero-panel">
        <div class="hero-main">
          <span class="eyebrow">SOLID · Repsol x BeonIt</span>
          <h1>Domina Sprinklr como Publish Agent</h1>
          <p>Formacion tipo streaming con 41 Think Pills, rutas de certificacion y MENTOR-IA contextualizado para los flujos reales de Repsol.</p>
          <div class="hero-actions">
            <a class="button primary" href="#agent" data-route="agent">Abrir MENTOR-IA</a>
            <a class="button secondary" href="#learning" data-route="learning">Continuar formacion</a>
            <a class="button ghost" href="#projects" data-route="projects">Ver mi ruta</a>
          </div>
        </div>
        <div class="hero-side">
          <article class="metric-card">
            <span class="label">Progreso de Amaia</span>
            <strong>15%</strong>
            <div class="progress-track"><span style="width:15%"></span></div>
            <p>Think Pill 4 de 27 en la ruta Rol Publish Agent · Certificacion Repsol.</p>
          </article>
          <article class="metric-card">
            <span class="label">Siguiente modulo</span>
            <strong>4 min</strong>
            <p>Que posibilidades operativas presentan los distintos canales.</p>
          </article>
        </div>
      </div>

      <section class="section">
        <div class="section-head">
          <h2>Continua donde lo dejaste</h2>
          <a href="#learning" data-route="learning">Ver biblioteca</a>
        </div>
        <div class="content-grid">${modules.map(moduleCard).join("")}</div>
      </section>

      <section class="section">
        <div class="section-head">
          <h2>Ruta certificada</h2>
          <a href="#projects" data-route="projects">Ver programa</a>
        </div>
        <div class="project-grid">
          <article class="project-card">
            <span class="badge purple">4 semanas</span>
            <h3>Rol Publish Agent · Certificacion Repsol</h3>
            <p>27 Think Pills organizadas en bloques formativos, talleres experienciales y evaluacion final con certificacion Repsol x BeonIt.</p>
            <div class="timeline">
              <div class="timeline-item"><span class="timeline-dot"></span><div><strong>Bloque 1+2 · Sprinklr en Repsol</strong><small>Registro SSO, plataforma, canales y activos</small></div><span class="badge green">Done</span></div>
              <div class="timeline-item"><span class="timeline-dot"></span><div><strong>Estructura, roles y gobernanza</strong><small>Modulos, permisos y equipos</small></div><span class="badge orange">Now</span></div>
              <div class="timeline-item"><span class="timeline-dot"></span><div><strong>Social Publish y calendario</strong><small>Campanas, aprobaciones y planificacion</small></div><span class="badge">Next</span></div>
            </div>
          </article>
          <article class="metric-card">
            <span class="label">MENTOR-IA</span>
            <strong>BETA</strong>
            <p>Respuestas contextualizadas con base de conocimiento Sprinklr, rol del usuario y progreso de certificacion.</p>
            <a class="button dark" href="#agent" data-route="agent" style="margin-top:16px">Preguntar ahora</a>
          </article>
        </div>
      </section>
    </section>
  `;
}

function renderLearning() {
  app.innerHTML = `
    <section class="page">
      <div class="page-title">
        <h1>Catalogo Sprinklr</h1>
        <p>Biblioteca modular con 41 Think Pills, series por bloque y rutas de certificacion para Publish Agent y Care Agent.</p>
      </div>
      <div class="learning-layout">
        <div>
          <div class="section-head"><h2>Think Pills destacadas</h2><div class="chips"><button class="chip" data-filter="Fundamentos">Fundamentos</button><button class="chip" data-filter="Social Publish">Social Publish</button><button class="chip" data-filter="Care">Care</button></div></div>
          <div class="content-grid">${catalogModules.map(moduleCard).join("")}</div>
          <section class="section">
            <div class="section-head"><h2>Bloque actual · Estructura y gobernanza</h2><a href="#agent" data-route="agent">Preguntar a MENTOR-IA</a></div>
            <div class="module-list">
              ${["Cuales son los modulos y submodulos de Sprinklr", "Como impacta cada modulo en cada negocio", "Como es la comunicacion entre modulos", "Como funcionan roles y permisos"].map((item, index) => `
                <article class="module-row">
                  <span class="module-poster"></span>
                  <div><h3>${item}</h3><p>${12 + index * 6} min - ${index === 0 ? "Completado" : "Pendiente"}</p></div>
                  <button class="button ${index === 0 ? "ghost" : "primary"}" data-module-action="${item}">${index === 0 ? "Revisar" : "Iniciar"}</button>
                </article>
              `).join("")}
            </div>
          </section>
        </div>
        <aside class="side-panel">
          <article class="plain-card">
            <h3>Progreso de ruta</h3>
            <div class="stat-grid">
              <div class="stat"><span class="label">Completado</span><strong>15%</strong></div>
              <div class="stat"><span class="label">Think Pills</span><strong>41</strong></div>
              <div class="stat"><span class="label">Bloques</span><strong>8</strong></div>
            </div>
          </article>
          <article class="plain-card">
            <h3>Recomendacion MENTOR-IA</h3>
            <p style="color:var(--muted);line-height:1.5">Amaia, el siguiente modulo recomendado es calendario editorial. Encaja con tu avance actual y prepara el taller de Social Publish.</p>
          </article>
        </aside>
      </div>
    </section>
  `;
}

function renderProjects() {
  app.innerHTML = `
    <section class="page">
      <div class="page-title">
        <h1>Mi ruta</h1>
        <p>Plan de certificacion para dominar Sprinklr como Publish Agent: bloques formativos, talleres, MENTOR-IA y evaluacion final.</p>
      </div>
      <div class="project-grid">
        <article class="project-card">
          <span class="badge purple">Ruta certificada</span>
          <h3>Rol Publish Agent · Certificacion Repsol</h3>
          <p>41 Think Pills disponibles, 27 asignadas a la ruta principal, 3 talleres experienciales y certificado oficial al superar el 80%.</p>
          <div class="timeline">
            <div class="timeline-item"><span class="timeline-dot"></span><div><strong>Evaluacion de partida</strong><small>Conocimientos previos, perfil competencial y expectativas</small></div><span class="badge green">Done</span></div>
            <div class="timeline-item"><span class="timeline-dot"></span><div><strong>Sprinklr en Repsol</strong><small>Registro, canales, activos y plataforma unificada</small></div><span class="badge orange">Now</span></div>
            <div class="timeline-item"><span class="timeline-dot"></span><div><strong>Taller Fundamentals</strong><small>Sesion experiencial de 2 horas</small></div><span class="badge">Next</span></div>
            <div class="timeline-item"><span class="timeline-dot"></span><div><strong>Evaluacion final</strong><small>Necesitas 80% para obtener certificacion</small></div><span class="badge">Final</span></div>
          </div>
        </article>
        <article class="plain-card">
          <h3>Rutas disponibles</h3>
          <div class="module-list">
            ${projects.map(project => `
              <div class="setting-row">
                <div><strong>${project[0]}</strong><p style="margin:4px 0 0;color:var(--muted);font-size:13px">${project[2]} - ${project[3]}</p></div>
                <span class="badge">${project[1]}</span>
              </div>
            `).join("")}
          </div>
        </article>
      </div>
    </section>
  `;
}

function renderAgent() {
  app.innerHTML = `
    <section class="page chat-page">
      <div class="chat-surface">
        <header class="chat-header">
          <div class="row" style="gap:12px">
            <span class="brand-mark">AI</span>
            <div><h1>MENTOR-IA</h1><p>Asistente contextualizado para formacion Sprinklr Repsol</p></div>
          </div>
          <span class="badge green">Online</span>
        </header>
        <div class="messages" id="messages">
          <div class="message user"><div class="bubble">Que es una macro en Sprinklr y como se usa en Repsol?</div></div>
          <div class="message ai">
            <span class="avatar">AI</span>
            <div class="bubble">
              Una macro en Sprinklr es una respuesta o accion predefinida que puedes aplicar con un solo clic. En Repsol ayuda a acelerar la atencion sin perder consistencia:
              <div class="insight-grid">
                <div class="insight-card"><strong>1. Care</strong><span>Usa macros para acuse de recibo inicial y respuestas frecuentes.</span></div>
                <div class="insight-card"><strong>2. Escalado</strong><span>Cuando hay reclamacion formal, transfiere el caso a Salesforce.</span></div>
                <div class="insight-card"><strong>3. Consistencia</strong><span>Reduce errores y mantiene tono de marca entre agentes.</span></div>
                <div class="insight-card"><strong>4. Think Pill</strong><span>Revisa "Que es una macro" y "Uso de macros en Sprinklr Service".</span></div>
              </div>
            </div>
          </div>
          <div class="message ai" id="typing-message">
            <span class="avatar">AI</span>
            <div class="bubble"><span class="typing"><span></span><span></span><span></span></span></div>
          </div>
        </div>
        <form class="composer" id="chat-form">
          <div class="suggestions">
            <button class="chip" type="button" data-prompt="Explicame las macros">Explicame las macros</button>
            <button class="chip" type="button" data-prompt="Que SLA maneja Repsol en Care?">SLA en Care</button>
            <button class="chip" type="button" data-prompt="Cuando transfiero un caso a Salesforce?">Escalar a Salesforce</button>
          </div>
          <div class="message-tools">
            <input id="chat-input" placeholder="Escribe tu mensaje..." autocomplete="off" />
            <button class="button primary" type="submit">Enviar</button>
          </div>
        </form>
      </div>
      <aside class="side-panel">
        <article class="plain-card">
          <h3>Contexto activo</h3>
          <p style="color:var(--muted);line-height:1.5">Formacion Sprinklr - Repsol - Publish Agent</p>
          <div class="chips"><span class="badge">Sprinklr</span><span class="badge orange">Care</span><span class="badge purple">Repsol</span></div>
        </article>
        <article class="plain-card">
          <h3>Estados disenados</h3>
          <div class="setting-row"><strong>Cargando</strong><span class="badge orange">Visible</span></div>
          <div class="setting-row"><strong>Error</strong><span class="badge" style="color:var(--danger);background:#fdecec">Retry</span></div>
          <div class="setting-row"><strong>Respuesta</strong><span class="badge green">Ready</span></div>
        </article>
      </aside>
    </section>
  `;
  bindChat();
}

function renderProfile() {
  app.innerHTML = `
    <section class="page">
      <div class="profile-header">
        <span class="avatar">DM</span>
        <div><h1 style="margin:0">Amaia Ruiz</h1><p style="margin:5px 0 0;color:var(--muted)">Publish Agent - Repsol</p></div>
        <a class="button primary" href="#settings" data-route="settings">Editar perfil</a>
      </div>
      <section class="section stat-grid">
        <div class="stat"><span class="label">Progreso</span><strong>15%</strong></div>
        <div class="stat"><span class="label">Think Pills</span><strong>3/41</strong></div>
        <div class="stat"><span class="label">Ruta</span><strong>Publish</strong></div>
      </section>
      <section class="section">
        <div class="section-head"><h2>Actividad reciente</h2></div>
        <div class="module-list">
          <article class="module-row"><span class="module-poster"></span><div><h3>Completo registro en entorno REPSOL</h3><p>Hace 2 horas - Fundamentos</p></div><span class="badge green">Done</span></article>
          <article class="module-row"><span class="module-poster"></span><div><h3>Consulto a MENTOR-IA sobre macros</h3><p>Ayer - Care</p></div><span class="badge orange">Review</span></article>
        </div>
      </section>
    </section>
  `;
}

function renderSettings() {
  app.innerHTML = `
    <section class="page">
      <div class="page-title"><h1>Settings</h1><p>Preferencias de cuenta, seguridad, notificaciones y comportamiento de MENTOR-IA.</p></div>
      <div class="settings-grid">
        ${["Cuenta", "Notificaciones", "AI Agent", "Seguridad"].map((title, index) => `
          <article class="settings-card">
            <h3>${title}</h3>
            <div class="setting-row"><div><strong>${index === 2 ? "Memoria contextual Sprinklr" : "Preferencia activa"}</strong><p style="margin:4px 0 0;color:var(--muted);font-size:13px">Configuracion modular para formacion Repsol.</p></div><button class="toggle-button ${index === 1 ? "off" : ""}" type="button" data-toggle="${title}" aria-label="Activar o desactivar ${title}" aria-pressed="${index === 1 ? "false" : "true"}"></button></div>
            <div class="setting-row"><div><strong>Permisos del equipo</strong><p style="margin:4px 0 0;color:var(--muted);font-size:13px">Gestion centralizada por rol.</p></div><button class="button ghost" data-action="permissions">Gestionar</button></div>
          </article>
        `).join("")}
      </div>
    </section>
  `;
}

function renderAdmin() {
  app.innerHTML = `
    <section class="page">
      <div class="page-title"><h1>Admin</h1><p>Gestion de usuarios y creacion de Think Pills para el programa SOLID.</p></div>
      <div class="admin-grid">
        <article class="admin-card">
          <div class="admin-toolbar"><h3>Gestion de usuarios</h3><button class="button primary" data-action="invite">Invitar usuario</button></div>
          <table class="table">
            <thead><tr><th>Nombre</th><th>Rol</th><th>Equipo</th><th>Estado</th></tr></thead>
            <tbody>
              <tr><td>Amaia Ruiz</td><td>Publish Agent</td><td>People Intelligence</td><td><span class="badge green">Activo</span></td></tr>
              <tr><td>Carlos Vega</td><td>Instructor</td><td>Formacion</td><td><span class="badge green">Activo</span></td></tr>
              <tr><td>Equipo Care</td><td>Grupo</td><td>Atencion</td><td><span class="badge orange">Pendiente</span></td></tr>
            </tbody>
          </table>
        </article>

        <article class="admin-card">
          <div class="admin-toolbar"><h3>Crear Think Pill</h3><button class="button primary" data-action="create-pill">Crear pildora</button></div>
          <div class="pill-form">
            <label>Titulo<input value="Uso de macros en Sprinklr Service" readonly /></label>
            <label>Categoria<select><option>Care</option><option>Social Publish</option><option>Analytics</option></select></label>
            <label>Duracion<input value="4 min" readonly /></label>
            <label>Estado<select><option>Borrador</option><option>Publicado</option></select></label>
          </div>
          <div class="admin-row"><strong>MENTOR-IA habilitado</strong><button class="toggle-button" type="button" data-toggle="MENTOR-IA" aria-label="Activar o desactivar MENTOR-IA" aria-pressed="true"></button></div>
          <div class="admin-row"><strong>Recordatorio WhatsApp</strong><button class="toggle-button off" type="button" data-toggle="WhatsApp reminders" aria-label="Activar o desactivar WhatsApp reminders" aria-pressed="false"></button></div>
        </article>
      </div>
    </section>
  `;
}

function renderAnalytics() {
  app.innerHTML = `
    <section class="page analytics-page">
      <div class="page-title"><h1>Analytics Sprinklr</h1><p>Widgets operativos inspirados en Sprinklr: performance, care, contenidos, canales y seguimiento de Think Pills.</p></div>

      <div class="sprinklr-toolbar">
        <button class="active" data-filter="Performance">Performance</button>
        <button data-filter="Care">Care</button>
        <button data-filter="Listening">Listening</button>
        <button data-filter="Advocacy">Advocacy</button>
        <button data-filter="Contenido">Contenido</button>
      </div>

      <section class="sprinklr-kpis">
        <article><span>Engagement rate</span><strong>8,7%</strong><small>+1,2 vs periodo anterior</small></article>
        <article><span>Publicaciones</span><strong>342</strong><small>Orgánico + paid</small></article>
        <article><span>Casos Care</span><strong>1.248</strong><small>92% dentro de SLA</small></article>
        <article><span>Sentimiento positivo</span><strong>64%</strong><small>Listening social</small></article>
      </section>

      <section class="sprinklr-grid">
        <article class="sprinklr-widget wide">
          <div class="widget-head"><h3>Performance por canal</h3><span>Social Publish</span></div>
          <div class="channel-bars">
            ${[
              ["Instagram", 86, "#e43d8f"],
              ["LinkedIn", 64, "#0072be"],
              ["X", 48, "#111827"],
              ["Facebook", 72, "#3b67d8"],
              ["TikTok", 39, "#8a3992"],
            ].map(([label, value, color]) => `<div><span>${label}</span><i><b style="width:${value}%;background:${color}"></b></i><strong>${value}%</strong></div>`).join("")}
          </div>
        </article>

        <article class="sprinklr-widget">
          <div class="widget-head"><h3>Care SLA</h3><span>Casos</span></div>
          <div class="donut-widget"><div class="donut"></div><strong>92%</strong><span>Dentro de SLA</span></div>
        </article>

        <article class="sprinklr-widget">
          <div class="widget-head"><h3>Sentimiento</h3><span>Listening</span></div>
          <div class="sentiment-list">
            <div><span class="dot green"></span>Positivo <strong>64%</strong></div>
            <div><span class="dot orange"></span>Neutral <strong>27%</strong></div>
            <div><span class="dot red"></span>Negativo <strong>9%</strong></div>
          </div>
        </article>

        <article class="sprinklr-widget wide">
          <div class="widget-head"><h3>Calendario editorial</h3><span>Publicaciones planificadas</span></div>
          <div class="calendar-strip">
            ${Array.from({ length: 28 }, (_, index) => `<i class="${index % 7 === 0 ? "hot" : ""}" style="height:${35 + (index % 6) * 9}%"></i>`).join("")}
          </div>
        </article>

        <article class="sprinklr-widget">
          <div class="widget-head"><h3>Top territorios</h3><span>Etiquetas</span></div>
          <div class="tag-cloud"><span>Marca empleadora</span><span>Seguridad</span><span>Diversidad</span><span>Innovacion</span><span>Cliente</span></div>
        </article>

        <article class="sprinklr-widget">
          <div class="widget-head"><h3>Think Pills</h3><span>Formacion</span></div>
          <div class="mini-metrics"><strong>89,65%</strong><span>Completadas sobre entregadas</span><div class="progress-track"><span style="width:89%"></span></div></div>
        </article>
      </section>
    </section>
  `;
}

function bindChat() {
  const form = document.querySelector("#chat-form");
  const input = document.querySelector("#chat-input");
  const messages = document.querySelector("#messages");
  const typing = document.querySelector("#typing-message");

  document.querySelectorAll("[data-prompt]").forEach(button => {
    button.addEventListener("click", () => {
      input.value = button.dataset.prompt;
      input.focus();
    });
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    const value = input.value.trim();
    if (!value) return;
    typing.insertAdjacentHTML("beforebegin", `<div class="message user"><div class="bubble">${escapeHtml(value)}</div></div>`);
    input.value = "";
    messages.scrollTop = messages.scrollHeight;
    setTimeout(() => {
      typing.insertAdjacentHTML("beforebegin", `
        <div class="message ai">
          <span class="avatar">AI</span>
          <div class="bubble">${mentorReply(value)}</div>
        </div>
      `);
      messages.scrollTop = messages.scrollHeight;
    }, 650);
  });
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  })[char]);
}

function mentorReply(value) {
  const question = value.toLowerCase();
  if (question.includes("macro")) {
    return "Las macros son respuestas o acciones predefinidas. En Repsol Care se usan para acelerar acuses de recibo, aplicar clasificaciones y mantener consistencia. Te recomiendo revisar las Think Pills 41 y 42.";
  }
  if (question.includes("sla")) {
    return "Los SLA sirven para priorizar conversaciones segun riesgo de incumplimiento. En los paneles de Care debes revisar el indicador de SLA y atender primero los casos que se acercan al limite.";
  }
  if (question.includes("salesforce")) {
    return "Transfiere a Salesforce cuando hay reclamacion formal o gestion de back office. Flujo: abrir caso en Care, elegir transferencia, seleccionar tipo de caso y confirmar datos.";
  }
  if (question.includes("calendario")) {
    return "El calendario editorial en Social Publish permite visualizar contenidos planificados por canal, campana, territorio y equipo. Es clave para coordinar aprobaciones y publicaciones multicanal.";
  }
  return "En el contexto de Sprinklr para Repsol, esto se relaciona con tu ruta de certificacion. Te recomendaria revisar el bloque actual y convertir la duda en una accion concreta para tu flujo de trabajo.";
}

function setRoute(routeName) {
  const route = routes[routeName] ? routeName : "home";
  routes[route]();
  bindPageActions();
  document.querySelectorAll("[data-route]").forEach(link => {
    link.classList.toggle("active", link.dataset.route === route);
  });
  sidebar.classList.remove("open");
  app.focus({ preventScroll: true });
}

document.addEventListener("click", event => {
  const routeLink = event.target.closest("[data-route]");
  if (routeLink) {
    event.preventDefault();
    const route = routeLink.dataset.route;
    history.pushState(null, "", `#${route}`);
    setRoute(route);
    return;
  }

  if (event.target.closest("[data-mobile-menu]")) {
    sidebar.classList.toggle("open");
    return;
  }

  const actionButton = event.target.closest("[data-action]");
  if (actionButton) {
    runAction(actionButton.dataset.action);
    return;
  }

  if (sidebar.classList.contains("open") && !event.target.closest(".sidebar")) {
    sidebar.classList.remove("open");
  }
});

window.addEventListener("popstate", () => setRoute(location.hash.replace("#", "") || "home"));

document.querySelector("[data-search-form]").addEventListener("submit", event => {
  event.preventDefault();
  const input = document.querySelector("[data-search-input]");
  const query = input.value.trim();
  if (!query) {
    showToast("Escribe algo para buscar en Think Pills, rutas o MENTOR-IA.");
    return;
  }
  const lowerQuery = query.toLowerCase();
  if (lowerQuery.includes("analytics") || lowerQuery.includes("sprinklr") || lowerQuery.includes("widget")) {
    goToRoute("analytics");
  } else if (lowerQuery.includes("mentor") || lowerQuery.includes("agent") || lowerQuery.includes("ai")) {
    goToRoute("agent");
  } else if (lowerQuery.includes("ruta") || lowerQuery.includes("certificacion") || lowerQuery.includes("proyecto") || lowerQuery.includes("project")) {
    goToRoute("projects");
  } else {
    goToRoute("learning");
  }
  showToast(`Busqueda aplicada: ${query}`);
});

function bindPageActions() {
  document.querySelectorAll("[data-filter]").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-filter]").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      showToast(`Filtro aplicado: ${button.dataset.filter}`);
    });
  });

  document.querySelectorAll("[data-module-action]").forEach(button => {
    button.addEventListener("click", () => {
      const moduleName = button.dataset.moduleAction;
      showToast(`${button.textContent.trim()} modulo: ${moduleName}`);
    });
  });

  document.querySelectorAll("[data-toggle]").forEach(button => {
    button.addEventListener("click", () => {
      button.classList.toggle("off");
      const state = button.classList.contains("off") ? "desactivado" : "activado";
      button.setAttribute("aria-pressed", button.classList.contains("off") ? "false" : "true");
      showToast(`${button.dataset.toggle} ${state}`);
    });
  });
}

function runAction(action) {
  const messages = {
    notifications: "Tienes 3 novedades: una Think Pill asignada, una duda respondida por MENTOR-IA y un taller proximo.",
    permissions: "Panel de permisos preparado para roles Repsol: Publish Agent, Care Agent, Manager e Instructor.",
    invite: "Flujo de invitacion preparado. En la app real enviaria acceso SSO al equipo Repsol.",
    "create-pill": "Borrador de Think Pill creado. En la app real abriria el editor de contenido.",
  };
  showToast(messages[action] || "Accion ejecutada.");
}

function goToRoute(route) {
  history.pushState(null, "", `#${route}`);
  setRoute(route);
}

function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2600);
}

setRoute(location.hash.replace("#", "") || "home");
