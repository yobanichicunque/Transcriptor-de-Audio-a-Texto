
import React, { useRef } from 'react';

interface FileUploadProps {
  onFileChange: (file: File) => void;
  onTranscribe: () => void;
  isLoading: boolean;
  fileName?: string;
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

const FileUpload: React.FC<FileUploadProps> = ({ onFileChange, onTranscribe, isLoading, fileName }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onFileChange(file);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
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
      <button
        onClick={handleButtonClick}
        disabled={isLoading}
        className="w-full sm:w-auto flex-shrink-0 flex items-center justify-center px-4 py-2 bg-gray-700 text-gray-200 rounded-lg hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-teal-500 transition-colors duration-200 disabled:opacity-50"
      >
        <UploadIcon />
        Seleccionar Audio
      </button>
      <div className="flex-grow w-full bg-gray-900 rounded-lg p-2 text-center sm:text-left">
        <span className="text-gray-400 italic truncate">
          {fileName || 'Ningún archivo seleccionado'}
        </span>
      </div>
      <button
        onClick={onTranscribe}
        disabled={!fileName || isLoading}
        className="w-full sm:w-auto flex-shrink-0 px-6 py-2 bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold rounded-lg hover:from-teal-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-teal-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
      >
        {isLoading ? 'Procesando...' : 'Transcribir'}
      </button>
    </div>
  );
};

export default FileUpload;
