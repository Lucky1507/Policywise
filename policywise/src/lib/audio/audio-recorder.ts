const AUDIO_SAMPLE_RATE = 24000; 

// Define the type for the callback function that will handle the audio data.
export type AudioRecorderHandler = (messageJSON: string) => void;

let micStream: MediaStream | null = null;

export async function startAudioRecorderWorklet(
  audioRecorderHandler: AudioRecorderHandler
): Promise<[AudioWorkletNode, AudioContext, MediaStream]> {
  // Create an AudioContext with the correct sample rate.
  const audioContext = new AudioContext({ sampleRate: AUDIO_SAMPLE_RATE });

  // Load the recorder processor worklet.
  await audioContext.audioWorklet.addModule('/worklets/pcm-recorder-processor.worklet.js');

  // Get microphone access with matching constraints.
  const constraints = { audio: { sampleRate: AUDIO_SAMPLE_RATE, channelCount: 1 } };
  micStream = await navigator.mediaDevices.getUserMedia(constraints);

  // Connect the microphone stream to the worklet.
  const source = audioContext.createMediaStreamSource(micStream);
  const audioRecorderNode = new AudioWorkletNode(audioContext, 'pcm-recorder-processor');
  source.connect(audioRecorderNode);

  // This is the core logic: handle messages coming FROM the worklet.
  audioRecorderNode.port.onmessage = (event: MessageEvent<Float32Array>) => {
    try {
      const float32Samples = event.data;
      // Convert the raw audio to the format the backend needs.
      const int16Buffer = convertFloat32ToPCM16(float32Samples);
      const base64PCM = arrayBufferToBase64(int16Buffer);
      
      // Create the JSON payload that the backend expects.
      const messagePayload = {
        mime_type: 'audio/pcm', // Matches your backend's check
        data: base64PCM
      };

      // Send the JSON string to the main thread (which sends it via WebSocket).
      audioRecorderHandler(JSON.stringify(messagePayload));

    } catch (err) {
      console.error('[AudioRecorder] Failed to process audio chunk:', err);
    }
  };

  console.log(`[AudioRecorder] Recorder started with sample rate ${audioContext.sampleRate}Hz.`);
  return [audioRecorderNode, audioContext, micStream];
}

/**
 * Stops all tracks on the current microphone stream to turn off the mic.
 */
export function stopMicrophone() {
  if (micStream) {
    micStream.getTracks().forEach(track => track.stop());
    micStream = null;
    console.log('[AudioRecorder] Microphone stopped.');
  }
}

/**
 * Helper: Converts a Float32Array from the Web Audio API to a 16-bit PCM ArrayBuffer.
 */
function convertFloat32ToPCM16(input: Float32Array): ArrayBuffer {
  const buffer = new ArrayBuffer(input.length * 2);
  const view = new DataView(buffer);
  for (let i = 0; i < input.length; i++) {
    const s = Math.max(-1, Math.min(1, input[i]));
    const val = s < 0 ? s * 0x8000 : s * 0x7FFF;
    view.setInt16(i * 2, val, true); // true for little-endian
  }
  return buffer;
}

/**
 * Helper: Converts an ArrayBuffer into a Base64 string for JSON transport.
 */
function arrayBufferToBase64(buffer: ArrayBuffer): string {
  let binary = '';
  const bytes = new Uint8Array(buffer);
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return window.btoa(binary);
}