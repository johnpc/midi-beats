import { useState, useEffect, useRef } from 'react';
import { initStrudel, note, stack, hush, samples, s } from '@strudel/web';

initStrudel({
  prebake: () => {
    samples('github:tidalcycles/Dirt-Samples');
    samples({
      rambling: '/samples/rambling.mp3',
      vinyl: '/samples/vinyl.mp3',
      rain: '/samples/rain.mp3',
    });
  },
});

export default function App() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rainRef = useRef<HTMLAudioElement | null>(null);
  const vinylRef = useRef<HTMLAudioElement | null>(null);

  const startMusic = () => {
    // Play rambling with HTML5 audio (no loop)
    if (!audioRef.current) {
      audioRef.current = new Audio('/samples/rambling.mp3');
      audioRef.current.volume = 1;
      audioRef.current.loop = false;
    }
    audioRef.current.play();

    // Start vinyl with looping
    if (!vinylRef.current) {
      vinylRef.current = new Audio('/samples/vinyl.mp3');
      vinylRef.current.volume = 0.7;
      vinylRef.current.loop = true;
    }
    vinylRef.current.play();

    // Start rain with looping
    if (!rainRef.current) {
      rainRef.current = new Audio('/samples/rain.mp3');
      rainRef.current.volume = 0.4;
      rainRef.current.loop = true;
    }
    rainRef.current.play();

    // Wait 8 seconds before starting main theme
    setTimeout(() => {
      stack(
        // warm pad - gentle harmonic foundation
        note('<[g3,bb3,d4] [f3,a3,c4] [eb3,g3,bb3] [f3,a3,c4]>')
          .sound('sawtooth')
          .lpf(800)
          .gain(0.3)
          .slow(2)
          .room(0.4)
          .every(8, () =>
            // bridge - lifts to major
            note('<[bb3,d4,f4] [c4,e4,g4] [d4,f4,a4] [c4,e4,g4]>')
              .sound('sawtooth')
              .lpf(1200)
              .gain(0.35)
              .slow(2)
              .room(0.5)
          ),

        // bass - steady earth beneath
        note('g2 ~ f2 ~ eb2 ~ f2 ~')
          .sound('sine')
          .lpf(300)
          .gain(0.4)
          .slow(2)
          .every(8, () =>
            // bridge bass - walks up
            note('bb2 ~ c3 ~ d3 ~ c3 ~').sound('sine').lpf(300).gain(0.45).slow(2)
          ),

        // soft pulse - like distant heartbeat
        s('bd ~ ~ ~ bd ~ ~ ~')
          .gain(0.25)
          .lpf(200)
          .every(8, () =>
            // bridge - adds snare
            s('bd ~ sd ~ bd ~ sd ~').gain(0.3).lpf(250)
          ),

        // shimmer - occasional sparkle
        note('g5 ~ ~ bb5 ~ ~ d6 ~')
          .sound('sine')
          .gain(0.2)
          .delay(0.3)
          .every(8, () =>
            // bridge - more frequent sparkle
            note('bb5 ~ d6 ~ f6 ~ d6 ~').sound('sine').gain(0.25).delay(0.4)
          )
      )
        .cpm(75)
        .play();
    }, 8000);

    setPlaying(true);
  };

  const stopMusic = () => {
    hush();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (vinylRef.current) {
      vinylRef.current.pause();
      vinylRef.current.currentTime = 0;
    }
    if (rainRef.current) {
      rainRef.current.pause();
      rainRef.current.currentTime = 0;
    }
    setPlaying(false);
  };

  useEffect(() => {
    return () => {
      hush();
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (vinylRef.current) {
        vinylRef.current.pause();
      }
      if (rainRef.current) {
        rainRef.current.pause();
      }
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
        <p style={{ color: '#888' }}>Visualization coming soon...</p>
      </div>
    </div>
  );
}
