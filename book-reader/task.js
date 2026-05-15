document.addEventListener('DOMContentLoaded', () => {
  const bookElement = document.getElementById('book');
  const fontSizeControls = document.querySelectorAll('.font-size');

  if (!bookElement || fontSizeControls.length === 0) return;

  fontSizeControls.forEach((control) => {
    control.addEventListener('click', (event) => {
      event.preventDefault();
      fontSizeControls.forEach((item) => item.classList.remove('font-size_active'));
      control.classList.add('font-size_active');

      const size = control.dataset.size;

      bookElement.classList.remove('book_fs-small', 'book_fs-big');

      if (size === 'small') {
        bookElement.classList.add('book_fs-small');
      } else if (size === 'big') {
        bookElement.classList.add('book_fs-big');
      }
    });
  });
});
