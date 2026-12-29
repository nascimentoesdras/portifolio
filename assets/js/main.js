import { appConfig } from './config.js';
import { initializeHeroAnimations } from './animations/hero-animations.js';
import { initializeGsap } from './animations/gsap-config.js';
import { initializeScrollAnimations } from './animations/scroll-animations.js';

const buildWhatsappUrl = (messageKey) => {
  const { baseUrl, phoneNumber, messages } = appConfig.contact.whatsapp;
  const normalizedPhoneNumber = phoneNumber.replace(/\D/g, '');
  const message = messages[messageKey] ?? messages.general;

  return `${baseUrl}${normalizedPhoneNumber}?text=${encodeURIComponent(message)}`;
};

const configureContactLinks = () => {
  document.querySelectorAll('[data-whatsapp-link]').forEach((link) => {
    link.href = buildWhatsappUrl(link.dataset.whatsappMessage || 'general');
  });

  document.querySelectorAll('[data-email-link]').forEach((link) => {
    link.href = `mailto:${appConfig.contact.email}`;
    link.textContent = appConfig.contact.email;
  });

  document.querySelectorAll('[data-github-link]').forEach((link) => {
    link.href = appConfig.contact.githubUrl;
  });
};

const setCurrentYear = () => {
  const year = document.querySelector('[data-current-year]');

  if (year) {
    year.textContent = new Date().getFullYear();
  }
};

const initializeApp = () => {
  configureContactLinks();
  setCurrentYear();
  initializeGsap();
  initializeHeroAnimations();
  initializeScrollAnimations();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp, { once: true });
} else {
  initializeApp();
}
