
import React, { useRef } from 'react';

interface FileUploadProps {
  onFileChange: (file: File) => void;
  onTranscribe: () => void;
  isLoading: boolean;
  fileName?: string;
  isRecording: boolean;
  onStartRecord: () => void;
  onStopRecord: () => void;
}

const UploadIcon: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-6 w-6 mr-2"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
    />
  </svg>
);

const MicIcon: React.FC = () => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        className="h-5 w-5 mr-2" 
        viewBox="0 0 20 20" 
        fill="currentColor">
        <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8h-1a6 6 0 11-12 0H3a7.001 7.001 0 006 6.93V17H7v1h6v-1h-2v-2.07z" clipRule="evenodd" />
    </svg>
);

const StopIcon: React.FC = () => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        className="h-5 w-5 mr-2" 
        viewBox="0 0 20 20" 
        fill="currentColor">
        <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 000 2h6a1 1 0 100-2H7z" />
    </svg>
);


const FileUpload: React.FC<FileUploadProps> = ({ 
    onFileChange, 
    onTranscribe, 
    isLoading, 
    fileName,
    isRecording,
    onStartRecord,
    onStopRecord 
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onFileChange(file);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleRecordClick = () => {
    if (isRecording) {
      onStopRecord();
    } else {
      onStartRecord();
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        accept="audio/*"
        className="hidden"
      />
      <div className="flex-shrink-0 flex items-center space-x-2 w-full sm:w-auto">
        <button
          onClick={handleUploadClick}
          disabled={isLoading || isRecording}
          className="w-full sm:w-auto flex items-center justify-center px-4 py-2 bg-gray-700 text-gray-200 rounded-lg hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-teal-500 transition-colors duration-200 disabled:opacity-50"
        >
          <UploadIcon />
          Seleccionar
        </button>

        <button
          onClick={handleRecordClick}
          disabled={isLoading}
          className={`w-full sm:w-auto flex items-center justify-center px-4 py-2 rounded-lg transition-colors duration-200 disabled:opacity-50 ${
            isRecording 
              ? 'bg-red-600 hover:bg-red-700 text-white animate-pulse' 
              : 'bg-indigo-600 hover:bg-indigo-700 text-white'
          } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500`}
        >
          {isRecording ? <StopIcon/> : <MicIcon />}
          {isRecording ? 'Detener' : 'Grabar'}
        </button>
      </div>

      <div className="flex-grow w-full bg-gray-900 rounded-lg p-2 text-center sm:text-left">
        <span className="text-gray-400 italic truncate">
          {isRecording ? 'Grabando...' : (fileName || 'Ningún archivo seleccionado')}
        </span>
      </div>
      <button
        onClick={onTranscribe}
        disabled={!fileName || isLoading || isRecording}
        className="w-full sm:w-auto flex-shrink-0 px-6 py-2 bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold rounded-lg hover:from-teal-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-teal-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
      >
        {isLoading ? 'Procesando...' : 'Transcribir'}
      </button>
    </div>
  );
};

export default FileUpload;