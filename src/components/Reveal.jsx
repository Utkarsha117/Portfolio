import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { loadGsap } from '../animation/gsapRuntime';

export default function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!ref.current) return undefined;

    if (reducedMotion) return undefined;

    let active = true;
    let context;

    loadGsap().then(({ gsap }) => {
      if (!active || !ref.current) return;

      context = gsap.context(() => {
        gsap.fromTo(
          ref.current,
          { autoAlpha: 0, y: 30, scale: 0.99 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.85,
            delay: delay / 1000,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }, ref);
    });

    return () => {
      active = false;
      context?.revert();
    };
  }, [delay, reducedMotion]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
