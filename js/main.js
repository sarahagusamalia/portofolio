// =====================================================================
//  LOGIKA HALAMAN — membaca data dari data.js lalu menampilkannya.
// =====================================================================

const $ = (sel) => document.querySelector(sel)
const $$ = (sel) => document.querySelectorAll(sel)

// Gaya sampul tiap kategori karya
const CATEGORY_STYLE = {
  Tulisan: { bg: 'bg-sand', text: 'text-ink', icon: '✍️' },
  'Media Sosial': { bg: 'bg-clay-light', text: 'text-clay-dark', icon: '📱' },
  Video: { bg: 'bg-ink', text: 'text-cream', icon: '🎬' },
  Kampanye: { bg: 'bg-sage-light', text: 'text-sage', icon: '📣' },
}

/* ---------- 1. Isi data profil ---------- */
function fillProfile() {
  $$('[data-name]').forEach((el) => (el.textContent = PROFILE.name))
  $$('[data-short-name]').forEach((el) => (el.textContent = PROFILE.shortName))
  $$('[data-intro]').forEach((el) => (el.textContent = PROFILE.intro))
  $$('[data-location]').forEach((el) => (el.textContent = PROFILE.location))
  $$('[data-email]').forEach((el) => (el.textContent = PROFILE.email))
  $('#emailLink').href = `mailto:${PROFILE.email}`
  $('#waLink').href = `https://wa.me/${PROFILE.whatsapp}`
  $('#year').textContent = new Date().getFullYear()
  document.title = `${PROFILE.name} — Portfolio Ilmu Komunikasi`

  if (PROFILE.cv) {
    $('#cvBtn').href = PROFILE.cv
    $('#cvBtn').classList.remove('hidden')
  }

  // Foto: jika gagal dimuat, tampilkan inisial
  const initials = PROFILE.name.split(' ').map((w) => w[0]).slice(0, 2).join('')
  $('#photoFallback').textContent = initials
  if (PROFILE.photo) {
    const img = new Image()
    img.alt = PROFILE.name
    img.className = 'absolute inset-0 h-full w-full object-cover'
    img.onload = () => $('#photoBox').appendChild(img)
    img.src = PROFILE.photo
  }

  $('#aboutText').innerHTML = PROFILE.about.map((p) => `<p class="reveal">${p}</p>`).join('')

  $('#stats').innerHTML = PROFILE.stats
    .map(
      (s) => `
      <div class="rounded-2xl bg-cream p-5 text-center">
        <div class="font-serif text-4xl font-semibold text-clay sm:text-5xl">
          <span class="counter" data-target="${s.value}">0</span>${s.suffix}
        </div>
        <div class="mt-2 text-xs text-ink/60 sm:text-sm">${s.label}</div>
      </div>`
    )
    .join('')

  $('#socials').innerHTML = PROFILE.socials
    .map(
      (s) =>
        `<a href="${s.url}" target="_blank" rel="noreferrer" class="rounded-full border border-white/40 px-4 py-2 text-sm font-semibold transition hover:bg-white hover:text-clay">${s.label}</a>`
    )
    .join('')
}

/* ---------- 2. Efek mengetik ---------- */
function typewriter() {
  const el = $('#typed')
  let roleIndex = 0
  let charIndex = 0
  let deleting = false

  function tick() {
    const word = PROFILE.roles[roleIndex]
    charIndex += deleting ? -1 : 1
    el.textContent = word.slice(0, charIndex)

    let delay = deleting ? 45 : 95
    if (!deleting && charIndex === word.length) {
      deleting = true
      delay = 1800
    } else if (deleting && charIndex === 0) {
      deleting = false
      roleIndex = (roleIndex + 1) % PROFILE.roles.length
      delay = 400
    }
    setTimeout(tick, delay)
  }
  tick()
}

/* ---------- 3. Keahlian ---------- */
function renderSkills() {
  $('#skillsGrid').innerHTML = SKILLS.map(
    (s) => `
    <div class="reveal group rounded-3xl border border-ink/10 bg-paper p-7 transition duration-300 hover:-translate-y-1 hover:border-clay hover:shadow-xl hover:shadow-clay/10">
      <div class="mb-5 flex items-center justify-between">
        <span class="flex h-14 w-14 items-center justify-center rounded-2xl bg-cream text-2xl transition group-hover:bg-clay-light">${s.icon}</span>
        <span class="flex gap-1" title="Level ${s.level} dari 5">
          ${[1, 2, 3, 4, 5]
            .map((i) => `<span class="h-2 w-2 rounded-full ${i <= s.level ? 'bg-clay' : 'bg-sand'}"></span>`)
            .join('')}
        </span>
      </div>
      <h3 class="font-serif text-2xl font-semibold">${s.name}</h3>
      <p class="mt-2 text-ink/65">${s.desc}</p>
    </div>`
  ).join('')

  $('#toolsList').innerHTML = TOOLS.map(
    (t) => `<span class="rounded-full border border-cream/20 px-4 py-2 text-sm transition hover:border-clay hover:bg-clay">${t}</span>`
  ).join('')
}

