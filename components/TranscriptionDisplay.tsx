
import React from 'react';

interface TranscriptionDisplayProps {
  transcription: string;
  onTranscriptionChange: (newText: string) => void;
}

const TranscriptionDisplay: React.FC<TranscriptionDisplayProps> = ({ transcription, onTranscriptionChange }) => {
  return (
    <div>
      <label htmlFor="transcription-output" className="block text-sm font-medium text-gray-400 mb-2">
        Transcripción Resultante (Editable):
      </label>
      <textarea
        id="transcription-output"
        value={transcription}
        onChange={(e) => onTranscriptionChange(e.target.value)}
        disabled={!transcription && transcription !== ''}
        placeholder="La transcripción aparecerá aquí una vez que proceses un archivo de audio."
        className="w-full min-h-[200px] p-4 bg-gray-900 rounded-lg border border-gray-700 focus:ring-teal-500 focus:border-teal-500 text-gray-300 transition-all duration-300 disabled:text-gray-500 resize-y"
      />
    </div>
  );
};

export default TranscriptionDisplay;
