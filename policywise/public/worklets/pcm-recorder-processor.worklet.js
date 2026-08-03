// public/worklets/pcm-recorder-processor.worklet.js - REWRITTEN & COMPATIBLE

/**
 * This worklet receives a raw audio stream from the microphone and forwards it
 * in chunks to the main thread for processing and sending over the WebSocket.
 */
class PCMRecorderProcessor extends AudioWorkletProcessor {
  // The 'process' method is called for every 128 audio frames by default.
  // This is a good chunk size to send, so no complex buffering is needed here.
  process(inputs) {
    // inputs[0] is the first input, and inputs[0][0] is the first channel.
    const inputChannel = inputs[0]?.[0];

    // If there's no data, do nothing.
    if (!inputChannel) {
      return true;
    }

    // Post the raw Float32Array data to the main thread.
    // The second argument, [inputChannel.buffer], "transfers" the data
    // instead of copying it, which is more efficient.
    this.port.postMessage(inputChannel);
    
    // Return true to keep the processor running.
    return true;
  }
}

registerProcessor('pcm-recorder-processor', PCMRecorderProcessor);