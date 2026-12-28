const flow = document.querySelector('.flow')
const examples = [...document.querySelectorAll('.example')]
const choices = [...document.querySelectorAll('.choice')].map(link => {
  const button = document.createElement('button')
  button.className = 'choice'
  button.setAttribute('aria-controls', link.hash.slice(1))
  button.append(...link.childNodes)
  link.replaceWith(button)
  return button
})

function play() {
  flow.classList.remove('playing')
  requestAnimationFrame(() => requestAnimationFrame(() => flow.classList.add('playing')))
}

function selectMode(index) {
  examples.forEach((example, i) => {
    example.classList.toggle('inactive', i !== index)
    choices[i].setAttribute('aria-pressed', String(i === index))
  })
}

choices.forEach((choice, index) => {
  choice.addEventListener('click', event => {
    selectMode(index)
    play()
    if (flow.getBoundingClientRect().top > innerHeight * .65) {
      const target = event.detail === 0 ? choice : document.querySelector('.workflow')
      target.scrollIntoView({ block: 'start' })
    }
  })
})
selectMode(Math.max(0, examples.findIndex(item => '#' + item.id === location.hash)))

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      play()
      observer.disconnect()
    }
  })
  observer.observe(flow)
}

for (const example of examples) {
  const button = example.querySelector('button')
  const prompt = example.querySelector('.prompt')
  const status = example.querySelector('[role=status]')
  button.hidden = false
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(prompt.textContent)
      status.textContent = 'Prompt copied.'
    } catch {
      const selection = window.getSelection()
      selection.selectAllChildren(prompt)
      status.textContent = 'Prompt selected. Use your device’s Copy command.'
    }
  })
}
