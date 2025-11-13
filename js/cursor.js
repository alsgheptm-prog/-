
const cursorLight = document.getElementById('cursor-light');
if (cursorLight) {
  window.addEventListener('pointermove', (e) => {
    cursorLight.style.top = e.clientY + 'px';
    cursorLight.style.left = e.clientX + 'px';
  });
}
