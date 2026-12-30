import CreateArtistForm from "@/PageViews/CreateArtistForm/CreateArtistForm";
import { requireAdminPageAccess } from "@/backend/common/admin-page-auth";

export default async function page() {
  await requireAdminPageAccess();
  return (
    <CreateArtistForm/>
  );
}
