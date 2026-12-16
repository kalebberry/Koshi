import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** Progressive enhancement: content remains visible without JavaScript. */
export function initEditorialMotion(): void {
  if (typeof window === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference) and (min-width: 1px)', () => {
    const groups: Array<{ selector: string; rise: number; stagger: number }> = [
      {
        selector: '.hero-section .eyebrow, .hero-section .display, .hero-section .lead, .hero-section .actions',
        rise: 14,
        stagger: 0.11,
      },
      {
        selector: '.feature-link',
        rise: 18,
        stagger: 0.09,
      },
      {
        selector: '.study-section .study-heading, .study-section .study-preview-viewport',
        rise: 16,
        stagger: 0.12,
      },
      {
        selector: '.studies-intro > *, .studies-index > a',
        rise: 12,
        stagger: 0.08,
      },
    ];

    const context = gsap.context(() => {
      for (const { selector, rise, stagger } of groups) {
        const elements = gsap.utils.toArray<HTMLElement>(selector);
        if (!elements.length) continue;
        // Animate below-the-fold elements as they enter the viewport.
        // Skip elements already visible on initial load so above-the-fold
        // content never flashes from visible -> hidden -> visible after
        // page load or cross-document view transitions.
        const foldThreshold = window.innerHeight * 0.92;
        for (const element of elements) {
          if (element.getBoundingClientRect().top < foldThreshold) continue;
          ScrollTrigger.create({
            trigger: element,
            start: 'top 92%',
            once: true,
            onEnter: () => {
              gsap.fromTo(
                element,
                { autoAlpha: 0, y: rise },
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.72,
                  ease: 'power2.out',
                  delay: Math.min(elements.indexOf(element) * stagger, 0.36),
                  overwrite: 'auto',
                }
              );
            },
          });
        }
      }

      // Trigger the Folio I 12-track plan drawing when scrolled into view
      const plan = document.querySelector<HTMLElement>('.plan');
      if (plan) {
        if (plan.getBoundingClientRect().top < window.innerHeight * 0.82) {
          plan.dataset.planState = 'in';
        } else {
          plan.dataset.planState = 'waiting';
          ScrollTrigger.create({
            trigger: plan,
            start: 'top 82%',
            once: true,
            onEnter: () => {
              plan.dataset.planState = 'in';
            },
          });
        }
      }
    });
    return () => context.revert();
  });
  window.addEventListener('pagehide', () => media.revert(), { once: true });
}

initEditorialMotion();
