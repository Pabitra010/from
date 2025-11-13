import { useSession } from "next-auth/react";
import React from "react";
import Image from "next/image";
import avatarImage from "../../../../public/assets/avatar.jpg";

const UserProfile = () => {
  const { data: session } = useSession();
  const user = session?.user;

  return (
    <div className="w-full min-h-screen bg-white rounded-lg shadow overflow-hidden">
      {/* Banner */}
      <div className="relative w-full h-44 bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200">
        {/* use a decorative banner (gradient). If you have a banner image, replace this div with Image fill */}

        {/* Avatar - centered and overlapping the banner */}
        <div className="absolute left-1/5 bottom-0 transform -translate-x-1/2 translate-y-1/2">
          <div className="w-28 h-28 md:w-32 md:h-32 rounded-full border-4 border-white overflow-hidden shadow-lg bg-white">
            <Image
              src={user?.image || avatarImage || "/default-profile.png"}
              alt={user?.name || "User avatar"}
              width={128}
              height={128}
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      </div>

      {/* Profile info */}
      <div className="pt-16 pb-6 text-center px-6">
        <h2 className="text-xl font-semibold">{user?.name ?? "Anonymous"}</h2>
        <p className="text-sm text-gray-500">{user?.email ?? ""}</p>
      </div>

      {/* Stats row */}
      <div className="border-t px-6 py-4">
        <div className="max-w-xl mx-auto flex justify-between text-center">
          <div>
            <div className="text-lg font-bold">938</div>
            <div className="text-xs text-gray-500">Posts</div>
          </div>
          <div>
            <div className="text-lg font-bold">3,586</div>
            <div className="text-xs text-gray-500">Followers</div>
          </div>
          <div>
            <div className="text-lg font-bold">2,659</div>
            <div className="text-xs text-gray-500">Following</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
