;(function () {
  'use strict'

  var control = document.getElementById('switch-theme-checkbox')
  if (!control) return
  control.checked = document.documentElement.classList.contains('dark-theme')
  control.parentElement.classList.toggle('active', control.checked)
  control.addEventListener('change', function () {
    var dark = this.checked
    var theme = dark ? 'dark' : 'light'
    document.documentElement.classList.toggle('dark-theme', dark)
    // Pagefind only switches to its dark palette with this attribute
    if (dark) document.documentElement.setAttribute('data-pf-theme', 'dark')
    else document.documentElement.removeAttribute('data-pf-theme')
    this.parentElement.classList.toggle('active', dark)
    try {
      window.localStorage && window.localStorage.setItem('theme', theme)
    } catch (e) {}
  })
})()
