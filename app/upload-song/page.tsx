import CreateSongForm from "@/PageViews/CreateSongForm/CreateSongForm";
import { getArtistsList } from "@/services/Backend/artists-list";
import { requireAdminPageAccess } from "@/backend/common/admin-page-auth";

export const dynamic = "force-dynamic";

export default async function page() {
  await requireAdminPageAccess();
  const artistsData = await getArtistsList();
  const artistOptions = artistsData?.data?.map((artist) => ({
    id: artist.id,
    name: artist.name,
  }));

  return <CreateSongForm artists={artistOptions} />;
}
