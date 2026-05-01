import { z } from 'zod';

export const petMoodSchema = z.enum(['happy', 'sleepy', 'hungry', 'chaotic']);
export type PetMood = z.infer<typeof petMoodSchema>;

export const petStateSchema = z.object({
  name: z.string(),
  mood: petMoodSchema,
  energy: z.number().int().min(0).max(10),
  lastAction: z.string(),
});

export type PetState = z.infer<typeof petStateSchema>;
