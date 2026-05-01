import { useState } from 'react';

type Mood = 'happy' | 'sleepy' | 'hungry' | 'chaotic';

const moods: Mood[] = ['happy', 'sleepy', 'hungry', 'chaotic'];

export function App() {
  const [mood, setMood] = useState<Mood>('happy');

  return (
    <main className="page">
      <section className="card">
        <h1>Pumpet Goblin</h1>
        <p className="subtitle">Codex-style pet playground</p>

        <div className="mood-row">
          <span>Current mood:</span>
          <strong>{mood}</strong>
        </div>

        <div className="buttons">
          {moods.map((nextMood) => (
            <button key={nextMood} type="button" onClick={() => setMood(nextMood)}>
              {nextMood}
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
