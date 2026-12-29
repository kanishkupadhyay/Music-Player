export interface ITrackRowProps {
  index: number;
  title: string;
  artist: string;
  duration: string;
  cover: string;
  audioUrl?: string;
  liked?: boolean;
  onHeartClicked?: () => void;
  likesCount?: number;
}
