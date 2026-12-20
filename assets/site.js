(() => {
  'use strict';
  const slides = [{"title": "Room to learn", "summary": "Time and a quiet place to study can make it easier to keep learning.", "image": "student-study.jpg", "alt": "A student studying with books at a table"}, {"title": "Skills through practice", "summary": "Trying things firsthand gives learners a chance to build confidence.", "image": "computers.jpg", "alt": "A group working at computers"}, {"title": "Growing together", "summary": "Learning can continue beyond the classroom when people share what they know.", "image": "classroom.jpg", "alt": "Students gathered around a classroom table"}];
  const galleryButtons = [...document.querySelectorAll('[data-slide-step]')];
  if (galleryButtons.length) {
    let index = 0;
    const base = new URL('./photos/', document.currentScript.src);
    const hero = document.querySelector('.sh-home-art');
    const title = document.querySelector('.sh-home-intro h1');
    const copy = document.querySelector('.sh-home-intro .site-intro');
    const count = document.querySelector('.sh-slide-count');
    galleryButtons.forEach(button => button.addEventListener('click', () => {
      index = (index + Number(button.dataset.slideStep) + slides.length) % slides.length;
      const next = slides[index];
      title.textContent = next.title;
      copy.textContent = next.summary;
      hero.alt = next.alt;
      hero.src = new URL(next.image, base);
      count.textContent = `${index + 1} / ${slides.length}`;
    }));
  }
  const quick = document.querySelector('#portfolio-quick');
  if (quick) {
    const buttons = [...document.querySelectorAll('[data-quick]')];
    buttons.forEach(button => button.addEventListener('click', () => {
      const wasOpen = button.getAttribute('aria-expanded') === 'true';
      buttons.forEach(other => other.setAttribute('aria-expanded', 'false'));
      quick.replaceChildren();
      quick.hidden = wasOpen;
      if (wasOpen) return;
      button.setAttribute('aria-expanded', 'true');
      const heading = document.createElement('strong');
      if (button.dataset.quick === 'work') {
        heading.textContent = 'Featured website';
        const link = document.createElement('a');
        link.href = '../';
        link.textContent = 'Open Children’s Hope →';
        quick.append(heading, link);
      } else {
        heading.textContent = 'Contact';
        const detail = document.createElement('span');
        detail.textContent = 'No contact details have been added yet.';
        quick.append(heading, detail);
      }
    }));
  }
})();
