
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Home, Leaf, Cloud, Calendar, Calculator, Camera, User } from "lucide-react";
import { cn } from "@/lib/utils";

const Navigation: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: "/dashboard", icon: Home, label: "Home" },
    { path: "/crops", icon: Leaf, label: "Crops" },
    { path: "/disease-detection", icon: Camera, label: "Detection" },
    { path: "/weather", icon: Cloud, label: "Weather" },
    { path: "/crop-calendar", icon: Calendar, label: "Calendar" },
    { path: "/fertilizer-calculator", icon: Calculator, label: "Calculator" },
    { path: "/profile", icon: User, label: "Profile" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around py-2 px-1 shadow-lg z-50">
      {navItems.map((item) => (
        <button
          key={item.path}
          onClick={() => navigate(item.path)}
          className={cn(
            "flex flex-col items-center justify-center p-1 rounded w-16",
            location.pathname === item.path
              ? "text-agro-green"
              : "text-gray-500 hover:text-agro-green-dark"
          )}
        >
          <item.icon className="w-6 h-6" />
          <span className="text-xs mt-1">{item.label}</span>
        </button>
      ))}
    </div>
  );
};

export default Navigation;
