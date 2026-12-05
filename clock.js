const ruler = document.querySelector('.ruler');
const clock = document.querySelector('.clock');
function showTime() {
  const now = new Date();
  const minutes = now.getHours() * 60 + now.getMinutes();
  clock.querySelector('time').textContent = now.toTimeString().slice(0, 5);
  ruler.style.setProperty('--now', (minutes / 1440 * 100) + '%');
  ruler.dataset.clock = '';
  clock.hidden = false;
}
showTime();
setInterval(showTime, 60000);
