(() => {
  const one = selector => document.querySelector(selector)
  const all = selector => Array.from(document.querySelectorAll(selector))
  const year = one('.planner').dataset.year
  const key = 'field-code.review.' + year
  const tasks = all('.task'), sections = all('.planner section'), notes = all('[data-note]')
  const message = text => { one('#save').textContent = text }
  const initial = {year, marks:Object.fromEntries(tasks.map(t=>[t.dataset.key,t.dataset.initial])), notes:{}}
  let data = {year, marks:{...initial.marks}, notes:{}}
  function read(raw) {
    const parsed = JSON.parse(raw)
    if (parsed?.year !== year || !parsed.marks || !parsed.notes ||
        [parsed.marks,parsed.notes].some(o=>typeof o !== 'object'||Array.isArray(o)) ||
        !tasks.some(t=>Object.hasOwn(parsed.marks,t.dataset.key)) ||
        Object.values(parsed.marks).some(m=>!['','done','miss'].includes(m)) ||
        Object.values(parsed.notes).some(n=>typeof n!=='string')) throw Error()
    return {year, marks:{...initial.marks,...parsed.marks}, notes:parsed.notes}
  }
  function save() {
    try {
      localStorage.setItem(key,JSON.stringify(data))
      message('已保存到本机')
    } catch { message('本机存储不可用，请下载备份') }
  }
  function draw() {
    for (const task of tasks) {
      for (const btn of task.querySelectorAll('[data-state]'))
        btn.setAttribute('aria-pressed', String(data.marks[task.dataset.key]===btn.dataset.state))
    }
    for (const section of sections) {
      const states = Array.from(section.querySelectorAll('.task'),t=>data.marks[t.dataset.key])
      const done = states.filter(s=>s==='done').length
      const miss = states.filter(s=>s==='miss').length
      section.querySelector('progress').value = done
      section.querySelector('.counts').textContent = '完成 '+done+' / '+states.length+'　未完成 '+miss+'　待回看 '+(states.length-done-miss)
    }
  }
  function label(el) {
    const summary = el.closest('details')?.querySelector('summary')
    if (summary) summary.textContent = el.value.trim() ? '已记备注' : '备注'
  }
  function fill() {
    for (const el of notes) { el.value = data.notes[el.dataset.note] || ''; label(el) }
    draw()
  }
  for (const task of tasks) for (const btn of task.querySelectorAll('button')) {
    btn.onclick = () => {
      const id = task.dataset.key
      data.marks[id] = data.marks[id] === btn.dataset.state ? '' : btn.dataset.state
      draw()
      save()
    }
  }
  for (const el of notes) el.oninput = () => {
    data.notes[el.dataset.note] = el.value
    label(el)
    save()
  }
  function download(content, ext) {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([content],{type:ext==='json'?'application/json':'text/markdown;charset=utf-8'}))
    a.download = 'Field-Code-'+year+'-'+new Date().toISOString().slice(0,10)+'.'+ext
    document.body.append(a)
    a.click()
    a.remove()
    setTimeout(()=>URL.revokeObjectURL(a.href),30000)
  }
  one('#backup').onclick = () => download(JSON.stringify(data,null,2),'json')
  one('#restore').onclick = () => one('#file').click()
  one('#file').onchange = async e => {
    const file = e.target.files[0]
    if (!file) return
    e.target.value=''
    try {
      const next = read(await file.text())
      if (!confirm('用备份替换本机的勾选和笔记？请先备份要保留的内容。')) return
      data = next
      fill()
      save()
    } catch {message('无法读取，请选择本年度的 JSON 备份')}
  }
  one('#summary').onclick = () => {
    const lines = ['# '+year+' · '+one('.planner h1').textContent]
    for (const section of sections) {
      lines.push('', '## '+section.querySelector('h2').textContent,'',section.querySelector('.counts').textContent,'')
      for (const task of section.querySelectorAll('.task')) {
        const id = task.dataset.key
        lines.push('- '+({done:'✓',miss:'×','':'○'})[data.marks[id]]+' '+task.querySelector('.month').textContent+' · '+task.querySelector('.taskname').textContent)
        if (data.notes[id]) lines.push('  '+data.notes[id].replaceAll('\n','\n  '))
      }
      lines.push('','### '+section.querySelector('label').textContent,'',data.notes[section.id]||'')
    }
    download(lines.join('\n'),'md')
  }
  function highlight() {
    for(const link of all('.tabs a')) {
      if(link.hash === (location.hash||'#year')) link.setAttribute('aria-current','location')
      else link.removeAttribute('aria-current')
    }
  }
  window.addEventListener('hashchange',highlight)
  highlight()
  try {
    const raw = localStorage.getItem(key)
    if (raw) data = read(raw)
  } catch {message('未能读取本机进度，请检查存储或导入备份')}
  fill()
})()
