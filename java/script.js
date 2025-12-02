 const counters = document.querySelectorAll('.count');
let started = false;

function countUp() {
  counters.forEach(counter => {
    const target = +counter.getAttribute('data-target');
    const speed = 100; // smaller = faster
    const increment = target / speed;

    function updateCount() {
      const current = +counter.innerText;
      if (current < target) {
        counter.innerText = Math.ceil(current + increment);
        setTimeout(updateCount, 40);
      } else {
        counter.innerText = target;
      }
    }
    updateCount();
  });
}

window.addEventListener('scroll', () => {
  const section = document.querySelector('#rides');
  const sectionTop = section.getBoundingClientRect().top;
  const triggerHeight = window.innerHeight / 1.2;

  if (sectionTop < triggerHeight && !started) {
    started = true;
    countUp();
  }
});