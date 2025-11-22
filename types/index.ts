export interface VideoClip {
  id: string;
  name: string;
  url: string;
  type: 'hook' | 'lead' | 'body';
  duration?: number;
  thumbnail?: string;
}

export interface VideoCombination {
  id: string;
  hook: VideoClip;
  lead: VideoClip;
  body: VideoClip;
  sequence: VideoClip[];
}