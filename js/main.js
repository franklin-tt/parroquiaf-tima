// Pantalla de bienvenida
const splash = document.getElementById('splash');
const hideSplash = () => splash && splash.classList.add('is-hidden');
window.addEventListener('load', () => setTimeout(hideSplash, 350));
setTimeout(hideSplash, 1400);

// Animaciones bidireccionales al subir y bajar con respaldo seguro
const revealEls = document.querySelectorAll('.reveal');
const sideEls = document.querySelectorAll('.side-card');

function updateVisibility() {
  const vh = window.innerHeight || 800;
  const allAnim = [...revealEls, ...sideEls];
  allAnim.forEach((el) => {
    const rect = el.getBoundingClientRect();
    const visible = rect.top < vh * 0.92 && rect.bottom > vh * 0.05;
    if (visible) {
      el.classList.add('is-visible');
      el.classList.add('in-view');
    } else {
      el.classList.remove('in-view');
      if (rect.top >= vh * 0.92) {
        el.classList.remove('is-visible');
      }
    }
  });
}

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          entry.target.classList.add('in-view');
        } else {
          entry.target.classList.remove('in-view');
          if (entry.boundingClientRect.top > 0) {
            entry.target.classList.remove('is-visible');
          }
        }
      });
    },
    { threshold: 0.08 }
  );
  [...revealEls, ...sideEls].forEach((el) => observer.observe(el));
}

window.addEventListener('scroll', updateVisibility, { passive: true });
window.addEventListener('resize', updateVisibility, { passive: true });
updateVisibility();

// Carruseles de fotos
document.querySelectorAll('.story-slider').forEach((slider) => {
  const track = slider.querySelector('.story-track');
  const slides = [...slider.querySelectorAll('.story-slide')];
  const prevBtn = slider.querySelector('.story-arrow.prev');
  const nextBtn = slider.querySelector('.story-arrow.next');
  const dotsWrap = slider.querySelector('.story-dots');
  if (!track || slides.length === 0) return;

  let index = 0;
  const dots = slides.map((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'story-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Ir a imagen ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsWrap?.appendChild(dot);
    return dot;
  });

  function goTo(i) {
    index = (i + slides.length) % slides.length;
    track.style.transform = `translate3d(-${index * 100}%, 0, 0)`;
    dots.forEach((d, idx) => d.classList.toggle('active', idx === index));
  }

  prevBtn?.addEventListener('click', () => goTo(index - 1));
  nextBtn?.addEventListener('click', () => goTo(index + 1));

  const autoplayMs = Number(slider.dataset.autoplay || 0);
  if (autoplayMs > 0 && slides.length > 1) {
    setInterval(() => goTo(index + 1), autoplayMs);
  }
});

// Rosario interactivo
const rosaryBtn = document.getElementById('rosaryBtn');
const rosaryQuote = document.getElementById('rosaryQuote');
const quotes = [
  '“Virgen del Rosario de Fátima, ruega por nosotros y por la paz.”',
  '“Al final, mi Inmaculado Corazón triunfará.”',
  '“María, Madre de la Iglesia, acompaña a nuestras familias en Sabanita.”',
  '“Señor, haznos instrumentos de paz, unidad y servicio.”'
];
let quoteIdx = 0;
rosaryBtn?.addEventListener('click', () => {
  quoteIdx = (quoteIdx + 1) % quotes.length;
  if (rosaryQuote) rosaryQuote.textContent = quotes[quoteIdx];
});

// Filtros de horarios
const chips = document.querySelectorAll('.chip[data-filter]');
const scheduleItems = document.querySelectorAll('#scheduleList .schedule-item');
chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    chips.forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    const filter = chip.dataset.filter;
    scheduleItems.forEach((item) => {
      const type = item.dataset.type;
      const show = filter === 'todos' || type === filter;
      item.classList.toggle('hidden', !show);
    });
    updateVisibility();
  });
});

// Modal informativo + WhatsApp pre-redactado
const modalBackdrop = document.getElementById('modalBackdrop');
const modalTitle = document.getElementById('modalTitle');
const modalText = document.getElementById('modalText');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalWaBtn = document.getElementById('modalWaBtn');

const WA_PHONE = '584145076339';
const DEFAULT_WA_MSG =
  'Hola, paz y bien. Escribo de la Parroquia Ntra. Sra. del Rosario de Fátima (Sabanita, Yaritagua) para solicitar información.';

function buildWaUrl(customText) {
  return `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(customText || DEFAULT_WA_MSG)}`;
}

