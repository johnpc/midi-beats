import { useState, useEffect, useRef } from 'react';
import { initStrudel, note, stack, hush, samples, s } from '@strudel/web';

initStrudel({
  prebake: () => {
    samples('github:tidalcycles/Dirt-Samples');
    samples({
      rambling: '/samples/rambling.mp3',
    });
  },
});

export default function App() {
  const [playing, setPlaying] = useState(false);
  const [bars, setBars] = useState<number[]>(Array(16).fill(0));
  const animationRef = useRef<number>(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const startMusic = () => {
    // Play rambling with HTML5 audio (no loop)
    if (!audioRef.current) {
      audioRef.current = new Audio('/samples/rambling.mp3');
      audioRef.current.volume = 1;
      audioRef.current.loop = false;
    }
    audioRef.current.play();

    stack(
      // warm pad - gentle harmonic foundation
      note('<[g3,bb3,d4] [f3,a3,c4] [eb3,g3,bb3] [f3,a3,c4]>')
        .sound('sawtooth')
        .lpf(800)
        .gain(0.3)
        .slow(2)
        .room(0.4),

      // bass - steady earth beneath
      note('g2 ~ f2 ~ eb2 ~ f2 ~').sound('sine').lpf(300).gain(0.4).slow(2),

      // soft pulse - like distant heartbeat
      s('bd ~ ~ ~ bd ~ ~ ~').gain(0.25).lpf(200),

      // shimmer - occasional sparkle
      note('g5 ~ ~ bb5 ~ ~ d6 ~').sound('sine').gain(0.2).delay(0.3)
    )
      .cpm(75)
      .play();

    setPlaying(true);

    const animate = () => {
      setBars((prev) => prev.map(() => Math.random()));
      animationRef.current = requestAnimationFrame(animate);
    };
    animate();
  };

  const stopMusic = () => {
    hush();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    cancelAnimationFrame(animationRef.current);
    setPlaying(false);
    setBars(Array(16).fill(0));
  };

  useEffect(() => {
    return () => {
      hush();
      if (audioRef.current) {
        audioRef.current.pause();
      }
      cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <div
      style={{
        padding: '2rem',
        background: '#1a1a1a',
        minHeight: '100vh',
        color: '#fff',
        fontFamily: 'system-ui',
      }}
    >
      <h1>🎵 MIDI Beats</h1>
      <div style={{ margin: '2rem 0' }}>
        <button
          onClick={startMusic}
          disabled={playing}
          style={{
            padding: '1rem 2rem',
            fontSize: '1.2rem',
            margin: '0.5rem',
            background: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
          }}
        >
          ▶ Play
        </button>
        <button
          onClick={stopMusic}
          style={{
            padding: '1rem 2rem',
            fontSize: '1.2rem',
            margin: '0.5rem',
            background: '#f44336',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
          }}
        >
          ⏹ Stop
        </button>
      </div>

      <div style={{ display: 'flex', gap: '4px', height: '200px', alignItems: 'flex-end' }}>
        {bars.map((height, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              background: `hsl(${i * 20}, 70%, 50%)`,
              height: `${height * 100}%`,
              transition: 'height 0.05s',
              borderRadius: '4px 4px 0 0',
            }}
          />
        ))}
      </div>
    </div>
  );
}
