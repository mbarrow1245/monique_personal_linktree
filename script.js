document.addEventListener('DOMContentLoaded', () => {
  // DOM is ready
});

document.querySelectorAll('a').forEach((link) => {
  link.addEventListener('mouseover', () => {
    link.style.backgroundColor = '#FBDAE1';
  });

  link.addEventListener('mouseout', () => {
    link.style.backgroundColor = '#FFF';
  });
});

