if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue
      reveal.unobserve(target)
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        target.classList.add('arrive')
        target.addEventListener('animationend', event => {
          if (event.target === target) target.classList.remove('arrive')
        })
      }
    }
  })
  document.querySelectorAll('.intro, .portrait, .row, article, #skills h2, #skills p, #skills li, #contact')
    .forEach(element => reveal.observe(element))
}

const violet = document.querySelector('.violet canvas').getContext('2d')
violet.translate(882,262)
violet.rotate(-.62)
for (let i=0;i<150;i++){
  const t=i/149
  violet.beginPath()
  violet.ellipse(0,0,320-74*Math.sin(t*Math.PI),85+66*Math.sin(t*Math.PI),t*2.35-1.1,0,Math.PI*2)
  violet.strokeStyle='hsla('+(246+20*t)+',80%,46%,.7)'
  violet.lineWidth=1.6
  violet.stroke()
}
const blue = document.querySelector('.blue canvas').getContext('2d')
blue.translate(866,235)
blue.scale(1,.54)
blue.rotate(.68)
for(let i=0;i<46;i++){
  const shift = (22-i)*10
  blue.beginPath()
  blue.roundRect(-208+shift*.63,-208+shift*.78,416,416,55)
  blue.fillStyle='rgba(166,209,255,.085)'
  blue.fill()
  blue.strokeStyle='#1469dd'
  blue.lineWidth=2.8
  blue.stroke()
}
const peach = document.querySelector('.peach canvas').getContext('2d')
peach.translate(938,240)
peach.lineWidth=2
peach.strokeStyle='#e65d27'
for(let i=0;i<64;i++){
  peach.rotate(.022)
  const radius=253-i*3
  peach.beginPath()
  peach.roundRect(-radius,-radius,2*radius,2*radius,radius*.35)
  peach.stroke()
}
