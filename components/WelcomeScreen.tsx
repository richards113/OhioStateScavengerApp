import React from 'react';

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center bg-gray-100 p-8 relative overflow-hidden">
        <div 
            className="absolute inset-0 bg-cover bg-center opacity-20" 
            style={{backgroundImage: "url('https://picsum.photos/seed/campus/800/1200')"}}>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 to-gray-100/90"></div>
      
        <div className="relative z-10 flex flex-col items-center">
            <h1 className="text-5xl font-black text-osu-scarlet drop-shadow-sm mb-2">OSU AR</h1>
            <h2 className="text-3xl font-bold text-osu-gray mb-6">Scavenger Hunt</h2>
            <p className="text-lg text-osu-gray max-w-sm mb-12">
                Explore the iconic landmarks of The Ohio State University! Solve riddles and use your camera to prove you've found the spot.
            </p>
            <button
                onClick={onStart}
                className="bg-osu-scarlet text-white font-bold text-xl py-4 px-12 rounded-full shadow-lg hover:bg-red-700 transform hover:scale-105 transition-transform duration-200 ease-in-out"
            >
                Start the Hunt
            </button>
        </div>
        <footer className="absolute bottom-4 text-xs text-gray-500 z-10">
            Powered by Google Gemini
        </footer>
    </div>
  );
};

export default WelcomeScreen;