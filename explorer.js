(() => {
  const root = document.querySelector('#action')
  const [scenario, mode] = root.querySelectorAll('select')
  const routes = [...root.querySelectorAll('article')]
  const policies = [...root.querySelectorAll('aside p')]
  const track = root.querySelector('.track')
  const status = root.querySelector('[role=status]')
  const [play, pause, replay, reset] = root.querySelectorAll('button')
  let steps, current, timer

  function show(index) {
    current = index
    Array.from(track.children).forEach((node, i) => {
      node.setAttribute('aria-current', String(i === index))
    })
    const [actor, title, detail] = steps[index]
    status.textContent = (index + 1) + ' / ' + steps.length + ' · ' + actor + ' — ' + title + (title.endsWith('?') ? ' ' : '. ') + detail
    if (current === steps.length - 1) stop()
  }

  function stop() {
    clearInterval(timer)
    root.classList.remove('running')
    play.disabled = current === steps.length - 1
    pause.disabled = true
  }

  function start() {
    stop()
    root.classList.add('running')
    play.disabled = true
    pause.disabled = false
    timer = setInterval(() => show(current + 1), 4200)
  }

  function build() {
    const i = scenario.selectedIndex
    const m = mode.selectedIndex
    routes.forEach((route, j) => route.hidden = i !== j)
    policies.forEach((policy, j) => policy.hidden = m !== j)
    const route = routes[i]
    steps = [
      ['Governance',mode.value,'Check scope, permissions and applicable project rules before routing.'],
      ['Assistant',i ? 'Impact → Review' : 'Routine → Edit',route.querySelector('p').textContent],
      ...Array.from(route.querySelectorAll('li'), item =>
        [i ? 'architecture-first' : 'Assistant', item.firstElementChild.textContent, item.lastChild.textContent.trim()]),
      ...(i ? [['Human',['Project process','Explicit choice','Formal review'][m],policies[m].textContent]] : []),
      ['Outcome',i ? 'Advice only' : 'Verified edit',route.querySelector('.result').textContent]
    ]
    track.replaceChildren()
    steps.forEach(([actor,title], j) => {
      const node = document.createElement('button')
      node.dataset.actor = actor
      const label = document.createElement('small')
      label.textContent = actor
      node.append(label)
      if (j === 1) {
        for (const [k, path] of ['Routine → Edit', 'Impact → Review'].entries()) {
          const branch = document.createElement('div')
          branch.textContent = path
          branch.className = k === Number(i > 0) ? 'taken' : 'alternative'
          branch.setAttribute('aria-hidden', String(branch.className === 'alternative'))
          node.append(branch)
        }
      } else node.append(title)
      node.onclick = () => { show(j); stop() }
      const description = document.createElement('div')
      description.className = 'annotation'
      description.textContent = steps[j][2]
      description.setAttribute('aria-hidden', 'true')
      node.append(description)
      track.append(node)
    })
    show(0)
    stop()
  }
  scenario.onchange = mode.onchange = build
  play.onclick = start
  pause.onclick = stop
  replay.onclick = () => { show(0); start() }
  reset.onclick = build
  build()
  root.querySelector('.console').hidden = false
  root.querySelector('.player').hidden = false
  root.classList.add('enhanced')
})()
