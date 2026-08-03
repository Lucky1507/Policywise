// src/app/components/ConnectionWidget.tsx

"use client"; // This component now uses state, so it needs to be a client component

import { useState } from 'react';
import { AudioLines, CaseSensitive } from 'lucide-react';
import ChatInterface from './ChatInterface'; // Import the new chat UI

type ConnectionWidgetProps = {
  onClose: () => void;
};

const ConnectionWidget = ({ onClose }: ConnectionWidgetProps) => {
  // State to manage which view is active: 'selection' or 'chat'
  const [view, setView] = useState<'selection' | 'chat'>('selection');

  return (
    <div
      className="bg-white rounded-[10px] shadow-xl relative"
      // Use dimensions for the chat interface, which is larger
      style={{ width: '453.62994384765625px', height: '692px' }}
      onClick={(e) => e.stopPropagation()}
    >
      {view === 'selection' ? (
        // -- SELECTION VIEW --
        <div className="w-full h-full flex flex-col items-center justify-center p-8 space-y-6">
           <button onClick={onClose} className="cursor-pointer absolute top-2 right-2 text-gray-400 hover:text-gray-600" aria-label="Close">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
           </button>
          <h2 className="text-2xl font-semibold text-gray-800 text-center max-w-xs">
            How would you like to connect with an agent
          </h2>
          <div className="w-full max-w-sm space-y-4">
            <button className="cursor-pointer w-full flex items-center justify-center gap-x-3 py-3 px-6 rounded-full bg-[#1E3A8A] text-white font-semibold hover:bg-blue-800">
              <AudioLines size={24} />
              <span>Voice Chat</span>
            </button>
            {/* When this button is clicked, change the view to 'chat' */}
            <button
              onClick={() => setView('chat')}
              className="cursor-pointer w-full flex items-center justify-center gap-x-3 py-3 px-6 rounded-full bg-white text-[#1E3A8A] border-2 border-[#1E3A8A] font-semibold hover:bg-gray-100"
            >
              <CaseSensitive size={24} />
              <span>Text Chat</span>
            </button>
          </div>
        </div>
      ) : (
        // -- CHAT VIEW --
        <ChatInterface onClose={onClose} />
      )}
    </div>
  );
};

export default ConnectionWidget;