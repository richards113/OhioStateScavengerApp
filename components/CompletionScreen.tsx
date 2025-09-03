import React from 'react';

interface CompletionScreenProps {
  onRestart: () => void;
}

const CompletionScreen: React.FC<CompletionScreenProps> = ({ onRestart }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center bg-osu-scarlet p-8">
        <div className="transform scale-150 text-white mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        </div>
        <h1 className="text-4xl font-black text-white drop-shadow-md mb-4">Congratulations!</h1>
        <p className="text-xl text-white/90 max-w-sm mb-12">
            You've successfully completed the OSU AR Scavenger Hunt. You're a true Buckeye explorer!
        </p>
        <button
            onClick={onRestart}
            className="bg-white text-osu-scarlet font-bold text-xl py-4 px-12 rounded-full shadow-lg hover:bg-gray-200 transform hover:scale-105 transition-transform duration-200 ease-in-out"
        >
            Play Again
        </button>
    </div>
  );
};

export default CompletionScreen;