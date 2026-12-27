const modal = document.querySelector('dialog')
const form = document.querySelector('form')
const {type, design} = form.elements
const choice = document.querySelector('#choice')
function syncChoice() {
  choice.hidden = type.value !== 'テンプレート購入・導入代行'
  design.disabled = choice.hidden
}
type.addEventListener('change', syncChoice)
syncChoice()
document.querySelectorAll('.preview').forEach(button => {
  button.addEventListener('click', () => {
    modal.querySelector('strong').textContent = button.querySelector('strong').textContent
    modal.querySelectorAll('img').forEach((img, i) => {
      img.src = 'assets/' + button.dataset.route + (i ? '390' : '1440') + '.webp'
    })
    modal.showModal()
  })
})
modal.querySelector('button').onclick = () => modal.close()
document.querySelectorAll('[data-topic]').forEach(link => {
  link.onclick = () => {
    type.value = link.dataset.topic
    if (modal.open) {
      design.value = modal.querySelector('strong').textContent
      modal.close()
    }
    syncChoice()
  }
})

const orbit = document.querySelector('main svg')
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
function syncOrbit() {
  if (reducedMotion.matches) orbit.pauseAnimations()
  else orbit.unpauseAnimations()
}
reducedMotion.addEventListener('change', syncOrbit)
syncOrbit()
