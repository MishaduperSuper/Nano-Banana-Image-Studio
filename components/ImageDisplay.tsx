import React, { useState, useEffect } from 'react';
import Spinner from './Spinner';
import { AppMode, UploadedImage } from '../types';

const DownloadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);

const AddIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
    </svg>
);


interface ImageDisplayProps {
  resultImages: string[] | null;
  uploadedImage: UploadedImage | null;
  isLoading: boolean;
  mode: AppMode;
  onDownload: (imageData: string) => void;
  onAddToGallery: (imageData: string) => void;
}

const ImageDisplay: React.FC<ImageDisplayProps> = ({
  resultImages,
  uploadedImage,
  isLoading,
  mode,
  onDownload,
  onAddToGallery,
}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    // Reset to the first image whenever a new set of images is generated
    setSelectedIndex(0);
  }, [resultImages]);

  const currentResultImage = resultImages ? resultImages[selectedIndex] : null;

  const displaySrc = currentResultImage ? `data:image/png;base64,${currentResultImage}` : 
                     (mode === AppMode.Edit && uploadedImage) ? `data:${uploadedImage.mimeType};base64,${uploadedImage.data}` : null;

  return (
    <div className="bg-slate-800 p-4 rounded-lg shadow-lg flex flex-col justify-center items-center aspect-square relative overflow-hidden">
      {isLoading ? (
        <div className="flex flex-col items-center gap-4 text-slate-400">
          <Spinner />
          <p>Generating your masterpiece...</p>
        </div>
      ) : displaySrc ? (
        <>
          <img src={displaySrc} alt="Generated content" className="object-contain w-full h-full rounded-md" />
          {currentResultImage && (
             <div className="absolute bottom-4 flex flex-col items-center gap-3 w-full px-4">
                {resultImages && resultImages.length > 1 && (
                    <div className="flex justify-center gap-2 bg-slate-900/60 p-2 rounded-lg backdrop-blur-sm">
                        {resultImages.map((img, index) => (
                            <img
                                key={index}
                                src={`data:image/png;base64,${img}`}
                                alt={`Variation ${index + 1}`}
                                onClick={() => setSelectedIndex(index)}
                                className={`w-14 h-14 object-cover rounded-md cursor-pointer border-2 transition-all duration-200 ${
                                    selectedIndex === index ? 'border-cyan-400 scale-105' : 'border-transparent hover:border-slate-500'
                                }`}
                                aria-label={`Select variation ${index + 1}`}
                            />
                        ))}
                    </div>
                )}
                <div className="flex gap-4">
                    <button onClick={() => onDownload(currentResultImage)} className="flex items-center bg-slate-900/80 hover:bg-slate-700/80 text-white font-semibold py-2 px-4 rounded-lg transition-colors shadow-lg backdrop-blur-sm">
                       <DownloadIcon /> Download
                    </button>
                    <button onClick={() => onAddToGallery(currentResultImage)} className="flex items-center bg-cyan-500/80 hover:bg-cyan-600/80 text-white font-semibold py-2 px-4 rounded-lg transition-colors shadow-lg backdrop-blur-sm">
                        <AddIcon /> Add to Gallery
                    </button>
                </div>
            </div>
          )}
        </>
      ) : (
        <div className="text-center text-slate-500">
          <p className="text-lg font-semibold">Your image will appear here</p>
          <p className="text-sm">
            {mode === AppMode.Generate 
              ? "Write a prompt and click 'Generate'" 
              : "Upload an image and describe your edit"}
          </p>
        </div>
      )}
    </div>
  );
};

export default ImageDisplay;
