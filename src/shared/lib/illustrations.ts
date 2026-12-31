export interface IllustrationBounds {
  canvasWidth: number;
  canvasHeight: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

const bounds: Record<string, IllustrationBounds> = {
  '/assets/illustrations/color-app-development.svg': {
    canvasWidth: 1024,
    canvasHeight: 1024,
    x: 0,
    y: 240,
    width: 1024,
    height: 559,
  },
  '/assets/illustrations/color-machine-learning.svg': {
    canvasWidth: 1300,
    canvasHeight: 1300,
    x: 137,
    y: 203,
    width: 1026,
    height: 894,
  },
  '/assets/illustrations/color-web-designing.svg': {
    canvasWidth: 1300,
    canvasHeight: 1300,
    x: 136,
    y: 196,
    width: 1027,
    height: 907,
  },
  '/assets/illustrations/cover-agentic-ai.svg': {
    canvasWidth: 800,
    canvasHeight: 450,
    x: 0,
    y: 0,
    width: 800,
    height: 450,
  },
  '/assets/illustrations/cover-ai-assistant.svg': {
    canvasWidth: 800,
    canvasHeight: 450,
    x: 0,
    y: 0,
    width: 800,
    height: 450,
  },
  '/assets/illustrations/cover-ai-automation.svg': {
    canvasWidth: 800,
    canvasHeight: 450,
    x: 0,
    y: 0,
    width: 800,
    height: 450,
  },
  '/assets/illustrations/cover-generative-ai.svg': {
    canvasWidth: 800,
    canvasHeight: 450,
    x: 0,
    y: 0,
    width: 800,
    height: 450,
  },
  '/assets/illustrations/cover-machine-learning.svg': {
    canvasWidth: 800,
    canvasHeight: 450,
    x: 0,
    y: 0,
    width: 800,
    height: 450,
  },
  '/assets/illustrations/cover-web-app-development.svg': {
    canvasWidth: 800,
    canvasHeight: 450,
    x: 0,
    y: 0,
    width: 800,
    height: 450,
  },
  '/assets/illustrations/hero-robot.svg': {
    canvasWidth: 488,
    canvasHeight: 838,
    x: 18,
    y: 19,
    width: 452,
    height: 801,
  },
  '/assets/illustrations/scene-about-app-development.svg': {
    canvasWidth: 620,
    canvasHeight: 462,
    x: 0,
    y: 0,
    width: 620,
    height: 462,
  },
  '/assets/illustrations/scene-about-machine-learning.svg': {
    canvasWidth: 620,
    canvasHeight: 462,
    x: 0,
    y: 0,
    width: 620,
    height: 462,
  },
  '/assets/illustrations/scene-about-web-designing.svg': {
    canvasWidth: 620,
    canvasHeight: 956,
    x: 0,
    y: 0,
    width: 620,
    height: 956,
  },
};

export function getIllustrationBounds(src: string): IllustrationBounds | null {
  return bounds[src] ?? null;
}

export function isFullBleedIllustration(src: string): boolean {
  return /^\/assets\/(?:illustrations\/(?:scene-|cover-)|mentors\/)/.test(src);
}
