import type { PetMood, PetState } from '@pumpet/shared';
import { petStateSchema } from '@pumpet/shared';

export type PetAction = 'feed' | 'sleep' | 'play' | 'chaos';

type InitOptions = {
  name: string;
  energy?: number;
};

const moodByAction: Record<PetAction, PetMood> = {
  feed: 'happy',
  sleep: 'sleepy',
  play: 'hungry',
  chaos: 'chaotic',
};

export class GoblinPetAgent {
  private state: PetState;

  constructor(options: InitOptions) {
    this.state = {
      name: options.name,
      mood: 'happy',
      energy: options.energy ?? 7,
      lastAction: 'spawn',
    };

    this.state = petStateSchema.parse(this.state);
  }

  applyAction(action: PetAction): PetState {
    const nextEnergy = this.computeEnergy(this.state.energy, action);

    this.state = petStateSchema.parse({
      ...this.state,
      mood: moodByAction[action],
      energy: nextEnergy,
      lastAction: action,
    });

    return this.getState();
  }

  getState(): PetState {
    return { ...this.state };
  }

  private computeEnergy(current: number, action: PetAction): number {
    switch (action) {
      case 'feed':
        return Math.min(10, current + 1);
      case 'sleep':
        return Math.min(10, current + 2);
      case 'play':
        return Math.max(0, current - 1);
      case 'chaos':
        return Math.max(0, current - 2);
      default:
        return current;
    }
  }
}
