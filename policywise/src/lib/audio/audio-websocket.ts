export function setupAudioWebSocket(websocket: WebSocket) {
  let audioQueue: ArrayBuffer[] = [];
  const CHUNK_SIZE = 1024;

  function processQueue() {
    if (websocket.readyState !== websocket.OPEN) return;
    
    while (audioQueue.length > 0) {
      const audioData = audioQueue.shift()!;
      const base64String = arrayBufferToBase64(audioData);
      
      websocket.send(JSON.stringify({
        type: 'audio',
        data: base64String,
        sampleRate: 16000,
        timestamp: Date.now()
      }));
    }
  }

  function arrayBufferToBase64(buffer: ArrayBuffer) {
    let binary = '';
    const bytes = new Uint8Array(buffer);
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }

  return {
    sendAudio: (pcmData: ArrayBuffer) => {
      audioQueue.push(pcmData);
      processQueue();
    },
    flush: () => {
      audioQueue = [];
    }
  };
}