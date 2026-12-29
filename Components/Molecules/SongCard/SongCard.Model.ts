export interface ISongCardProps {
  title: string;
  artist: string;
  image: string;
  showTopHeartIcon?: boolean;
  onHeartClick?: React.MouseEventHandler<HTMLButtonElement>;
  onPlaySong?: () => void;
  onPauseSong?: () => void;
}
