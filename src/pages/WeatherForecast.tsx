
import React, { useState, useEffect } from "react";
import { Cloud, CloudRain, Sun, Wind, Droplets, ThermometerSun } from "lucide-react";
import Header from "@/components/Header";
import Navigation from "@/components/Navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/contexts/AuthContext";

interface WeatherDay {
  day: string;
  date: string;
  condition: string;
  icon: React.ReactNode;
  temperature: {
    max: number;
    min: number;
  };
  humidity: number;
  precipitation: number;
  wind: number;
  advice: string;
}

const WeatherForecast: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("daily");
  const [location, setLocation] = useState(user?.location?.district || "Salem");
  const [forecast, setForecast] = useState<WeatherDay[]>([]);

  // Mock weather data
  useEffect(() => {
    const mockForecast: WeatherDay[] = [
      {
        day: "Today",
        date: "Apr 25",
        condition: "Partly Cloudy",
        icon: <Cloud className="h-12 w-12 text-agro-blue" />,
        temperature: { max: 32, min: 24 },
        humidity: 65,
        precipitation: 10,
        wind: 12,
        advice: "Good day for light irrigation. Protect sensitive crops from midday heat."
      },
      {
        day: "Tomorrow",
        date: "Apr 26",
        condition: "Sunny",
        icon: <Sun className="h-12 w-12 text-yellow-500" />,
        temperature: { max: 34, min: 23 },
        humidity: 60,
        precipitation: 0,
        wind: 8,
        advice: "High temperatures expected. Ensure adequate irrigation and shade for seedlings."
      },
      {
        day: "Saturday",
        date: "Apr 27",
        condition: "Light Rain",
        icon: <CloudRain className="h-12 w-12 text-agro-blue-dark" />,
        temperature: { max: 30, min: 22 },
        humidity: 75,
        precipitation: 40,
        wind: 15,
        advice: "Expected rainfall good for crops. Hold off on fertilizer application."
      },
      {
        day: "Sunday",
        date: "Apr 28",
        condition: "Cloudy",
        icon: <Cloud className="h-12 w-12 text-gray-500" />,
        temperature: { max: 29, min: 21 },
        humidity: 70,
        precipitation: 20,
        wind: 10,
        advice: "Moderate conditions, good for field work and crop maintenance."
      },
      {
        day: "Monday",
        date: "Apr 29",
        condition: "Sunny",
        icon: <Sun className="h-12 w-12 text-yellow-500" />,
        temperature: { max: 31, min: 22 },
        humidity: 62,
        precipitation: 5,
        wind: 7,
        advice: "Suitable for harvesting mature crops. Monitor soil moisture."
      },
      {
        day: "Tuesday",
        date: "Apr 30",
        condition: "Rainy",
        icon: <CloudRain className="h-12 w-12 text-agro-blue-dark" />,
        temperature: { max: 28, min: 21 },
        humidity: 80,
        precipitation: 60,
        wind: 18,
        advice: "Heavy rain expected. Ensure proper drainage in fields."
      },
      {
        day: "Wednesday",
        date: "May 1",
        condition: "Partly Cloudy",
        icon: <Cloud className="h-12 w-12 text-agro-blue" />,
        temperature: { max: 30, min: 22 },
        humidity: 68,
        precipitation: 15,
        wind: 9,
        advice: "Good conditions for planting new crops and seedlings."
      },
    ];
    
    setForecast(mockForecast);
  }, [user]);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="Weather Forecast" showBack={true} />
      
      <div className="p-4 space-y-6">
        <div className="bg-gradient-to-r from-agro-blue-light to-agro-blue text-white rounded-lg p-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">{location}</h2>
              <p className="text-sm opacity-90">Updated just now</p>
            </div>
            <div className="text-right">
              <div className="flex items-center justify-end">
                <Sun className="h-8 w-8 text-yellow-300 mr-2" />
                <span className="text-3xl font-bold">28°C</span>
              </div>
              <p>Partly Cloudy</p>
            </div>
          </div>
          
          <div className="mt-6 flex justify-between text-sm">
            <div className="flex flex-col items-center">
              <Droplets className="h-5 w-5" />
              <span className="mt-1">65%</span>
              <span className="opacity-80">Humidity</span>
            </div>
            <div className="flex flex-col items-center">
              <Wind className="h-5 w-5" />
              <span className="mt-1">12 km/h</span>
              <span className="opacity-80">Wind</span>
            </div>
            <div className="flex flex-col items-center">
              <CloudRain className="h-5 w-5" />
              <span className="mt-1">10%</span>
              <span className="opacity-80">Rain</span>
            </div>
            <div className="flex flex-col items-center">
              <ThermometerSun className="h-5 w-5" />
              <span className="mt-1">32°</span>
              <span className="opacity-80">High</span>
            </div>
          </div>
        </div>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2 text-agro-green">
              <Droplets className="h-5 w-5" />
              <h3 className="font-medium">Farming Advice</h3>
            </div>
            <p className="mt-2 text-sm text-gray-700">
              Good day for light irrigation. Temperatures are moderate with low chance of rain.
              Protect sensitive crops from midday heat. Consider applying foliar fertilizers in the evening.
            </p>
          </CardContent>
        </Card>
        
        <div>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="daily">7-Day Forecast</TabsTrigger>
              <TabsTrigger value="hourly">Hourly Forecast</TabsTrigger>
            </TabsList>
            
            <TabsContent value="daily" className="mt-4">
              <div className="space-y-4">
                {forecast.map((day, index) => (
                  <Card key={index}>
                    <CardContent className="p-3">
                      <div className="flex items-center justify-between">
                        <div className="w-20">
                          <p className="font-medium">{day.day}</p>
                          <p className="text-xs text-gray-500">{day.date}</p>
                        </div>
                        
                        <div className="flex items-center">
                          {day.icon}
                          <span className="ml-1 text-sm">{day.condition}</span>
                        </div>
                        
                        <div className="text-right">
                          <p className="font-medium">{day.temperature.max}°C</p>
                          <p className="text-xs text-gray-500">{day.temperature.min}°C</p>
                        </div>
                      </div>
                      
                      <div className="mt-2">
                        <p className="text-xs text-gray-600 border-t pt-2">{day.advice}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="hourly">
              <div className="h-60 flex items-center justify-center border rounded-lg bg-gray-50">
                <p className="text-gray-500">Hourly forecast coming soon</p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
      
      <Navigation />
    </div>
  );
};

export default WeatherForecast;
