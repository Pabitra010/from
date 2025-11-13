"use client";
import React, { useState } from "react";
import UserNavigation from "@/components/dashboard/users/UserNavigation";
import UserProfile from "@/components/dashboard/users/UserProfile";
import UserChatBox from "@/components/dashboard/users/userChatBox";
import UserToDoList from "@/components/dashboard/users/UserToDoList";
import DashboardSection from "@/components/dashboard/users/DashBoardSection";

const UserDashboardPage = () => {
  const [activeSection, setActiveSection] = useState("dashboard");

  const renderSection = () => {
    switch (activeSection) {
      case "profile":
        return <UserProfile />;
      case "chatbox":
        return <UserChatBox />;
      case "to-do list":
        return <UserToDoList />;
      default:
        return (
          <DashboardSection />
        );
    }
  };

  return (
    <div className="p-6 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 min-h-screen flex gap-4 text-white">
      {/* Left Side Navigation */}
      <div id="Left-side" className="w-1/5">
        <UserNavigation setActiveSection={setActiveSection} />
      </div>

      {/* Right Side Content */}
      <div id="Right-side" className="flex-1 bg-gray-800/30 rounded-xl p-4 transition-all">
        {renderSection()}
      </div>
    </div>
  );
};

export default UserDashboardPage;
