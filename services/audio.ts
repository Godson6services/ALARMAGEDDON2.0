// Fix: Replaced incorrect database service copy with a proper audio service implementation to resolve multiple module and type errors.
import { SOUNDS } from '../constants';

// For user-uploaded sounds
let customAudioElement: HTMLAudioElement | null = null;
// For programmatically generated sounds
let audioContext: AudioContext | null = null;
let oscillator: OscillatorNode | null = null;
let gainNode: GainNode | null = null;
let audioLoopInterval: ReturnType<typeof setInterval> | null = null;

let vibrationInterval: ReturnType<typeof setInterval> | null = null;

const getAudioContext = () => {
  if (!audioContext) {
    try {
      audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    } catch (e) {
      console.error("Web Audio API is not supported in this browser.", e);
    }
  }
  return audioContext;
};


const stopVibration = () => {
  if (vibrationInterval) {
    clearInterval(vibrationInterval);
    vibrationInterval = null;
  }
  if ('vibrate' in navigator) {
    navigator.vibrate(0);
  }
};

export const stopAlarmSound = () => {
  // Stop custom audio element if it's playing
  if (customAudioElement) {
    customAudioElement.pause();
    customAudioElement.currentTime = 0;
    customAudioElement = null;
  }

  // Stop generated sound if it's playing
  if (audioLoopInterval) {
    clearInterval(audioLoopInterval);
    audioLoopInterval = null;
  }
  if (oscillator) {
    try {
      oscillator.stop();
      oscillator.disconnect();
    } catch (e) {
      // Ignore errors if stop was already called
    }
    oscillator = null;
  }
  if (gainNode) {
    gainNode.disconnect();
    gainNode = null;
  }
  
  stopVibration();
};

const playGeneratedSound = (sound: string, loop: boolean) => {
    const ctx = getAudioContext();
    if (!ctx) return;
    
    // The AudioContext may be in a suspended state, especially on first load.
    if (ctx.state === 'suspended') {
        ctx.resume();
    }

    const playTone = () => {
        if (oscillator) { // Clean up previous oscillator if it exists from a previous pulse
             try { oscillator.stop(); oscillator.disconnect(); } catch(e){}
        }
        if (gainNode) {
             gainNode.disconnect();
        }

        oscillator = ctx.createOscillator();
        gainNode = ctx.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);
        gainNode.gain.setValueAtTime(0.3, ctx.currentTime); // Lower volume

        // Define different tones for each sound
        switch (sound) {
            case "Wake Pulse":
                oscillator.type = 'square';
                oscillator.frequency.setValueAtTime(440, ctx.currentTime);
                break;
            case "Steel Rise":
                oscillator.type = 'sawtooth';
                oscillator.frequency.setValueAtTime(300, ctx.currentTime);
                oscillator.frequency.linearRampToValueAtTime(1200, ctx.currentTime + 0.5);
                break;
            case "Echo Blade":
                oscillator.type = 'triangle';
                oscillator.frequency.setValueAtTime(800, ctx.currentTime);
                 setTimeout(() => {
                    const secondOsc = ctx.createOscillator();
                    secondOsc.type = 'triangle';
                    secondOsc.frequency.setValueAtTime(1200, ctx.currentTime);
                    secondOsc.connect(gainNode);
                    secondOsc.start();
                    secondOsc.stop(ctx.currentTime + 0.2);
                }, 150);
                break;
            case "Neural Dawn":
                oscillator.type = 'sine';
                oscillator.frequency.setValueAtTime(1500 + Math.random() * 500, ctx.currentTime);
                break;
            case "Power Rise":
                oscillator.type = 'sawtooth';
                oscillator.frequency.setValueAtTime(100, ctx.currentTime);
                gainNode.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 0.5);
                break;
            default:
                oscillator.type = 'sine';
                oscillator.frequency.setValueAtTime(880, ctx.currentTime);
                break;
        }
        
        oscillator.start();
        // Stop the tone after a short duration to create a "pulse" or distinct sound event
        oscillator.stop(ctx.currentTime + 0.5);
    };
    
    playTone(); // Play immediately
    if (loop) {
        audioLoopInterval = setInterval(playTone, 1000); // Repeat every second
    }
};


export const playAlarmSound = (
  sound: string, 
  options: { loop?: boolean; vibrate?: boolean } = { loop: true, vibrate: true }
) => {
  stopAlarmSound(); // Stop any existing sound

  // Handle custom uploaded sounds which are base64 data URLs
  if (sound.startsWith('data:audio/')) {
    customAudioElement = new Audio(sound);
    customAudioElement.loop = options.loop ?? true;
    customAudioElement.play().catch(e => console.error("Error playing custom audio:", e));
  } 
  // Handle built-in sounds by generating them
  else if (SOUNDS.includes(sound)) {
    playGeneratedSound(sound, options.loop ?? true);
  } else {
    console.error(`Unknown sound specified: ${sound}`);
    // Fallback to a default generated sound
    playGeneratedSound(SOUNDS[0], options.loop ?? true);
  }

  if (options.vibrate && 'vibrate' in navigator) {
    stopVibration(); // Clear any existing vibration
    // Vibrate for 1s, pause for 1s, repeat
    navigator.vibrate(1000); // Vibrate immediately
    vibrationInterval = setInterval(() => {
        navigator.vibrate(1000);
    }, 2000);
  }
};
