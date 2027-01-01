// Three independent surf layers. No recording, tracking or autoplay.
(() => {
  const toggle = document.querySelector('#tide')
  let ctx, master, timer
  function ocean(){
    ctx = new AudioContext()
    master = ctx.createGain()
    master.gain.value = 0
    master.connect(ctx.destination)
    function layer(hz, width, period, peak, pan){
      const noise = ctx.createBuffer(1, ctx.sampleRate * 11, ctx.sampleRate)
      const samples = noise.getChannelData(0)
      for(let i=0;i<samples.length;i++) samples[i]=Math.random()*2-1
      const src=ctx.createBufferSource(), band=ctx.createBiquadFilter()
      const gain=ctx.createGain(), stereo=ctx.createStereoPanner()
      src.buffer=noise
      src.loop=true
      band.type='bandpass'
      band.frequency.value=hz
      band.Q.value=width
      stereo.pan.value=pan
      src.connect(band).connect(gain).connect(stereo).connect(master)
      const swell=ctx.createOscillator(), depth=ctx.createGain()
      swell.frequency.value=1/period
      depth.gain.value=peak*.42
      gain.gain.value=peak*.58
      swell.connect(depth).connect(gain.gain)
      const sweep=ctx.createGain()
      sweep.gain.value=hz*.36
      swell.connect(sweep).connect(band.frequency)
      swell.start()
      src.start()
    }
    layer(170,.65,11.8,.48,0)
    layer(720,.5,8.4,.19,-.36)
    layer(2350,.75,8.05,.074,.44)
  }
  async function switchSound(play){
    clearTimeout(timer)
    if(play){
      if(!ctx) ocean()
      await ctx.resume()
    }
    const t=ctx.currentTime
    master.gain.cancelScheduledValues(t)
    master.gain.setTargetAtTime(play?.56:0,t,play?.65:.12)
    if(!play) timer=setTimeout(()=>ctx.suspend(),800)
    toggle.setAttribute('aria-pressed',String(play))
    toggle.querySelector('span').textContent=play?'静音':'听潮'
  }
  toggle.onclick=()=>switchSound(toggle.getAttribute('aria-pressed')!=='true').catch(()=>{
    toggle.querySelector('span').textContent='声音不可用'
  })
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden && ctx) switchSound(false)
  })
})()
