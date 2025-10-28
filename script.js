// Countdown to Oct 31, 2025 00:00:00 America/New_York
(function(){
  const tzOffset = -4 * 60; // EDT offset in minutes (Oct 31, 2025 is still EDT)
  const target = new Date('2025-10-31T00:00:00-04:00').getTime();
  const $ = (id) => document.getElementById(id);
  const d = $('d'), h = $('h'), m = $('m'), s = $('s');

  function tick(){
    const now = Date.now();
    const diff = Math.max(0, target - now);
    const sec = Math.floor(diff/1000);
    const days = Math.floor(sec/86400);
    const hours = Math.floor((sec%86400)/3600);
    const minutes = Math.floor((sec%3600)/60);
    const seconds = sec%60;
    if (diff<=0){
      d.textContent = h.textContent = m.textContent = s.textContent = '0';
      document.querySelector('.countdown').innerHTML = '<span class=\"out-now\">OUT NOW</span>';
      return;
    }
    d.textContent = days;
    h.textContent = hours.toString().padStart(2,'0');
    m.textContent = minutes.toString().padStart(2,'0');
    s.textContent = seconds.toString().padStart(2,'0');
  }
  tick();
  setInterval(tick, 1000);

  // footer year
  document.getElementById('year').textContent = new Date().getFullYear();
})();