export interface Scene {
  sceneNumber: number;
  duration: string;
  visualPrompt: string;
  voiceoverText: string;
  soundEffectText: string;
  cameraMovement: string;
}

export interface StoryData {
  id: string;
  title: string;
  storyline: string;
  voiceoverLanguage: string;
  theme: string;
  topic: string;
  visualStyle: string;
  consistentCharacter: string;
  sceneDuration: string;
  videoRatio: string;
  scenes: Scene[];
  createdAt: string;
}

export interface InspirationItem {
  id: string;
  title: string;
  views: string;
  image: string;
  topic: string;
  theme: string;
  visualStyle: string;
}

export interface ViralIdea {
  title: string;
  hookScript: string;
  visualHookDesc: string;
  storyConcept: string;
  tags: string[];
  keyRetentionTrick: string;
}
