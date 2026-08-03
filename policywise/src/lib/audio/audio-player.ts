const AUDIO_SAMPLE_RATE = 24000; // Match the agent's output sample rate


export async function startAudioPlayerWorklet(): Promise<[AudioWorkletNode, AudioContext]> {
  // Create an AudioContext with the correct sample rate
  const audioContext = new AudioContext({ sampleRate: AUDIO_SAMPLE_RATE });

  // Load the processor worklet
  await audioContext.audioWorklet.addModule('/worklets/pcm-player-processor.worklet.js');
  
  // Create the AudioWorkletNode
  const playerNode = new AudioWorkletNode(audioContext, 'pcm-player-processor');

  // Connect the player to the speakers
  playerNode.connect(audioContext.destination);

  console.log(`[AudioPlayer] Player started with sample rate ${audioContext.sampleRate}Hz.`);
  return [playerNode, audioContext];
}

export function sendPCMToPlayerNode(base64Data: string, playerNode: AudioWorkletNode) {
  try {
    const binaryString = atob(base64Data);
    const len = binaryString.length;
    const uint8Buffer = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      uint8Buffer[i] = binaryString.charCodeAt(i);
    }

    const dataView = new DataView(uint8Buffer.buffer);
    const numSamples = len / 2;
    const float32Samples = new Float32Array(numSamples);

    let hasNonZeroData = false; // Add a flag for debugging

    for (let i = 0; i < numSamples; i++) {
      const int16Sample = dataView.getInt16(i * 2, true);
      float32Samples[i] = int16Sample / 32767.0; // Use 32767 for normalization

      // Check if we have actual audio data or just silence
      if (Math.abs(float32Samples[i]) > 0.001) {
        hasNonZeroData = true;
      }
    }

    if (hasNonZeroData) {
      // Log the first few samples to see what they look like
      console.log(`[AudioPlayer] Playing ${numSamples} samples. First 5:`, float32Samples.slice(0, 5));
    } else {
      console.warn('[AudioPlayer] Received a buffer of complete silence.');
    }

    // Post the samples to the worklet for playback
    playerNode.port.postMessage({ type: 'push', samples: float32Samples });

  } catch (err) {
    console.error('[audio-player] Failed to decode/send PCM:', err);
  }
}