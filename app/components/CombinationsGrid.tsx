'use client';
import { VideoCombination } from '../../types';
import { Play, Download } from 'lucide-react';
import VideoPreview from './VideoPreview';
import { useState } from 'react';

interface CombinationsGridProps {
  combinations: VideoCombination[];
}

export default function CombinationsGrid({ combinations }: CombinationsGridProps) {
  const [playingCombination, setPlayingCombination] = useState<string | null>(null);
  const [processingCombinations, setProcessingCombinations] = useState<Set<string>>(new Set());

  const downloadCombination = async (combination: VideoCombination, event: React.MouseEvent) => {
    setProcessingCombinations(prev => new Set(prev).add(combination.id));
    
    const button = event.currentTarget as HTMLButtonElement;
    const originalHTML = button.innerHTML;
    
    try {
      button.innerHTML = 'Processing...';
      button.disabled = true;
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      alert(`Download ready for: ${combination.hook.name} + ${combination.lead.name} + ${combination.body.name}`);
      
    } catch (error) {
      alert('Download failed. Please try again.');
    } finally {
      button.innerHTML = originalHTML;
      button.disabled = false;
      setProcessingCombinations(prev => {
        const newSet = new Set(prev);
        newSet.delete(combination.id);
        return newSet;
      });
    }
  };

  const playPreview = (combination: VideoCombination) => {
    if (playingCombination === combination.id) {
      setPlayingCombination(null);
    } else {
      setPlayingCombination(combination.id);
    }
  };

  return (
    <div className="bg-white">
      <h2 className="text-2xl font-light text-gray-900 mb-8 text-center">
        Generated Combinations
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {combinations.map((combination) => (
          <div
            key={combination.id}
            className="border border-gray-200 rounded-lg p-5 hover:shadow-sm transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium text-gray-900">Sequence {combination.id.slice(0, 6)}</h3>
              <div className="flex space-x-2">
                <button
                  onClick={() => playPreview(combination)}
                  className={`p-2 rounded transition-colors ${
                    playingCombination === combination.id
                      ? 'bg-gray-900 text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Play className="h-4 w-4" />
                </button>
                <button
                  onClick={(e) => downloadCombination(combination, e)}
                  className="p-2 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                >
                  <Download className="h-4 w-4" />
                </button>
              </div>
            </div>

            {playingCombination === combination.id ? (
              <div className="space-y-3 mb-4">
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Hook</label>
                  <VideoPreview clip={combination.hook} className="h-20" />
                </div>
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Lead</label>
                  <VideoPreview clip={combination.lead} className="h-20" />
                </div>
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Body</label>
                  <VideoPreview clip={combination.body} className="h-20" />
                </div>
              </div>
            ) : (
              <div className="bg-gray-100 rounded-lg h-32 mb-4 flex items-center justify-center">
                <div className="text-center">
                  <Play className="h-6 w-6 text-gray-400 mx-auto mb-1" />
                  <span className="text-gray-500 text-sm">Click play to preview</span>
                </div>
              </div>
            )}
            
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Hook:</span>
                <span className="font-medium">{combination.hook.name}</span>
              </div>
              <div className="flex justify-between">
                <span>Lead:</span>
                <span className="font-medium">{combination.lead.name}</span>
              </div>
              <div className="flex justify-between">
                <span>Body:</span>
                <span className="font-medium">{combination.body.name}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}