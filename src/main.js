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
    modalCta.href = `https://wa.me/73472000000?text=${encodeURIComponent('Здравствуйте! Интересует потолок: ' + title)}`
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

// Scroll reveal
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
  el.style.opacity = '0'
  el.style.transform = 'translateY(28px)'
  el.style.transition = 'opacity 0.7s ease, transform 0.7s ease'
  observer.observe(el)
})
