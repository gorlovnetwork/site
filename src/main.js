import './style.css'

// Nav scroll effect
const nav = document.getElementById('nav')
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60)
}, { passive: true })

// Catalog modal
const modal = document.getElementById('modal')
const modalTitle = document.getElementById('modal-title')
const modalDesc = document.getElementById('modal-desc')
const modalPrice = document.getElementById('modal-price')
const modalCta = document.getElementById('modal-cta')

document.querySelectorAll('.catalog-card').forEach(card => {
  card.addEventListener('click', () => {
    const title = card.dataset.title
    modalTitle.textContent = title
    modalDesc.textContent = card.dataset.desc
    modalPrice.textContent = card.dataset.price
    modalCta.href = `https://t.me/placeholder?text=${encodeURIComponent('Здравствуйте! Интересует потолок: ' + title)}`
    modal.classList.remove('hidden')
    modal.classList.add('flex')
    document.body.style.overflow = 'hidden'
  })
})

function closeModal() {
  modal.classList.add('hidden')
  modal.classList.remove('flex')
  document.body.style.overflow = ''
}

document.getElementById('modal-close').addEventListener('click', closeModal)
document.getElementById('modal-backdrop').addEventListener('click', closeModal)
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal() })

// Scroll reveal (все секции кроме about)
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1'
      entry.target.style.transform = 'translateY(0)'
      observer.unobserve(entry.target)
    }
  })
}, { threshold: 0.12 })

document.querySelectorAll('section > div').forEach(el => {
  // about section handled separately
  if (el.id === 'about-text' || el.closest('#about')) return
  el.style.opacity = '0'
  el.style.transform = 'translateY(28px)'
  el.style.transition = 'opacity 0.7s ease, transform 0.7s ease'
  observer.observe(el)
})

// ─── ABOUT: текст выезжает слева ─────────────────────────────────────────────

const aboutText = document.getElementById('about-text')
if (aboutText) {
  aboutText.style.opacity = '0'
  aboutText.style.transform = 'translateX(-48px)'
  aboutText.style.transition = 'opacity 0.9s ease, transform 0.9s ease'

  const textObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        aboutText.style.opacity = '1'
        aboutText.style.transform = 'translateX(0)'
        textObserver.unobserve(aboutText)
      }
    })
  }, { threshold: 0.2 })

  textObserver.observe(aboutText)
}

// ─── ABOUT: параллакс на фото ────────────────────────────────────────────────

const aboutPhoto = document.getElementById('about-photo')
const aboutImg = document.getElementById('about-img')

if (aboutPhoto && aboutImg) {
  function updateParallax() {
    const rect = aboutPhoto.getBoundingClientRect()
    // Нормализуем: 0 = элемент внизу экрана, 1 = вверху
    const progress = 1 - (rect.top + rect.height) / (window.innerHeight + rect.height)
    // Сдвигаем изображение от -8% до +8% (итого 16% диапазон, у нас 20% запас)
    const shift = (progress - 0.5) * 40
    aboutImg.style.transform = `translateY(${shift}%)`
  }

  window.addEventListener('scroll', updateParallax, { passive: true })
  updateParallax()
}
