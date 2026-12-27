const modal = document.querySelector('dialog')
const form = document.querySelector('form')
const {type, design} = form.elements
const choice = document.querySelector('#choice')
const plans = [...document.querySelectorAll('.annual-option input')]
const inquiry = document.querySelector('.annual .purchase')
function syncPlan() {
  const selected = plans.find(plan => plan.checked)
  inquiry.dataset.topic = selected.value
  inquiry.firstElementChild.textContent = selected === plans[0]
    ? 'テンプレート購入を相談する'
    : '購入と運用代行を相談する'
}
plans.forEach(plan => plan.addEventListener('change', syncPlan))
window.addEventListener('pageshow', syncPlan)
syncPlan()

function syncChoice() {
  const plan = plans.find(item => item.value === type.value)
  if (plan) {
    plan.checked = true
    syncPlan()
  }
  choice.hidden = !plan && type.value !== 'テンプレート購入・導入代行'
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
