'use client';
import { useRef, useState } from 'react';
import { VideoClip } from '../../types';
import { createVideoClip } from '../../lib/utils';
import { Upload, X, Video, Trash2, Cloud, Loader } from 'lucide-react';
import GoogleDrivePicker from './GoogleDrivePicker';

interface VideoUploadProps {
  title: string;
  type: 'hook' | 'lead' | 'body';
  clips: VideoClip[];
  setClips: (clips: VideoClip[]) => void;
  color: string;
  borderColor: string;
  icon?: React.ReactNode;
}

export default function VideoUpload({ 
  title, 
  type, 
  clips, 
  setClips, 
  color, 
  borderColor,
  icon 
}: VideoUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showGoogleDrive, setShowGoogleDrive] = useState(false);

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

  const handleGoogleDriveFiles = (newClips: VideoClip[]) => {
    setClips([...clips, ...newClips]);
    setShowGoogleDrive(false);
  };

  return (
    <div className={`p-6 rounded-2xl backdrop-blur-lg border-2 ${borderColor} ${color} transition-all hover:shadow-2xl hover:scale-[1.02]`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-white/20 rounded-lg">
            {icon}
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">{title}</h3>
            <p className="text-gray-300 text-sm">Upload your {title.toLowerCase()} videos</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {clips.length > 0 && (
            <button
              onClick={clearAll}
              className="p-2 text-red-300 hover:text-red-100 hover:bg-red-500/20 rounded-lg transition-colors"
              title="Clear all"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
          <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium text-white">
            {clips.length}
          </span>
        </div>
      </div>

      {/* Upload Area */}
      <div
        className={`border-2 border-dashed ${borderColor} rounded-xl p-8 text-center cursor-pointer transition-all hover:bg-white/5 hover:border-solid group mb-4`}
        onClick={() => fileInputRef.current?.click()}
      >
        <div className="flex flex-col items-center">
          <div className="p-4 bg-white/10 rounded-2xl mb-4 group-hover:scale-110 transition-transform">
            <Upload className="h-8 w-8 text-gray-300 group-hover:text-white" />
          </div>
          <p className="text-lg font-semibold text-white mb-2">Drop {title.toLowerCase()} videos here</p>
          <p className="text-gray-400 text-sm">or click to browse files</p>
          <p className="text-gray-500 text-xs mt-2">MP4, MOV, AVI files supported</p>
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

      {/* Google Drive Integration */}
      <div className="mb-4">
        {!showGoogleDrive ? (
          <button
            onClick={() => setShowGoogleDrive(true)}
            className="w-full py-3 px-4 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl text-white transition-all flex items-center justify-center space-x-2 group"
          >
            <Cloud className="h-5 w-5 group-hover:scale-110 transition-transform" />
            <span>Import from Google Drive</span>
          </button>
        ) : (
          <div className="border border-white/20 rounded-xl overflow-hidden">
            <div className="bg-white/10 p-3 flex items-center justify-between">
              <div className="flex items-center space-x-2 text-white">
                <Cloud className="h-4 w-4" />
                <span className="text-sm font-medium">Select from Google Drive</span>
              </div>
              <button
                onClick={() => setShowGoogleDrive(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-3 bg-white/5">
              <GoogleDrivePicker 
                onFilesSelected={handleGoogleDriveFiles}
                type={type}
              />
            </div>
          </div>
        )}
      </div>

      {/* Uploaded Files List */}
      {clips.length > 0 && (
        <div className="space-y-3">
          <h4 className="text-white font-semibold text-sm">Uploaded Files:</h4>
          <div className="max-h-60 overflow-y-auto space-y-2">
            {clips.map((clip) => (
              <div
                key={clip.id}
                className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors group"
              >
                <div className="flex items-center space-x-3 flex-1 min-w-0">
                  <Video className="h-4 w-4 text-blue-300 flex-shrink-0" />
                  <span className="text-white text-sm font-medium truncate">
                    {clip.name}
                  </span>
                </div>
                <button
                  onClick={() => removeClip(clip.id)}
                  className="p-1 text-gray-400 hover:text-red-300 transition-colors opacity-0 group-hover:opacity-100"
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