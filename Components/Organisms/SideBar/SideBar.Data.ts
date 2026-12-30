import { Icons } from "@/Common/Icons";
import { Routes } from "@/Common/Routes";
import { IIconWithLinkProps } from "@/Components/Atoms/IconWithLink/IconWithLink.Model";

export const getPublicLinks = (firstRoute: string): IIconWithLinkProps[] => [
  {
    icon: Icons.Home,
    text: "Home",
    url: "/",
    isSelected: firstRoute === Routes.Home,
  },
  {
    icon: Icons.Browse,
    text: "Browse",
    url: "/browse",
    isSelected: firstRoute === Routes.Browse,
  },
  {
    icon: Icons.Album,
    text: "Album",
    url: "/album",
    isSelected: firstRoute === Routes.Album,
  },
  {
    icon: Icons.Artists,
    text: "Artists",
    url: "/artists",
    isSelected: firstRoute === Routes.Artists,
  },
];

export const getUserLinks = (
  firstRoute: string,
  isAdmin = false,
): IIconWithLinkProps[] =>
  [
    {
      icon: Icons.RecentlyPlayed,
      text: "Recently Played",
      url: "/recently-played",
      isSelected: firstRoute === Routes.RecentlyPlayed,
    },
    {
      icon: Icons.File,
      text: "Liked Songs",
      url: "/liked-songs",
      isSelected: firstRoute === Routes.LikedSongs,
    },
    {
      icon: Icons.Artist,
      text: "Create Artist",
      url: "/create-artist",
      isProtected: true,
      isSelected: firstRoute === Routes.CreateArtist,
    },
    {
      icon: Icons.Upload,
      text: "Upload Song",
      url: "/upload-song",
      isProtected: true,
      isSelected: firstRoute === Routes.UploadSong,
    },
  ].filter((link) => !link.isProtected || isAdmin);