/* ---------- 4. Karya + filter + modal ---------- */
function workCover(w, tall = false) {
  const st = CATEGORY_STYLE[w.category] || CATEGORY_STYLE.Tulisan
  const h = tall ? 'h-56' : 'h-48'
  if (w.image) {
    return `<div class="${h} overflow-hidden"><img src="${w.image}" alt="${w.title}" class="h-full w-full object-cover transition duration-500 group-hover:scale-105" /></div>`
  }
  return `
    <div class="${h} ${st.bg} ${st.text} relative flex items-end overflow-hidden p-6">
      <span class="absolute -right-4 -top-6 text-[7rem] opacity-20 transition duration-500 group-hover:rotate-12 group-hover:scale-110">${st.icon}</span>
      <span class="font-serif text-lg italic opacity-80">${w.category}</span>
    </div>`
}

function renderFilters() {
  const cats = ['Semua', ...new Set(WORKS.map((w) => w.category))]
  $('#filters').innerHTML = cats
    .map(
      (c, i) =>
        `<button data-filter="${c}" class="filter-btn rounded-full px-4 py-2 text-sm font-semibold transition ${
          i === 0 ? 'bg-ink text-cream' : 'bg-cream text-ink hover:bg-sand'
        }">${c}</button>`
    )
    .join('')

  $$('.filter-btn').forEach((btn) =>
    btn.addEventListener('click', () => {
      $$('.filter-btn').forEach((b) => {
        b.classList.remove('bg-ink', 'text-cream')
        b.classList.add('bg-cream', 'text-ink')
      })
      btn.classList.add('bg-ink', 'text-cream')
      btn.classList.remove('bg-cream', 'text-ink')
      renderWorks(btn.dataset.filter)
    })
  )
}

function renderWorks(filter = 'Semua') {
  const list = WORKS.map((w, i) => ({ ...w, i })).filter((w) => filter === 'Semua' || w.category === filter)
  $('#worksGrid').innerHTML = list
    .map(
      (w) => `
      <button data-work="${w.i}" class="work-card group overflow-hidden rounded-3xl border border-ink/10 bg-cream text-left transition duration-300 hover:-translate-y-1 hover:shadow-xl">
        ${workCover(w)}
        <div class="p-6">
          <div class="mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-ink/50">
            <span>${w.category}</span><span>${w.year}</span>
          </div>
          <h3 class="font-serif text-xl font-semibold leading-snug transition group-hover:text-clay">${w.title}</h3>
          <p class="mt-2 line-clamp-2 text-sm text-ink/65">${w.summary}</p>
          <span class="mt-4 inline-block text-sm font-semibold text-clay">Lihat detail →</span>
        </div>
      </button>`
    )
    .join('')

  $$('.work-card').forEach((card) => card.addEventListener('click', () => openModal(WORKS[card.dataset.work])))
}

function openModal(w) {
  $('#modalBody').innerHTML = `
    ${workCover(w, true)}
    <div class="p-7 sm:p-8">
      <p class="text-xs font-semibold uppercase tracking-wider text-clay">${w.category} · ${w.year}</p>
      <h3 class="mt-2 font-serif text-3xl font-semibold leading-tight">${w.title}</h3>
      <p class="mt-4 text-ink/75">${w.summary}</p>
      <p class="mt-3 text-ink/75">${w.detail}</p>
      <div class="mt-6 rounded-2xl bg-cream p-4">
        <p class="text-xs text-ink/50">Peran saya</p>
        <p class="font-semibold">${w.role}</p>
      </div>
      ${
        w.link && w.link !== '#'
          ? `<a href="${w.link}" target="_blank" rel="noreferrer" class="mt-6 inline-flex rounded-full bg-clay px-6 py-3 font-semibold text-white transition hover:bg-clay-dark">Lihat karya ↗</a>`
          : ''
      }
    </div>`
  $('#modal').classList.replace('hidden', 'flex')
  document.body.classList.add('modal-open')
}

function closeModal() {
  $('#modal').classList.replace('flex', 'hidden')
  document.body.classList.remove('modal-open')
}

