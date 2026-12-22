import { useEffect } from 'react';
import { useReducedMotion } from 'motion/react';
import { loadGsap } from '../animation/gsapRuntime';
import { setMechanicalSceneProgress } from '../animation/scrollEvents';

export default function CinematicScrollController({ rootRef }) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    let active = true;
    let context;

    if (reducedMotion) {
      setMechanicalSceneProgress(0);
      return () => {
        active = false;
      };
    }

    loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (!active) return;

      context = gsap.context(() => {
        const cameraProgress = { value: 0 };
        gsap.to(cameraProgress, {
          value: 1,
          ease: 'none',
          onUpdate: () => setMechanicalSceneProgress(cameraProgress.value),
          scrollTrigger: {
            trigger: root.ownerDocument.documentElement,
            start: 0,
            end: () => Math.max(1, ScrollTrigger.maxScroll(window)),
            scrub: 0.8,
            invalidateOnRefresh: true,
            onRefresh: (trigger) => {
              cameraProgress.value = trigger.progress;
              setMechanicalSceneProgress(trigger.progress);
            },
          },
        });

        if (window.matchMedia('(min-width: 768px)').matches) {
          root.querySelectorAll('.section-botanical-layer').forEach((layer) => {
            const section = layer.closest('section');
            if (!section) return;

            gsap.to(layer, {
              yPercent: -8,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            });
          });
        }
      }, root);

      ScrollTrigger.refresh();
    });

    return () => {
      active = false;
      context?.revert();
    };
  }, [reducedMotion, rootRef]);

  return null;
}
