import { Suspense, lazy } from 'react';

const MechanicalHeroScene = lazy(() => import('./MechanicalHeroScene'));

export default function PersistentMechanicalWorld() {
  return (
    <div className="persistent-mechanical-world" aria-hidden="true">
      <Suspense fallback={<div className="mechanical-hero-scene-fallback" />}>
        <MechanicalHeroScene />
      </Suspense>
      <div className="persistent-mechanical-vignette" />
    </div>
  );
}
