
import React, { useState, useCallback } from 'react';
import { transcribeAudio } from './services/geminiService';
import { fileToBase64 } from './utils/fileUtils';
import FileUpload from './components/FileUpload';
import TranscriptionDisplay from './components/TranscriptionDisplay';
import DownloadButton from './components/DownloadButton';
import Spinner from './components/Spinner';

const App: React.FC = () => {
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [transcription, setTranscription] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (file: File | null) => {
    setAudioFile(file);
    setTranscription('');
    setError(null);
  };

  const handleTranscription = useCallback(async () => {
    if (!audioFile) {
      setError('Por favor, selecciona un archivo de audio primero.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setTranscription('');

    try {
      const mimeType = audioFile.type;
      const base64Audio = await fileToBase64(audioFile);
      const result = await transcribeAudio(base64Audio, mimeType);
      setTranscription(result);
    } catch (err) {
      console.error('Transcription error:', err);
      setError('Ocurrió un error al transcribir el audio. Por favor, inténtalo de nuevo.');
    } finally {
      setIsLoading(false);
    }
  }, [audioFile]);

  const getCleanFileName = () => {
    if (!audioFile) return 'transcripcion.txt';
    const nameWithoutExtension = audioFile.name.split('.').slice(0, -1).join('.');
    return `${nameWithoutExtension}_transcripcion.txt`;
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-3xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500">
            Transcriptor de Audio
          </h1>
          <p className="mt-2 text-lg text-gray-400">
            Convierte tus grabaciones a texto en español con el poder de Gemini.
          </p>
        </header>

        <main className="bg-gray-800 rounded-xl shadow-2xl p-6 sm:p-8 space-y-6">
          <FileUpload
            onFileChange={handleFileChange}
            onTranscribe={handleTranscription}
            isLoading={isLoading}
            fileName={audioFile?.name}
          />

          {error && (
            <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg relative" role="alert">
              <strong className="font-bold">Error: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          <div className="relative">
            {isLoading && (
              <div className="absolute inset-0 bg-gray-800/70 flex flex-col justify-center items-center rounded-lg z-10">
                <Spinner />
                <p className="mt-4 text-gray-300">Transcribiendo, por favor espera...</p>
              </div>
            )}
            <TranscriptionDisplay 
              transcription={transcription}
              onTranscriptionChange={setTranscription}
            />
          </div>

          <div className="flex justify-end pt-4">
            <DownloadButton text={transcription} fileName={getCleanFileName()} />
          </div>
        </main>
        
        <footer className="text-center mt-8 text-gray-500 text-sm">
          <p>Desarrollado con React, TypeScript, Tailwind CSS y la API de Gemini.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
