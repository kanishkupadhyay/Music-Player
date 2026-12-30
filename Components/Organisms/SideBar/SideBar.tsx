"use client";

import ProfileCard from "@/Components/Molecules/ProfileCard/ProfileCard";
import IconWithLink from "@/Components/Atoms/IconWithLink/IconWithLink";
import { usePathname } from "next/navigation";
import { getPublicLinks, getUserLinks } from "./SideBar.Data";
import { IIconWithLinkProps } from "@/Components/Atoms/IconWithLink/IconWithLink.Model";
import Link from "next/link";
import { Music2, User } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import ToggleTheme from "@/Components/Molecules/ToggleTheme/ToggleTheme";
import ConfirmDialog from "@/Components/Molecules/ConfirmDialog/ConfirmDialog";
import { logout } from "@/store/slice/auth-slice";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const SideBar: React.FC<Props> = ({ isOpen, onClose }) => {
  const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState(false);
  const state = useSelector((state: any) => state.auth);
  const dispatch = useDispatch();
  const router = useRouter();

  const pathname = usePathname();
  const firstRoute = pathname?.split("/")[1];

  const publicLinks = getPublicLinks(firstRoute ?? "");
  const userLinks = getUserLinks(firstRoute ?? "", state?.user?.isAdmin === true);

  // Close sidebar automatically on route change (mobile)
  useEffect(() => {
    if (isOpen) {
      onClose();
    }
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userInfo");
    dispatch(logout());
    router.push("/");
    onClose();
  };

  const renderLinks = (links: IIconWithLinkProps[]) =>
    links.map((item, index) => (
      <IconWithLink
        key={`${item.text}-${index}`}
        icon={item.icon}
        isSelected={item.isSelected}
        text={item.text}
        url={item.url}
      />
    ));

  return (
    <>
      {/* Overlay (mobile only) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          page-container fixed top-0 left-0 h-full w-full bg-white z-50
          transform transition-transform duration-300 ease-in-out
          md:static md:translate-x-0 md:w-[250px] overflow-auto
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Close button (mobile only) */}
        <div className="flex sticky top-0 justify-end p-4 md:hidden">
          <button onClick={onClose} className="text-xl hover:text-[#ff0b25]">
            ✕
          </button>
        </div>

        <Link
          href="/"
          aria-label="KanishkMusic home"
          className="flex items-center gap-2 px-5 py-4 text-base font-semibold tracking-tight text-gray-900"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ff0b25] text-white shadow-[0_8px_24px_rgba(255,11,37,0.25)]">
            <Music2 size={16} strokeWidth={2.5} />
          </span>
          <span>
            Kanishk<span className="text-[#ff0b25]">Music</span>
          </span>
        </Link>

        {/* Profile + Actions */}
        <div className="px-5 py-4 border-b border-gray-200">
          {state.authToken ? (
            <>
              <ProfileCard
                image={state?.user?.imageUrl ?? ""}
                name={`${state?.user?.firstName} ${state?.user?.lastName}`.trim()}
                email={state?.user?.email}
              />

              <button
                onClick={() => setIsLogoutDialogOpen(true)}
                className="mt-1 mb-2 w-full rounded-md bg-red-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-red-600"
              >
                Logout
              </button>

              {/* Mobile only theme toggle */}
              {isOpen && (
                <div className="mt-4 flex flex-col items-center justify-center gap-3 md:hidden">
                  <ToggleTheme />
                </div>
              )}
            </>
          ) : (
            <Link
              href="/login"
              className="flex items-center gap-3 px-3 py-2 hover:bg-gray-100 rounded"
            >
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200">
                <User size={22} className="text-gray-600" />
              </div>
              <span className="font-medium text-gray-700">Login</span>
            </Link>
          )}
        </div>

        {/* Links */}
        <div className="my-3">{renderLinks(publicLinks)}</div>

        {state.authToken && (
          <>
            <h5 className="uppercase px-5 text-[#a7abad]">My music</h5>
            <div className="my-3">{renderLinks(userLinks)}</div>
          </>
        )}
      </aside>
      {isLogoutDialogOpen && (
        <ConfirmDialog
          title="Log out?"
          message="Do you really want to log out?"
          onCancel={() => setIsLogoutDialogOpen(false)}
          onConfirm={handleLogout}
        />
      )}
    </>
  );
};

export default SideBar;
