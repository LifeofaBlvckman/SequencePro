import { VideoClip } from '../types';

export const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9);
};

export const createVideoClip = (file: File, type: 'hook' | 'lead' | 'body'): VideoClip => {
  return {
    id: generateId(),
    name: file.name,
    url: URL.createObjectURL(file),
    type: type,
  };
};