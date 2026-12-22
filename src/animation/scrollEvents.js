export const mechanicalSceneScrollEvent = 'portfolio:mechanical-scroll';

let currentMechanicalSceneProgress = 0;

export function setMechanicalSceneProgress(progress) {
  currentMechanicalSceneProgress = progress;

  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent(mechanicalSceneScrollEvent, { detail: progress })
    );
  }
}

export function getMechanicalSceneProgress() {
  return currentMechanicalSceneProgress;
}
