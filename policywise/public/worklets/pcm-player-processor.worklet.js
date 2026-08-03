class PCMPlayerProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    // A buffer that can hold ~5 seconds of audio at 24kHz.
    this.bufferSize = 24000 * 15; 
    this.audioBuffer = new Float32Array(this.bufferSize);
    
    // Pointers to manage the circular buffer.
    this.writePtr = 0;
    this.readPtr = 0;

    // Handle incoming audio data from the main thread.
    this.port.onmessage = (event) => {
      if (event.data.type === 'push' && event.data.samples) {
        this.push(event.data.samples);
      }
    };
  }

  push(samples) {
    for (let i = 0; i < samples.length; i++) {
      this.audioBuffer[this.writePtr] = samples[i];
      // Wrap the pointer around if it reaches the end of the buffer.
      this.writePtr = (this.writePtr + 1) % this.bufferSize;
      if (this.writePtr === this.readPtr) {
        this.readPtr = (this.readPtr + 1) % this.bufferSize;
      }
    }
  }
  process(_inputs, outputs) {
    const outputChannel = outputs[0][0];

    for (let i = 0; i < outputChannel.length; i++) {
      // If there is data to play, play it.
      if (this.readPtr !== this.writePtr) {
        outputChannel[i] = this.audioBuffer[this.readPtr];
        this.readPtr = (this.readPtr + 1) % this.bufferSize;
      } else {
        // Otherwise, play silence.
        outputChannel[i] = 0;
      }
    }
    // Return true to keep the processor alive.
    return true;
  }
}

registerProcessor('pcm-player-processor', PCMPlayerProcessor);