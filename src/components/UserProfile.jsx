import React, { useState } from "react";
import { ChevronDown, LogOut, UserRound } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
// import { addEllipsis } from "@/constants/helpers";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Button } from "./ui/button";
import { ActionModal } from ".";
// import { logout as logoutImg } from "@/assets";
import { logout } from "@/services/state/authSlice";
import { useNavigate } from "react-router";

const UserProfile = () => {
  const [openActionModal, setOpenActionModal] = useState(false);
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  if (!user) return null;

  const navigate = useNavigate();

  // app gets reload on logout as it is using window.location.href = "/login";
  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <div className="flex items-center space-x-3 pl-4 border-l border-border-medium">
            <div className="w-8 h-8 bg-[#0D9488] rounded-full flex items-center justify-center">
              <UserRound size={16} color="#F8FAFC" strokeWidth={2} />
            </div>
            <div className="text-left hidden md:block">
              <p className="text-sm font-medium text-text-primary font-mono">
                {user.name}
              </p>
            </div>
            <ChevronDown size={16} strokeWidth={2} />
          </div>
        </DropdownMenuTrigger>

        <DropdownMenuContent>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => navigate("/orders")}
          >Orders</DropdownMenuItem>

          {user.role === "admin" && (
            <DropdownMenuItem
              onClick={() => navigate("/dashboard")}
            >Dashboard</DropdownMenuItem>
          )}

          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => setOpenActionModal(true)}
            className="text-[#EA6365] flex items-center gap-2"
          >
            <LogOut /> Logout
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <ActionModal
        openActionModal={openActionModal}
        setOpenActionModal={setOpenActionModal}
        title="Please confirm"
        locked={false}
      >
        <section className="flex flex-col items-center space-y-4">
          {/* <img src={logoutImg} alt="logout" height={280} width={300} /> */}
          <Button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 bg-[#EA6365] rounded-lg w-full"
          >
            <LogOut size={24} />
            Logout
          </Button>
        </section>
      </ActionModal>
    </>
  );
};

export default UserProfile;
