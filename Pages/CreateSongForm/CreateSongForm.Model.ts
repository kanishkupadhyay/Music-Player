export interface ICreateSongForm {
  title: string;
  artist: string;
  album: string;
  genre: string;
  audioUrl: File | null;
  coverImage: File | null;
  isTrending: boolean;
  isPopular: boolean;
  isActive: boolean;
}

export interface ICreateSongProps {
  artists: any[];
}
