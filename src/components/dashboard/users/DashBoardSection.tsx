"use client";
import React from "react";
import { motion } from "framer-motion";
import { BarChart3, CheckSquare, MessageCircle, Users } from "lucide-react";
import { redirect } from "next/navigation";
import { useSession } from "next-auth/react";

const DashboardSection = () => {
      const { data: session } = useSession();
      if (session?.user == null) {
        redirect("/login");
      }
  return (
    <div className="flex flex-col gap-6 text-gray-100">
      {/* Profile Summary */}
      <motion.div
        className="bg-gradient-to-r from-indigo-600/30 to-purple-600/30 backdrop-blur-xl p-6 rounded-2xl shadow-lg border border-white/10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-3xl font-semibold mb-2">{`Welcome back, ${session?.user.name} 👋`}</h2>
        <p className="text-gray-300">Here’s a quick look at your recent activities.</p>
      </motion.div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { icon: <Users size={28} />, title: "Connections", value: "48" },
          { icon: <MessageCircle size={28} />, title: "Chats", value: "124" },
          { icon: <CheckSquare size={28} />, title: "Tasks Done", value: "32" },
          { icon: <BarChart3 size={28} />, title: "Progress", value: "76%" },
        ].map((item, i) => (
          <motion.div
            key={i}
            className="p-5 bg-gray-800/50 rounded-xl border border-white/10 flex items-center gap-4 hover:bg-gray-700/40 transition"
            whileHover={{ scale: 1.02 }}
          >
            <div className="p-3 bg-indigo-500/20 rounded-lg">{item.icon}</div>
            <div>
              <p className="text-gray-400 text-sm">{item.title}</p>
              <h3 className="text-xl font-semibold">{item.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Activity & Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Activity Graph */}
        <motion.div
          className="bg-gray-800/50 p-6 rounded-xl border border-white/10"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h3 className="text-xl font-semibold mb-3">Activity Overview</h3>
          <div className="bg-gray-900/40 h-48 rounded-lg flex items-center justify-center text-gray-400">
            📊 Chart Coming Soon
          </div>
        </motion.div>

        {/* Recent Tasks */}
        <motion.div
          className="bg-gray-800/50 p-6 rounded-xl border border-white/10"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h3 className="text-xl font-semibold mb-3">Recent To-Dos</h3>
          <ul className="flex flex-col gap-3">
            {[
              "Finish project UI",
              "Reply to team messages",
              "Add To-Do list API",
              "Update user settings page",
            ].map((task, i) => (
              <li
                key={i}
                className="flex items-center justify-between bg-gray-900/40 p-3 rounded-lg hover:bg-gray-700/30 transition"
              >
                <span>{task}</span>
                <CheckSquare size={18} className="text-green-400" />
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardSection;
