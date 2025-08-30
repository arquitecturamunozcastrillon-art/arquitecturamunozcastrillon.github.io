const servicios = [
  { title: "Diseño Arquitectónico y Urbanístico", desc: "Vivienda, comercio, oficinas, hoteles, centros educativos, deportivos y culturales." },
  { title: "Planeación y Proyectos", desc: "POT, PBOT, EOT, Planes de Desarrollo, Asesoría a entes públicos." },
  { title: "Construcción de Obras Civiles", desc: "Más de 2 millones de m² construidos en todo tipo de tipologías." },
  { title: "Planes Parciales", desc: "Experiencia comprobada en Medellín, Bogotá y zonas estratégicas del país." },
  { title: "Medio Ambiente y Sostenibilidad", desc: "Gestión ambiental, energías alternativas, tratamiento de aguas, diseño sostenible." },
  { title: "Servicios Públicos Domiciliarios", desc: "Diseño y optimización de sistemas de agua, alcantarillado, energía solar y pozos sépticos." }
];

const proyectos = [
  { name: "Torre Hamburg", location: "Medellín", type: "Residencial", slug: "torre-hamburg" },
  { name: "Astorga UAU7", location: "Medellín", type: "Residencial y Comercial", slug: "astorga" },
  { name: "Belvedere", location: "Bello", type: "Residencial", slug: "belvedere" },
  { name: "Parque Empresarial Comfamiliar", location: "Apartadó", type: "Mixto", slug: "comfamiliar" },
  { name: "Edificio Giramar", location: "Necoclí", type: "Mixto", slug: "giramar" },
  { name: "Hotel Bienestar", location: "Medellín", type: "Hotel", slug: "bienestar" },
  { name: "Casa Alexandra", location: "Medellín", type: "Campestre", slug: "alexandra" },
  { name: "La Puerta de Toledo", location: "Medellín", type: "Comercial", slug: "toledo" },
  { name: "Manhattan Campestre", location: "Bello", type: "Residencial", slug: "manhattan" },
  { name: "Dakota 4", location: "Medellín", type: "Campestre", slug: "dakota" }
];

// Cargar servicios
const servicesContainer = document.getElementById('services-container');
servicios.forEach(s => {
  servicesContainer.innerHTML += `
    <div class="service-item">
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
    </div>
  `;
});

// Cargar proyectos
const projectsContainer = document.getElementById('projects-container');
proyectos.forEach(p => {
  projectsContainer.innerHTML += `
    <a href="project-page.html?name=${p.slug}" class="project-card">
      <img src="proyectos/${p.slug}/main.jpg" alt="${p.name}">
      <div class="project-info">
        <h3>${p.name}</h3>
        <p>${p.location} · ${p.type}</p>
      </div>
    </a>
  `;
});

// Menú móvil
const menuToggle = document.getElementById('menu-toggle');
const nav = document.querySelector('.nav');
menuToggle.addEventListener('click', () => {
  nav.classList.toggle('active');
});

// Ocultar header al scrollear
window.addEventListener('scroll', function() {
  const header = document.querySelector('.header');
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});