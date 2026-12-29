import { prefersReducedMotion } from './gsap-config.js';

let disposeScrollAnimations;

export const initializeScrollAnimations = () => {
  if (disposeScrollAnimations) {
    return disposeScrollAnimations;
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

    context = gsap.context(() => {
      gsap.utils.toArray('.section-heading').forEach((heading) => {
        const label = heading.querySelector('.section-heading__label');
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: heading,
            start: 'top 88%',
            end: 'top 48%',
            scrub: 0.6,
          },
        });

        timeline
          .fromTo(
            label,
            { x: -18, opacity: 0 },
            { x: 0, opacity: 1, ease: 'none' },
            0.1,
          );
      });

      gsap.utils.toArray('[data-scroll-stagger]').forEach((group) => {
        const items = group.querySelectorAll(':scope > [data-scroll-item]');

        if (!items.length) {
          return;
        }

        gsap.fromTo(
          items,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: group,
              start: 'top 86%',
              toggleActions: 'play none play reverse',
            },
          },
        );
      });

      gsap.utils.toArray('[data-scroll-rule]').forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: rule,
              start: 'top 92%',
              end: 'top 62%',
              scrub: 0.55,
            },
          },
        );
      });

      gsap.utils.toArray('[data-scroll-image]').forEach((mask) => {
        const image = mask.querySelector('img');

        if (!image) {
          return;
        }

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: mask,
            start: 'top 84%',
            end: 'top 42%',
            scrub: 0.65,
          },
        });

        timeline
          .fromTo(
            mask,
            { clipPath: 'inset(0 100% 0 0)' },
            { clipPath: 'inset(0 0% 0 0)', ease: 'none' },
            0,
          )
          .fromTo(
            image,
            { scale: 1.045, opacity: 0.65 },
            { scale: 1, opacity: 1, ease: 'none' },
            0,
          );
      });
    }, document.documentElement);
  };

  buildAnimations();
  reducedMotionQuery.addEventListener('change', buildAnimations);

  disposeScrollAnimations = () => {
    reducedMotionQuery.removeEventListener('change', buildAnimations);
    context?.revert();
    context = undefined;
    disposeScrollAnimations = undefined;
  };

  return disposeScrollAnimations;
};
