import AOS from 'aos'

export function aosInit() {
  document.documentElement.classList.add('aos-ready')
  AOS.init({ duration: 800, easing: 'ease-out-cubic', once: true, offset: 50 })
}
