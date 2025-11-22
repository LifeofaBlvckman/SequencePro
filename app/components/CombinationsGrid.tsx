'use client';
import { VideoCombination } from '../../types';
import { Play, Download, Video } from 'lucide-react';
import VideoPreview from './VideoPreview';
import { useState } from 'react';

interface CombinationsGridProps {
  combinations: VideoCombination[];
}

export default function CombinationsGrid({ combinations }: CombinationsGridProps) {
  const [playingCombination, setPlayingCombination] = useState<string | null>(null);
  const [processingCombinations, setProcessingCombinations] = useState<Set<string>>(new Set());

  const downloadCombination = async (combination: VideoCombination, event: React.MouseEvent) => {
    // Add to processing set
    setProcessingCombinations(prev => new Set(prev).add(combination.id));
    
    const button = event.currentTarget as HTMLButtonElement;
    const originalHTML = button.innerHTML;
    
    try {
      // Simulate video processing time (2-4 seconds)
      const processingTime = 2000 + Math.random() * 2000;
      
      // Show loading state
      button.innerHTML = `
        <div class="flex items-center justify-center">
          <div class="animate-spin h-4 w-4 border-2 border-green-600 border-t-transparent rounded-full mr-2"></div>
          <span class="text-xs">Processing...</span>
        </div>
      `;
      button.disabled = true;
      
      await new Promise(resolve => setTimeout(resolve, processingTime));
      
      // Simulate successful processing
      const mockVideoUrl = URL.createObjectURL(new Blob(['mock video content'], { type: 'video/mp4' }));
      
      // Create download
      const a = document.createElement('a');
      a.href = mockVideoUrl;
      a.download = `sequence-${combination.id}-${Date.now()}.mp4`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      
      // Clean up
      URL.revokeObjectURL(mockVideoUrl);
      
      // Show success message
      alert(`✅ Success! Combination "${combination.id}" processed and downloaded.\n\nIn production, this would combine:\n• ${combination.hook.name}\n• ${combination.lead.name}\n• ${combination.body.name}`);
      
    } catch (error) {
      alert('❌ Video processing failed. Please try again.');
    } finally {
      // Restore button
      button.innerHTML = originalHTML;
      button.disabled = false;
      
      // Remove from processing set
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

  const isProcessing = (combinationId: string) => {
    return processingCombinations.has(combinationId);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Generated Combinations ({combinations.length})
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {combinations.map((combination) => (
          <div
            key={combination.id}
            className="border rounded-lg p-4 hover:shadow-md transition-shadow bg-gray-50"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Sequence {combination.id.slice(0, 8)}</h3>
              <div className="flex space-x-2">
                <button
                  onClick={() => playPreview(combination)}
                  className={`p-2 rounded-full transition-colors ${
                    playingCombination === combination.id
                      ? 'bg-blue-600 text-white'
                      : 'text-blue-600 hover:bg-blue-50'
                  }`}
                  title={playingCombination === combination.id ? "Stop Preview" : "Play Preview"}
                >
                  <Play className="h-4 w-4" />
                </button>
                <button
                  onClick={(e) => downloadCombination(combination, e)}
                  disabled={isProcessing(combination.id)}
                  className={`p-2 rounded-full transition-colors ${
                    isProcessing(combination.id)
                      ? 'bg-gray-400 text-white cursor-not-allowed'
                      : 'text-green-600 hover:bg-green-50'
                  }`}
                  title={isProcessing(combination.id) ? "Processing..." : "Process & Download"}
                >
                  {isProcessing(combination.id) ? (
                    <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                  ) : (
                    <Download className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Video Previews */}
            {playingCombination === combination.id ? (
              <div className="space-y-3 mb-4">
                <div>
                  <label className="text-xs font-medium text-gray-500 mb-1 block">Hook</label>
                  <VideoPreview clip={combination.hook} className="h-20" />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500 mb-1 block">Lead</label>
                  <VideoPreview clip={combination.lead} className="h-20" />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500 mb-1 block">Body</label>
                  <VideoPreview clip={combination.body} className="h-20" />
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center bg-gray-200 rounded-lg h-32 mb-4">
                <Video className="h-8 w-8 text-gray-400" />
                <span className="text-sm text-gray-500 ml-2">Click play to preview</span>
              </div>
            )}
            
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Hook:</span>
                <span className="font-medium truncate max-w-[120px]">{combination.hook.name}</span>
              </div>
              <div className="flex justify-between">
                <span>Lead:</span>
                <span className="font-medium truncate max-w-[120px]">{combination.lead.name}</span>
              </div>
              <div className="flex justify-between">
                <span>Body:</span>
                <span className="font-medium truncate max-w-[120px]">{combination.body.name}</span>
              </div>
            </div>

            {/* Processing Status */}
            {isProcessing(combination.id) && (
              <div className="mt-3 p-2 bg-blue-50 rounded border border-blue-200">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-blue-700">Processing video...</span>
                  <div className="animate-spin h-3 w-3 border-2 border-blue-600 border-t-transparent rounded-full"></div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}