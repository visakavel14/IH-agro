import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Settings, LogOut, Edit, ChevronRight, HelpCircle, Bell, Languages } from "lucide-react";
import Header from "@/components/Header";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/components/ui/use-toast";

const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout, updateUser } = useAuth();
  const { toast } = useToast();
  
  const [language, setLanguage] = useState(user?.preferredLanguage || "english");

  const handleLanguageChange = (value: string) => {
    setLanguage(value as "english" | "tamil");
    
    if (user) {
      updateUser({ preferredLanguage: value as "english" | "tamil" });
      toast({
        title: "Language updated",
        description: `Language preference set to ${value === "english" ? "English" : "Tamil"}`,
      });
    }
  };
  
  const handleLogout = () => {
    logout();
    toast({
      title: "Logged out",
      description: "You have been logged out successfully",
    });
    navigate("/");
  };

  const menuItems = [
    {
      icon: <Settings className="h-5 w-5 text-gray-500" />,
      label: "Settings",
      action: () => console.log("Settings clicked"),
    },
    {
      icon: <HelpCircle className="h-5 w-5 text-gray-500" />,
      label: "Help & Support",
      action: () => console.log("Help clicked"),
    },
    {
      icon: <Bell className="h-5 w-5 text-gray-500" />,
      label: "Notifications",
      action: () => console.log("Notifications clicked"),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="Profile" showBack={false} showSearch={false} />
      
      <div className="p-4 space-y-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <Avatar className="h-20 w-20 border-4 border-agro-green">
                <AvatarFallback className="text-xl bg-agro-green text-white">
                  {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
                </AvatarFallback>
                {user?.profileImage && <AvatarImage src={user.profileImage} alt={user.name} />}
              </Avatar>
              
              <div className="flex-1">
                <h2 className="text-xl font-bold">{user?.name || "Guest User"}</h2>
                <p className="text-gray-600">{user?.email || "Not logged in"}</p>
                {user?.location && (
                  <p className="text-sm text-gray-500 mt-1">
                    {user.location.district}, {user.location.state}
                  </p>
                )}
              </div>
              
              <Button size="icon" variant="ghost" className="rounded-full">
                <Edit className="h-5 w-5" />
              </Button>
            </div>
            
            {!user && (
              <Button 
                className="w-full mt-4 bg-agro-green hover:bg-agro-green-dark"
                onClick={() => navigate("/auth", { state: { isLogin: true } })}
              >
                Login / Register
              </Button>
            )}
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-0">
            <div className="divide-y">
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center space-x-3">
                  <Languages className="h-5 w-5 text-gray-500" />
                  <Label>Language</Label>
                </div>
                <Select value={language} onValueChange={handleLanguageChange}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Select language" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="english">English</SelectItem>
                    <SelectItem value="tamil">Tamil</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center space-x-3">
                  <Bell className="h-5 w-5 text-gray-500" />
                  <Label>Push Notifications</Label>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-0">
            <div className="divide-y">
              {menuItems.map((item, index) => (
                <button
                  key={index}
                  className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
                  onClick={item.action}
                >
                  <div className="flex items-center space-x-3">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  <ChevronRight className="h-5 w-5 text-gray-400" />
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
        
        {user && (
          <Button
            variant="outline"
            className="w-full flex items-center justify-center text-red-600 border-red-200 hover:bg-red-50"
            onClick={handleLogout}
          >
            <LogOut className="h-5 w-5 mr-2" />
            Logout
          </Button>
        )}
        
        <p className="text-center text-xs text-gray-500 mt-6">
          Sathyam Agro Guide v1.0.0
        </p>
      </div>
      
      <Navigation />
    </div>
  );
};

export default ProfilePage;
