"use client";
import React from "react";
import Image from "next/image";
import Logo from "../../../../public/assets/FromLogo.png";
import DashboardIcon from "../../../../public/dashboard.svg";
import ProfileIcon from "../../../../public/profile.svg";
import ChatBoxIcon from "../../../../public/chatboxes.svg";
import ToDoListIcon from "../../../../public/todolist.svg";
import { redirect } from "next/navigation";
import { useSession } from "next-auth/react";

const NavigationList = [
  { name: "Dashboard", icon: DashboardIcon },
  { name: "Profile", icon: ProfileIcon },
  { name: "ChatBox", icon: ChatBoxIcon },
  { name: "To-Do List", icon: ToDoListIcon },
];


interface NavProps {
  setActiveSection: (section: string) => void;
}

const UserNavigation: React.FC<NavProps> = ({ setActiveSection }) => {
  const { data: session } = useSession();
  if (session?.user == null) {
    redirect("/login");
  }
  return (
    <div className="bg-gray-800 py-4 rounded-lg h-full">
      <nav className="w-full flex flex-col justify-between gap-4">
        <div className="flex flex-col items-center justify-center gap-3 mb-6">
          <Image
            src={session?.user.image || Logo}
            alt=""
            width={100}
            height={100}
            className="rounded-full"
          />
          <div className="flex flex-col items-center">
            <h2 className="text-white font-bold text-2xl ml-2">
              {session?.user?.name}
            </h2>
            <p className="text-gray-400 font-semibold text-sm">
              {session?.user?.email}
            </p>
          </div>
        </div>
        <div className="flex items-center">
          <ul className="w-full">
            {NavigationList.map((item) => (
              <li
                key={item.name}
                className="mb-4 w-full cursor-pointer hover:bg-gray-400 hover:shadow-lg p-2"
                onClick={() => setActiveSection(item.name.toLowerCase())}
              >
                <div className="flex gap-2 items-center ml-4">
                  <Image src={item.icon} alt="" width={30} height={30} />
                  <h2 className="text-md font-semibold">{item.name}</h2>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default UserNavigation;
