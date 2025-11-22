'use client';
import { VideoClip } from '../../types';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { useState, useRef } from 'react';

interface VideoPreviewProps {
  clip: VideoClip;
  className?: string;
}

export default function VideoPreview({ clip, className = '' }: VideoPreviewProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className={`relative bg-black rounded-lg overflow-hidden ${className}`}>
      <video
        ref={videoRef}
        src={clip.url}
        className="w-full h-full object-cover"
        onEnded={() => setIsPlaying(false)}
        muted={isMuted}
      />
      
      {/* Controls Overlay */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
        <div className="flex items-center justify-between">
          <button
            onClick={togglePlay}
            className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4 text-white" />
            ) : (
              <Play className="h-4 w-4 text-white" />
            )}
          </button>
          
          <button
            onClick={toggleMute}
            className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4 text-white" />
            ) : (
              <Volume2 className="h-4 w-4 text-white" />
            )}
          </button>
        </div>
      </div>

      {/* Video Name */}
      <div className="absolute top-2 left-2 right-2">
        <span className="text-xs text-white bg-black/50 px-2 py-1 rounded truncate block">
          {clip.name}
        </span>
      </div>
    </div>
  );
}