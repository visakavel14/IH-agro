
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Leaf, 
  Camera, 
  Cloud, 
  Calendar, 
  Calculator, 
  Tractor, 
  Store, 
  MessageSquare,
  AlertTriangle,
  Users
} from "lucide-react";
import Header from "@/components/Header";
import Navigation from "@/components/Navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/contexts/AuthContext";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { AlertCircle } from "lucide-react";

interface WeatherData {
  temperature: number;
  condition: string;
  icon: React.ReactNode;
}

const mockWeatherData: WeatherData = {
  temperature: 28,
  condition: "Partly Cloudy",
  icon: <Cloud className="h-10 w-10 text-agro-blue" />,
};

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [progress, setProgress] = useState(30);
  const [weatherData, setWeatherData] = useState<WeatherData>(mockWeatherData);
  
  // Simulate progress loading
  useEffect(() => {
    const timer = setTimeout(() => setProgress(66), 500);
    return () => clearTimeout(timer);
  }, []);

  const features = [
    { 
      name: "Crop Library", 
      icon: <Leaf className="h-8 w-8 text-agro-green" />, 
      path: "/crops",
      color: "bg-green-50",
    },
    { 
      name: "Disease Detection", 
      icon: <Camera className="h-8 w-8 text-agro-brown" />, 
      path: "/disease-detection",
      color: "bg-amber-50",
    },
    { 
      name: "Weather", 
      icon: <Cloud className="h-8 w-8 text-agro-blue" />, 
      path: "/weather",
      color: "bg-blue-50",
    },
    { 
      name: "Crop Calendar", 
      icon: <Calendar className="h-8 w-8 text-agro-yellow" />, 
      path: "/crop-calendar",
      color: "bg-yellow-50",
    },
    { 
      name: "Fertilizer Calculator", 
      icon: <Calculator className="h-8 w-8 text-agro-green-dark" />, 
      path: "/fertilizer-calculator",
      color: "bg-emerald-50",
    },
    { 
      name: "Equipment", 
      icon: <Tractor className="h-8 w-8 text-agro-brown-dark" />, 
      path: "#",
      color: "bg-orange-50",
    },
    { 
      name: "Marketplace", 
      icon: <Store className="h-8 w-8 text-agro-blue-dark" />, 
      path: "#",
      color: "bg-indigo-50",
    },
    { 
      name: "Community", 
      icon: <Users className="h-8 w-8 text-agro-green" />, 
      path: "#",
      color: "bg-purple-50",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="Dashboard" showBack={false} />
      
      <div className="p-4 space-y-6">
        {/* Greeting Section */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              Hi, {user?.full_name || "Farmer"}
            </h2>
            <p className="text-gray-600">Welcome back to your farm assistant</p>
          </div>
          
          <Avatar className="h-12 w-12 border-2 border-agro-green">
            <AvatarFallback className="bg-agro-green text-white">
              {user?.full_name ? user.full_name.charAt(0).toUpperCase() : "F"}
            </AvatarFallback>
          </Avatar>
        </div>
        
        {/* Alerts Section */}
        <Card className="border-l-4 border-l-yellow-400 animate-pulse">
          <CardContent className="p-4 flex items-center">
            <AlertCircle className="h-6 w-6 text-yellow-500 mr-2 flex-shrink-0" />
            <div>
              <p className="font-medium text-gray-800">Pest Alert</p>
              <p className="text-sm text-gray-600">Potential aphid infestation in your area</p>
            </div>
          </CardContent>
        </Card>
        
        {/* Weather Summary */}
        <Card className="overflow-hidden">
          <div className="bg-gradient-to-r from-agro-blue-light to-agro-blue p-4 text-white">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-medium">Today's Weather</h3>
                <p className="text-2xl font-bold">{weatherData.temperature}°C</p>
                <p>{weatherData.condition}</p>
              </div>
              {weatherData.icon}
            </div>
            <Button
              variant="outline"
              size="sm"
              className="mt-2 text-white border-white hover:bg-white/20"
              onClick={() => navigate("/weather")}
            >
              View Forecast
            </Button>
          </div>
        </Card>
        
        {/* Crop Status */}
        <Card>
          <CardContent className="p-4">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-semibold">Rice Crop Status</h3>
              <span className="text-sm text-agro-green">Growing</span>
            </div>
            <Progress value={progress} className="h-2 mb-2" />
            <div className="flex justify-between text-xs text-gray-500">
              <span>Planted: 15 days ago</span>
              <span>Harvest in: ~75 days</span>
            </div>
          </CardContent>
        </Card>
        
        {/* Features Grid */}
        <div>
          <h3 className="font-semibold text-gray-700 mb-3">Tools & Features</h3>
          <div className="grid grid-cols-4 gap-3">
            {features.map((feature) => (
              <Button
                key={feature.name}
                variant="ghost"
                className={`flex flex-col h-24 items-center justify-center space-y-2 rounded-lg ${feature.color}`}
                onClick={() => navigate(feature.path)}
              >
                {feature.icon}
                <span className="text-xs text-gray-700">{feature.name}</span>
              </Button>
            ))}
          </div>
        </div>
      </div>
      
      <Navigation />
    </div>
  );
};

export default Dashboard;
