'use client';
import { useRef, useState } from 'react';
import { VideoClip } from '../../types';
import { createVideoClip } from '../../lib/utils';
import { Upload, X, Video, Trash2 } from 'lucide-react';

interface VideoUploadProps {
  title: string;
  type: 'hook' | 'lead' | 'body';
  clips: VideoClip[];
  setClips: (clips: VideoClip[]) => void;
  color: string;
  borderColor: string;
}

export default function VideoUpload({ 
  title, 
  type, 
  clips, 
  setClips, 
  color, 
  borderColor
}: VideoUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    const newClips = Array.from(files).map(file => 
      createVideoClip(file, type)
    );

    setClips([...clips, ...newClips]);
    
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeClip = (id: string) => {
    setClips(clips.filter(clip => clip.id !== id));
  };

  const clearAll = () => {
    setClips([]);
  };

  return (
    <div className={`p-6 rounded-xl border ${borderColor} ${color}`}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-medium text-gray-900">{title}</h3>
          <p className="text-gray-500 text-sm mt-1">Upload {title.toLowerCase()} videos</p>
        </div>
        <div className="flex items-center space-x-2">
          {clips.length > 0 && (
            <button
              onClick={clearAll}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              title="Clear all"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
          <span className="px-3 py-1 bg-gray-100 rounded-full text-sm font-medium text-gray-700">
            {clips.length}
          </span>
        </div>
      </div>

      {/* Upload Area */}
      <div
        className={`border-2 border-dashed ${borderColor} rounded-lg p-8 text-center cursor-pointer transition-all hover:bg-gray-50 mb-4`}
        onClick={() => fileInputRef.current?.click()}
      >
        <div className="flex flex-col items-center">
          <Upload className="h-8 w-8 text-gray-400 mb-3" />
          <p className="text-base font-medium text-gray-900 mb-1">Add {title.toLowerCase()} videos</p>
          <p className="text-gray-500 text-sm">Click to browse files</p>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="video/*"
          onChange={handleFileUpload}
          className="hidden"
        />
      </div>

      {/* Uploaded Files List */}
      {clips.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-gray-700 font-medium text-sm mb-3">Uploaded files</h4>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {clips.map((clip) => (
              <div
                key={clip.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
              >
                <div className="flex items-center space-x-3 flex-1 min-w-0">
                  <Video className="h-4 w-4 text-gray-500 flex-shrink-0" />
                  <span className="text-gray-900 text-sm font-medium truncate">
                    {clip.name}
                  </span>
                </div>
                <button
                  onClick={() => removeClip(clip.id)}
                  className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}