document.addEventListener('DOMContentLoaded', () => {
  const revealElements = document.querySelectorAll('.reveal');

  const checkReveal = () => {
    const windowHeight = window.innerHeight;

    revealElements.forEach((element) => {
      const { top, bottom } = element.getBoundingClientRect();

      const isVisible = top < windowHeight && bottom > 0;

      if (isVisible) {
        element.classList.add('reveal_active');
        element.classList.add('show_active'); 
      } else {
        element.classList.remove('reveal_active');
        element.classList.remove('show_active');
      }
    });
  };

  window.addEventListener('scroll', checkReveal);
  checkReveal();
});
