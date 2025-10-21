
import React from 'react';

interface TranscriptionDisplayProps {
  transcription: string;
}

const TranscriptionDisplay: React.FC<TranscriptionDisplayProps> = ({ transcription }) => {
  return (
    <div>
        <label htmlFor="transcription-output" className="block text-sm font-medium text-gray-400 mb-2">
            Transcripción Resultante:
        </label>
        <div 
            id="transcription-output"
            className="w-full min-h-[200px] p-4 bg-gray-900 rounded-lg border border-gray-700 focus:ring-teal-500 focus:border-teal-500 text-gray-300 whitespace-pre-wrap transition-all duration-300"
        >
            {transcription || (
                <span className="text-gray-500">
                    La transcripción aparecerá aquí una vez que proceses un archivo de audio.
                </span>
            )}
        </div>
    </div>
  );
};

export default TranscriptionDisplay;