/* ---------- 5. Perjalanan (tab) ---------- */
function renderJourney(active = 'Semua') {
  const types = ['Semua', ...new Set(JOURNEY.map((j) => j.type))]
  $('#journeyTabs').innerHTML = types
    .map(
      (t) =>
        `<button data-tab="${t}" class="journey-tab rounded-full px-4 py-2 text-sm font-semibold transition ${
          t === active ? 'bg-clay text-white' : 'bg-paper hover:bg-sand'
        }">${t}</button>`
    )
    .join('')
  $$('.journey-tab').forEach((b) => b.addEventListener('click', () => renderJourney(b.dataset.tab)))

  const items = JOURNEY.filter((j) => active === 'Semua' || j.type === active)
  $('#journeyList').innerHTML = items
    .map(
      (j) => `
      <li class="relative mb-10 last:mb-0">
        <span class="absolute -left-[41px] top-1 h-4 w-4 rounded-full border-4 border-cream bg-clay"></span>
        <p class="text-sm font-semibold text-clay">${j.period}</p>
        <h3 class="mt-1 font-serif text-2xl font-semibold">${j.title}</h3>
        <p class="text-sm font-medium text-ink/60">${j.place} · <span class="text-sage">${j.type}</span></p>
        <p class="mt-2 text-ink/70">${j.desc}</p>
      </li>`
    )
    .join('')
}

/* ---------- 6. Sertifikat ---------- */
function renderCertificates() {
  $('#certList').innerHTML = CERTIFICATES.map((c, i) => {
    const tag = c.link ? 'a' : 'div'
    const attrs = c.link ? `href="${c.link}" target="_blank" rel="noreferrer"` : ''
    return `
      <${tag} ${attrs} class="reveal group grid grid-cols-[auto_1fr_auto] items-center gap-5 py-6 transition hover:bg-paper/60 sm:px-4">
        <span class="font-serif text-3xl italic text-clay/50">${String(i + 1).padStart(2, '0')}</span>
        <div>
          <h3 class="font-serif text-xl font-semibold transition group-hover:text-clay">${c.title}</h3>
          <p class="text-sm text-ink/60">${c.issuer} · ${c.date}</p>
        </div>
        ${c.link ? '<span class="text-xl transition group-hover:translate-x-1 group-hover:text-clay">↗</span>' : '<span></span>'}
      </${tag}>`
  }).join('')
}

/* ---------- 7. Form kontak ---------- */
function setupForm() {
  let via = 'wa'
  $$('#contactForm [data-via]').forEach((b) => b.addEventListener('click', () => (via = b.dataset.via)))

  $('#contactForm').addEventListener('submit', (e) => {
    e.preventDefault()
    const name = $('#fName').value.trim()
    const topic = $('#fTopic').value
    const msg = $('#fMsg').value.trim()
    const text = `Halo ${PROFILE.shortName}, saya ${name}.\nKeperluan: ${topic}\n\n${msg}`

    if (via === 'wa') {
      window.open(`https://wa.me/${PROFILE.whatsapp}?text=${encodeURIComponent(text)}`, '_blank')
    } else {
      window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(topic + ' — ' + name)}&body=${encodeURIComponent(text)}`
    }
  })
}

/* ---------- 8. Animasi & navigasi ---------- */
function animateCounter(el) {
  const target = +el.dataset.target
  const start = performance.now()
  const step = (now) => {
    const p = Math.min((now - start) / 1400, 1)
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)))
    if (p < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

const revealObserver = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return
      e.target.classList.add('show')
      e.target.querySelectorAll('.counter').forEach(animateCounter)
      revealObserver.unobserve(e.target)
    }),
  { threshold: 0.15 }
)
const observeReveals = () => $$('.reveal:not(.show)').forEach((el) => revealObserver.observe(el))

function setupNav() {
  const navbar = $('#navbar')
  const toTop = $('#toTop')
  const sections = [...$$('main section[id]')]
  const links = [...$$('.nav-link')]

  window.addEventListener('scroll', () => {
    const y = window.scrollY
    navbar.classList.toggle('bg-cream/85', y > 30)
    navbar.classList.toggle('backdrop-blur', y > 30)
    navbar.classList.toggle('shadow-sm', y > 30)
    toTop.classList.toggle('opacity-0', y < 600)
    toTop.classList.toggle('pointer-events-none', y < 600)

    // tandai menu aktif sesuai bagian yang sedang dilihat
    const current = sections.filter((s) => s.offsetTop - 140 <= y).pop()
    links.forEach((l) => l.classList.toggle('active', current && l.getAttribute('href') === `#${current.id}`))
  })

  // menu mobile
  const menu = $('#mobileMenu')
  $('#menuBtn').addEventListener('click', () => menu.classList.toggle('hidden'))
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => menu.classList.add('hidden')))

  // modal
  $('#modalClose').addEventListener('click', closeModal)
  $('#modal').addEventListener('click', (e) => e.target.id === 'modal' && closeModal())
  document.addEventListener('keydown', (e) => e.key === 'Escape' && closeModal())
}

/* ---------- Jalankan ---------- */
fillProfile()
typewriter()
renderSkills()
renderFilters()
renderWorks()
renderJourney()
renderCertificates()
setupForm()
setupNav()
observeReveals()
