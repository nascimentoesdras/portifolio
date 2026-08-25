const yearElement = document.getElementById('year');

// set the current year in the footer
yearElement.textContent = new Date().getFullYear();

// particles.js consfiguration

particlesJS.load('particles-js', '../particlesjs-config.json', function() {
  console.log('particles.js config loaded');
});