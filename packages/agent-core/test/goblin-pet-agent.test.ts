import { describe, expect, it } from 'vitest';
import { GoblinPetAgent } from '../src';

describe('GoblinPetAgent', () => {
  it('updates mood and energy on actions', () => {
    const agent = new GoblinPetAgent({ name: 'Pumpet', energy: 5 });

    const played = agent.applyAction('play');
    expect(played.mood).toBe('hungry');
    expect(played.energy).toBe(4);

    const slept = agent.applyAction('sleep');
    expect(slept.mood).toBe('sleepy');
    expect(slept.energy).toBe(6);
  });
});
