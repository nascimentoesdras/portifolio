import { prefersReducedMotion } from './gsap-config.js';

let disposeHeroAnimations;

export const initializeHeroAnimations = () => {
  if (disposeHeroAnimations) {
    return disposeHeroAnimations;
  }

  const { gsap } = window;
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let context;

  const buildAnimations = () => {
    context?.revert();
    context = undefined;

    if (prefersReducedMotion()) {
      return;
    }

    const hero = document.querySelector('[data-hero]');

    if (!hero) {
      return;
    }

    context = gsap.context(() => {
      const titleLines = hero.querySelectorAll('[data-hero-title-line]');
      const timeline = gsap.timeline({
        defaults: {
          ease: 'power3.out',
        },
      });

      timeline
        .from('[data-hero-header]', {
          opacity: 0,
          y: -8,
          duration: 0.45,
        })
        .from(
          titleLines,
          {
            opacity: 0,
            yPercent: 105,
            duration: 0.75,
            stagger: 0.1,
          },
          0.05,
        )
        .from(
          hero.querySelectorAll('[data-hero-copy]'),
          {
            opacity: 0,
            y: 16,
            duration: 0.55,
            stagger: 0.1,
          },
          0.42,
        )
        .from(
          hero.querySelectorAll('[data-hero-action]'),
          {
            opacity: 0,
            y: 10,
            duration: 0.45,
            stagger: 0.1,
          },
          0.68,
        )
        .from(
          hero.querySelector('[data-hero-portrait]'),
          {
            opacity: 0,
            scale: 1.025,
            duration: 0.95,
            ease: 'power2.out',
          },
          0.05,
        );
    }, document.documentElement);
  };

  buildAnimations();
  reducedMotionQuery.addEventListener('change', buildAnimations);

  disposeHeroAnimations = () => {
    reducedMotionQuery.removeEventListener('change', buildAnimations);
    context?.revert();
    context = undefined;
    disposeHeroAnimations = undefined;
  };

  return disposeHeroAnimations;
};
