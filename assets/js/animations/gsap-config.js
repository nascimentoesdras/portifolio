import { appConfig } from '../config.js';

const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

export const prefersReducedMotion = () =>
  appConfig.animation.respectReducedMotion && reducedMotionQuery.matches;

export const initializeGsap = () => {
  const { gsap, ScrollTrigger } = window;

  if (!gsap || !ScrollTrigger) {
    throw new Error('GSAP e ScrollTrigger precisam estar carregados antes da aplicação.');
  }

  gsap.registerPlugin(ScrollTrigger);
  gsap.config({ autoSleep: 60 });
};
