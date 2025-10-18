import React, { useState, useCallback } from 'react';
import { AppMode, GalleryImage, UploadedImage } from './types';
import Header from './components/Header';
import ControlPanel from './components/ControlPanel';
import ImageDisplay from './components/ImageDisplay';
import ImageGallery from './components/ImageGallery';
import { generateImage, editImage } from './services/geminiService';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.Generate);
  const [prompt, setPrompt] = useState<string>('');
  const [uploadedImage, setUploadedImage] = useState<UploadedImage | null>(null);
  const [resultImages, setResultImages] = useState<string[] | null>(null);
  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [numberOfVariations, setNumberOfVariations] = useState<number>(1);

  const fileToGenerativePart = async (file: File): Promise<UploadedImage> => {
    const base64EncodedDataPromise = new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
      reader.readAsDataURL(file);
    });
    return {
      data: await base64EncodedDataPromise,
      mimeType: file.type,
    };
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setResultImages(null); // Clear previous result when new file is uploaded
      const imagePart = await fileToGenerativePart(file);
      setUploadedImage(imagePart);
    }
  };

  const handleModeChange = (newMode: AppMode) => {
    setMode(newMode);
    setResultImages(null);
    setUploadedImage(null);
    setError(null);
  }

  const handleSubmit = useCallback(async () => {
    if (!prompt || isLoading) return;
    if (mode === AppMode.Edit && !uploadedImage) {
        setError("Please upload an image to edit.");
        return;
    }

    setIsLoading(true);
    setError(null);
    setResultImages(null);

    try {
      let newImages: string[];
      if (mode === AppMode.Generate) {
        newImages = await generateImage(prompt, numberOfVariations);
      } else if (uploadedImage) {
        const newImage = await editImage(prompt, uploadedImage.data, uploadedImage.mimeType);
        newImages = [newImage];
      } else {
        throw new Error("Invalid state for editing.");
      }
      setResultImages(newImages);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  }, [prompt, mode, uploadedImage, isLoading, numberOfVariations]);

  const handleDownload = (imageData: string) => {
    if (!imageData) return;
    const link = document.createElement('a');
    link.href = `data:image/png;base64,${imageData}`;
    link.download = `${prompt.slice(0, 20).replace(/\s/g, '_') || 'generated-image'}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleAddToGallery = (imageData: string) => {
    if (!imageData) return;
    const newGalleryImage: GalleryImage = {
      id: new Date().toISOString(),
      src: `data:image/png;base64,${imageData}`,
      prompt: prompt,
    };
    setGallery(prev => [newGalleryImage, ...prev]);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <ControlPanel
              mode={mode}
              prompt={prompt}
              isLoading={isLoading}
              numberOfVariations={numberOfVariations}
              onModeChange={handleModeChange}
              onPromptChange={setPrompt}
              onFileChange={handleFileChange}
              onSubmit={handleSubmit}
              onNumberOfVariationsChange={setNumberOfVariations}
            />
             {error && (
                <div className="mt-4 bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg" role="alert">
                    <strong className="font-bold">Error: </strong>
                    <span className="block sm:inline">{error}</span>
                </div>
            )}
          </div>
          <div className="md:col-span-1 lg:col-span-2">
            <ImageDisplay
              resultImages={resultImages}
              uploadedImage={uploadedImage}
              isLoading={isLoading}
              mode={mode}
              onDownload={handleDownload}
              onAddToGallery={handleAddToGallery}
            />
          </div>
          <div className="md:col-span-2 lg:col-span-3">
            <ImageGallery images={gallery} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