const modalData = {
  bautismo: {
    title: 'Bautizos · Requisitos informativos',
    waText: 'Hola, quisiera consultar fechas, requisitos y aranceles para Bautizo en la Parroquia Ntra. Sra. del Rosario de Fátima (Sabanita).',
    html: `
      <p>Para programar y coordinar el sacramento del bautismo, ten a la mano:</p>
      <ul>
        <li>Copia de la partida de nacimiento.</li>
        <li>Copia de la cédula de los padrinos.</li>
        <li>Una vela blanca.</li>
        <li>Un pañuelo blanco.</li>
      </ul>
      <p>Para fechas y aranceles, comunícate por WhatsApp o acércate al despacho de lunes a sábado (4:00 pm – 5:30 pm).</p>
    `
  },
  exequias: {
    title: 'Exequias (Rito Funeral) · Datos solicitados',
    waText: 'Hola, necesito coordinar un rito funeral (exequias) con la Parroquia Ntra. Sra. del Rosario de Fátima (Sabanita).',
    html: `
      <p>Para preparar el registro y coordinación del rito funeral, se solicitan los siguientes datos:</p>
      <ol>
        <li>Nombre y apellido del difunto.</li>
        <li>Edad.</li>
        <li>Nombre de los padres.</li>
        <li>Número de hijos.</li>
        <li>Fecha de nacimiento.</li>
        <li>Fecha de muerte.</li>
        <li>Causa de muerte.</li>
        <li>Fecha del entierro.</li>
        <li>Lugar del entierro.</li>
        <li>Sacramentos recibidos.</li>
      </ol>
    `
  },
  documentos: {
    title: 'Matrimonio y Documentos parroquiales',
    waText: 'Hola, quisiera información sobre Matrimonio o constancias/documentos parroquiales en Sabanita.',
    html: `
      <p><strong>Matrimonio:</strong> La preparación, requisitos y fechas se coordinan directamente con la parroquia o por WhatsApp.</p>
      <p><strong>Documentos disponibles para consulta:</strong></p>
      <ul>
        <li>Fe de Bautismo</li>
        <li>Documento de Confirmación</li>
        <li>Documento de Matrimonio</li>
      </ul>
      <p>Los detalles de gestión y aranceles se tratan directamente por WhatsApp o en el despacho.</p>
    `
  },
  despacho: {
    title: 'Despacho Parroquial y Confesiones',
    waText: 'Hola, quisiera confirmar atención en el despacho parroquial o confesiones en Sabanita.',
    html: `
      <p><strong>Despacho Parroquial:</strong> Lunes a sábado, de 4:00 pm a 5:30 pm.</p>
      <p><strong>Confesiones:</strong> Lunes a sábado, de 4:30 pm a 5:30 pm.</p>
      <p><strong>Misa diaria:</strong> Lunes a sábado a las 5:00 pm (con rezo del Santo Rosario a las 4:30 pm).</p>
    `
  },
  historia: {
    title: 'Nuestra Señora del Rosario de Fátima',
    waText: 'Hola, quisiera consultar información sobre la Parroquia Ntra. Sra. del Rosario de Fátima en Sabanita.',
    html: `
      <p>En 1917, en Cova da Iria, Fátima (Portugal), la Santísima Virgen se apareció a los tres pastorcitos Lucía, Francisco y Jacinta con un llamado cercano y profundo a la oración diaria del Santo Rosario, la conversión del corazón y la paz entre los pueblos.</p>
      <p>Su mensaje sigue siendo un refugio de esperanza para las familias que confían en su intercesión materna, recordándonos la importancia de la oración en el hogar, el perdón y la cercanía con Dios.</p>
      <p>En Sabanita, Yaritagua, nuestra comunidad parroquial honra su patronazgo cada <strong>13 de mayo</strong>, pidiendo por cada familia, por los enfermos y por la paz de nuestra tierra.</p>
    `
  }
};

function openModal(key) {
  const item = modalData[key];
  if (!item || !modalBackdrop || !modalTitle || !modalText) return;
  modalTitle.textContent = item.title;
  modalText.innerHTML = item.html;
  if (modalWaBtn) modalWaBtn.href = buildWaUrl(item.waText);
  modalBackdrop.classList.add('open');
}

function closeModal() {
  modalBackdrop?.classList.remove('open');
}

document.querySelectorAll('[data-modal]').forEach((btn) => {
  btn.addEventListener('click', () => openModal(btn.dataset.modal));
});

document.querySelectorAll('[data-wa-tramite]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const tramite = btn.dataset.waTramite || 'un trámite parroquial';
    const msg = `Hola, paz y bien. Escribo a la Parroquia Ntra. Sra. del Rosario de Fátima (Sabanita, Yaritagua) para consultar sobre: ${tramite}.`;
    window.open(buildWaUrl(msg), '_blank', 'noopener,noreferrer');
  });
});

document.getElementById('openHistoriaBtn')?.addEventListener('click', () => openModal('historia'));
closeModalBtn?.addEventListener('click', closeModal);
modalBackdrop?.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});
