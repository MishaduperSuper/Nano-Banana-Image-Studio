import React, { useRef } from 'react';
import { AppMode } from '../types';
import ActionButton from './ActionButton';

interface ControlPanelProps {
  mode: AppMode;
  prompt: string;
  isLoading: boolean;
  numberOfVariations: number;
  onModeChange: (mode: AppMode) => void;
  onPromptChange: (prompt: string) => void;
  onFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: () => void;
  onNumberOfVariationsChange: (value: number) => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  mode,
  prompt,
  isLoading,
  numberOfVariations,
  onModeChange,
  onPromptChange,
  onFileChange,
  onSubmit,
  onNumberOfVariationsChange,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="bg-slate-800 p-6 rounded-lg shadow-lg flex flex-col gap-6">
      <div>
        <div className="flex bg-slate-900 rounded-lg p-1">
          <button
            onClick={() => onModeChange(AppMode.Generate)}
            className={`w-1/2 py-2 rounded-md text-sm font-medium transition-colors ${mode === AppMode.Generate ? 'bg-cyan-500 text-white' : 'text-slate-300 hover:bg-slate-700'}`}
          >
            Generate
          </button>
          <button
            onClick={() => onModeChange(AppMode.Edit)}
            className={`w-1/2 py-2 rounded-md text-sm font-medium transition-colors ${mode === AppMode.Edit ? 'bg-violet-500 text-white' : 'text-slate-300 hover:bg-slate-700'}`}
          >
            Edit
          </button>
        </div>
      </div>
      
      <div>
        <label htmlFor="prompt" className="block text-sm font-medium text-slate-300 mb-2">Prompt</label>
        <textarea
          id="prompt"
          rows={4}
          value={prompt}
          onChange={(e) => onPromptChange(e.target.value)}
          placeholder={mode === AppMode.Generate ? "e.g., A photorealistic image of a cat wearing sunglasses..." : "e.g., Add a party hat to the cat..."}
          className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white placeholder-slate-500 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
          disabled={isLoading}
        />
      </div>

      {mode === AppMode.Generate && (
        <div>
            <label htmlFor="variations" className="block text-sm font-medium text-slate-300 mb-2">Number of Variations</label>
            <input
                type="number"
                id="variations"
                value={numberOfVariations}
                onChange={(e) => {
                    const value = parseInt(e.target.value, 10);
                    if (!isNaN(value) && value >= 1 && value <= 4) {
                        onNumberOfVariationsChange(value);
                    }
                }}
                min="1"
                max="4"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white placeholder-slate-500 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
                disabled={isLoading}
            />
        </div>
      )}

      {mode === AppMode.Edit && (
        <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Upload Image</label>
            <input
                type="file"
                ref={fileInputRef}
                onChange={onFileChange}
                accept="image/png, image/jpeg, image/webp"
                className="hidden"
                disabled={isLoading}
            />
            <button
                onClick={handleFileButtonClick}
                className="w-full text-center py-3 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm transition"
                disabled={isLoading}
            >
                Choose an image to edit...
            </button>
        </div>
      )}

      <ActionButton onClick={onSubmit} isLoading={isLoading}>
        {mode === AppMode.Generate ? 'Generate Image' : 'Edit Image'}
      </ActionButton>
    </div>
  );
};

export default ControlPanel;
