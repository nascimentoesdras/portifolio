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
      const about = document.querySelector('#sobre');
      if (about) {
        const heading = about.querySelector('.section-heading');
        const blocks = about.querySelectorAll('.about-copy [data-scroll-item]');
        gsap.timeline({
          scrollTrigger: { trigger: about, start: 'top 82%', toggleActions: 'play none play reverse' },
        })
          .from(heading, { x: -110, opacity: 0, duration: 0.9, ease: 'power3.out' })
          .from(blocks[0], { x: -90, opacity: 0, duration: 0.85, ease: 'power3.out' }, 0.15)
          .from(blocks[1], { x: -55, opacity: 0, duration: 0.85, ease: 'power3.out' }, 0.38)
          .from(about.querySelectorAll('[data-scroll-rule]'), { scaleX: 0, duration: 0.75, transformOrigin: 'left center' }, 0.25);
      }

      const services = document.querySelector('#servicos');
      if (services) {
        const heading = services.querySelector('.section-heading');
        const intro = services.querySelector('.section-intro');
        const items = services.querySelectorAll('.service-item');
        const rules = services.querySelectorAll('.editorial-rule');
        gsap.timeline({
          scrollTrigger: { trigger: services, start: 'top 82%', toggleActions: 'play none play reverse' },
        })
          .from(heading, { x: 110, opacity: 0, duration: 0.9, ease: 'power3.out' })
          .from(intro, { x: -70, opacity: 0, duration: 0.75, ease: 'power3.out' }, 0.12)
          .from(items, { x: 95, opacity: 0, duration: 0.75, stagger: 0.12, ease: 'power3.out' }, 0.28)
          .from(rules, { scaleX: 0, duration: 0.65, stagger: 0.08, transformOrigin: 'left center' }, 0.35);
        gsap.fromTo(
          services.querySelectorAll('.service-item__indicator'),
          { x: 8, opacity: 0.35 },
          { x: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power2.out', scrollTrigger: { trigger: services, start: 'top 72%' } },
        );
      }

      const technology = document.querySelector('#tecnologias');
      if (technology) {
        const heading = technology.querySelector('.section-heading');
        const rows = technology.querySelectorAll('.technology-row');
        const rules = technology.querySelectorAll('.editorial-rule');
        gsap.timeline({
          scrollTrigger: { trigger: technology, start: 'top 82%', toggleActions: 'play none play reverse' },
        })
          .from(heading, { y: 90, opacity: 0, duration: 0.85, ease: 'power3.out' })
          .from(rows, { y: 72, opacity: 0, duration: 0.72, stagger: 0.14, ease: 'power3.out' }, 0.16)
          .from(rules, { scaleX: 0, duration: 0.65, stagger: 0.1, transformOrigin: 'left center' }, 0.35)
          .from(technology.querySelectorAll('.technology-row li'), { y: 28, opacity: 0, duration: 0.55, stagger: 0.06, ease: 'power2.out' }, 0.48);
      }

      const projects = document.querySelector('#projetos');
      if (projects) {
        const heading = projects.querySelector('.section-heading');
        const details = projects.querySelectorAll('.project-entry__details [data-scroll-item]');
        gsap.timeline({
          scrollTrigger: { trigger: projects, start: 'top 82%', toggleActions: 'play none play reverse' },
        })
          .from(heading, { y: -90, opacity: 0, duration: 0.85, ease: 'power3.out' })
          .from(details, { y: -42, opacity: 0, duration: 0.68, stagger: 0.11, ease: 'power3.out' }, 0.18);
      }

      const process = document.querySelector('#processo');
      if (process) {
        const heading = process.querySelector('.section-heading');
        const steps = Array.from(process.querySelectorAll('.process-step'));
        gsap.from(heading, {
          x: 100,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: { trigger: process, start: 'top 82%' },
        });
        const mobile = window.matchMedia('(max-width: 767.98px)').matches;
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: process,
            start: 'top 72%',
            end: '+=360',
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        });
        steps.forEach((step, index) => {
          if (step) {
            timeline.fromTo(
              step,
              { x: mobile ? 0 : -100, y: mobile ? 60 : 0, opacity: 0 },
              { x: 0, y: 0, opacity: 1, duration: 0.18, ease: 'power2.out' },
              index * 0.24,
            );
          }
        });
      }

      const contact = document.querySelector('#contato');
      if (contact) {
        const heading = contact.querySelector('.section-heading');
        const title = contact.querySelector('.contact-title');
        const intro = contact.querySelector('.contact-section__intro');
        const links = contact.querySelectorAll('.contact-link');
        gsap.timeline({
          scrollTrigger: { trigger: contact, start: 'top 82%', toggleActions: 'play none play reverse' },
        })
          .from(heading, { y: 80, opacity: 0, duration: 0.8, ease: 'power3.out' })
          .from(title, { y: 70, opacity: 0, clipPath: 'inset(100% 0 0 0)', duration: 0.9, ease: 'power3.out' }, 0.12)
          .from(intro, { y: 40, opacity: 0, duration: 0.7, ease: 'power2.out' }, 0.38)
          .from(links, { y: 32, opacity: 0, duration: 0.65, stagger: 0.12, ease: 'power2.out' }, 0.58);
      }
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
