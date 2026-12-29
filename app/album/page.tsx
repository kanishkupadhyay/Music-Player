import AlbumCard from "@/Components/Molecules/AlbumCard/AlbumCard";

export default function page() {
  return (
    <>
      <h1>Album</h1>
      <AlbumCard
        title="Different World"
        artist="Alan Walker"
        cover={"https://i1.sndcdn.com/artworks-zMYJY7yihtuqUtKA-VhJyFw-t1080x1080.jpg"}
      />
    </>
  );
}
