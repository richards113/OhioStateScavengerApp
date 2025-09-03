import React, { useState, useRef, useCallback } from 'react';
import { Clue } from '../types';
import { verifyLandmark } from '../services/geminiService';
import CameraView from './CameraView';
import LoadingSpinner from './LoadingSpinner';

interface HuntScreenProps {
  clue: Clue;
  clueNumber: number;
  totalClues: number;
  onCorrectAnswer: () => void;
}

const HuntScreen: React.FC<HuntScreenProps> = ({ clue, clueNumber, totalClues, onCorrectAnswer }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  const [showFunFact, setShowFunFact] = useState(false);

  const cameraRef = useRef<{ captureFrame: () => string | null }>(null);

  const handleVerification = useCallback(async () => {
    if (!cameraRef.current) {
        setFeedback({ message: 'Camera not ready.', type: 'error' });
        return;
    }

    const imageDataUrl = cameraRef.current.captureFrame();
    if (!imageDataUrl) {
        setFeedback({ message: 'Could not capture image.', type: 'error' });
        return;
    }
    
    // Strip the prefix from the data URL
    const base64Image = imageDataUrl.split(',')[1];

    setIsLoading(true);
    setFeedback({ message: `Scanning for ${clue.landmarkName}...`, type: 'info' });

    const isCorrect = await verifyLandmark(base64Image, clue.landmarkName);
    
    setIsLoading(false);

    if (isCorrect) {
      setFeedback({ message: 'Correct! Well done, Buckeye!', type: 'success' });
      setShowFunFact(true);
      setTimeout(() => {
        setShowFunFact(false);
        setFeedback(null);
        onCorrectAnswer();
      }, 5000); // Show fun fact for 5 seconds before advancing
    } else {
      setFeedback({ message: "That doesn't look right. Try a different angle or location!", type: 'error' });
      setTimeout(() => setFeedback(null), 3000);
    }
  }, [clue.landmarkName, onCorrectAnswer]);

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="relative h-1/2">
        <CameraView ref={cameraRef} />
        <div className="absolute top-0 left-0 w-full bg-gradient-to-b from-black/50 to-transparent p-4">
            <h2 className="text-white text-lg font-bold drop-shadow-md">
                Clue {clueNumber} of {totalClues}
            </h2>
        </div>
        {isLoading && (
            <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-white">
                <LoadingSpinner />
                <p className="mt-4 text-lg font-semibold">{feedback?.message || 'Analyzing...'}</p>
            </div>
        )}
      </div>

      <div className="flex-1 flex flex-col justify-between p-6 bg-white rounded-t-2xl -mt-4 relative shadow-lg">
        <div>
            <p className="font-semibold text-osu-gray mb-2">THE RIDDLE:</p>
            <p className="text-xl text-gray-800 leading-snug">
                {clue.riddle}
            </p>
        </div>
        
        {feedback && !isLoading && (
            <div className={`p-3 my-4 rounded-lg text-center font-semibold text-white ${
                feedback.type === 'success' ? 'bg-green-500' :
                feedback.type === 'error' ? 'bg-osu-scarlet' : 'bg-blue-500'
            }`}>
                {feedback.message}
            </div>
        )}

        {showFunFact && (
            <div className="p-3 my-4 rounded-lg bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800">
                <p className="font-bold">Fun Fact!</p>
                <p>{clue.funFact}</p>
            </div>
        )}

        <button
            onClick={handleVerification}
            disabled={isLoading || showFunFact}
            className="w-full bg-osu-scarlet text-white font-bold py-4 px-8 rounded-lg shadow-md disabled:bg-gray-400 disabled:cursor-not-allowed hover:bg-red-700 transition-all duration-200 ease-in-out flex items-center justify-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          Scan Landmark
        </button>
      </div>
    </div>
  );
};

export default HuntScreen;