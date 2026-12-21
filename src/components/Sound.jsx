import { useEffect, useRef, useState } from 'react';

// Filtered noise with slow shifts in pitch and volume evokes wind on the ridge.
function createWind(context) {
  const noise = context.createBuffer(1, context.sampleRate * 6, context.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  const source = context.createBufferSource();
  source.buffer = noise;
  source.loop = true;
  const filter = context.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 390;
  filter.Q.value = 2;
  const gain = context.createGain();
  gain.gain.value = 0;
  gain.gain.linearRampToValueAtTime(0.16, context.currentTime + 1);
  const breeze = context.createOscillator();
  breeze.frequency.value = 0.085;
  const depth = context.createGain();
  depth.gain.value = 155;
  breeze.connect(depth).connect(filter.frequency);
  source.connect(filter).connect(gain).connect(context.destination);
  breeze.start();
  source.start();
}

export default function Sound() {
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => () => { audio.current?.close(); }, []);

  async function toggle() {
    try {
      if (!audio.current) {
        audio.current = new AudioContext();
        createWind(audio.current);
      }
      if (playing) await audio.current.suspend();
      else await audio.current.resume();
      setPlaying(audio.current.state === 'running');
    } catch {
      setFailed(true);
      audio.current?.close();
    }
  }
  return (
    <button className="sound" disabled={failed} aria-pressed={playing} onClick={toggle}>
      <span aria-hidden="true" className="wave"><i /><i /><i /><i /><i /><i /><i /></span>
      {failed ? 'Audio unavailable' : playing ? 'Sound on' : 'Sound off'}
    </button>
  );
}
