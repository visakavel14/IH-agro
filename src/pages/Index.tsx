
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Leaf, Camera, Cloud, Calculator } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const Index: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  
  useEffect(() => {
    // If user is already authenticated, redirect to dashboard
    if (isAuthenticated) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-agro-green-light/30 to-white">
      <div className="flex-1 flex flex-col items-center justify-center p-6 animate-fade-in">
        <div className="flex items-center justify-center mb-6">
          <Leaf className="h-12 w-12 text-agro-green animate-leaf-sway" />
          <h1 className="text-3xl font-bold text-agro-green-dark ml-2">Sathyam Agro Guide</h1>
        </div>
        
        <p className="text-center text-gray-700 max-w-md mb-8">
          Your complete farming companion. Get personalized crop advice, disease detection, weather updates, and more.
        </p>
        
        <div className="grid grid-cols-2 gap-4 w-full max-w-md mb-8">
          <div className="feature-card">
            <Leaf className="feature-icon" />
            <p className="text-sm text-center">Crop Management</p>
          </div>
          <div className="feature-card">
            <Camera className="feature-icon" />
            <p className="text-sm text-center">Disease Detection</p>
          </div>
          <div className="feature-card">
            <Cloud className="feature-icon" />
            <p className="text-sm text-center">Weather Forecast</p>
          </div>
          <div className="feature-card">
            <Calculator className="feature-icon" />
            <p className="text-sm text-center">Fertilizer Calculator</p>
          </div>
        </div>
        
        <div className="flex flex-col w-full max-w-xs gap-4">
          <Button 
            onClick={() => navigate("/auth", { state: { isLogin: true } })}
            className="btn-primary p-6 text-lg"
          >
            Login
          </Button>
          <Button 
            onClick={() => navigate("/auth", { state: { isLogin: false } })}
            variant="outline"
            className="border-2 border-agro-green text-agro-green hover:bg-agro-green/10 p-6 text-lg"
          >
            Create Account
          </Button>
          <Button
            variant="ghost"
            className="text-agro-brown hover:bg-agro-brown/10 mt-4"
            onClick={() => navigate("/dashboard")}
          >
            Continue as Guest
          </Button>
        </div>
      </div>
      
      <footer className="py-4 text-center text-sm text-gray-500">
        Sathyam Agro Guide © 2025
      </footer>
    </div>
  );
};

export default Index;
