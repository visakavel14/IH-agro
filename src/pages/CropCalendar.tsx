
import React, { useState } from "react";
import { Calendar as CalendarIcon } from "lucide-react";
import Header from "@/components/Header";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface CropEvent {
  date: Date;
  title: string;
  type: "planting" | "fertilizing" | "harvesting" | "pestControl";
  crop: string;
  description: string;
}

const CropCalendar: React.FC = () => {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [activeTab, setActiveTab] = useState("calendar");
  
  // Mock calendar events
  const cropEvents: CropEvent[] = [
    {
      date: new Date(2025, 3, 25), // April 25, 2025
      title: "Rice Planting",
      type: "planting",
      crop: "Rice",
      description: "Start planting rice seedlings in prepared fields",
    },
    {
      date: new Date(2025, 3, 30), // April 30, 2025
      title: "Apply Base Fertilizer",
      type: "fertilizing",
      crop: "Rice",
      description: "Apply NPK 14-14-14 fertilizer to rice fields",
    },
    {
      date: new Date(2025, 4, 10), // May 10, 2025
      title: "Pest Control",
      type: "pestControl",
      crop: "Rice",
      description: "Apply neem oil solution for early pest prevention",
    },
    {
      date: new Date(2025, 6, 20), // July 20, 2025
      title: "Rice Harvesting",
      type: "harvesting",
      crop: "Rice",
      description: "Rice should be ready for harvesting",
    },
  ];

  // Get events for the selected date
  const eventsForSelectedDate = date 
    ? cropEvents.filter(
        event => 
          event.date.getDate() === date.getDate() && 
          event.date.getMonth() === date.getMonth() && 
          event.date.getFullYear() === date.getFullYear()
      )
    : [];
  
  // Get upcoming events (next 7 days)
  const today = new Date();
  const nextWeek = new Date();
  nextWeek.setDate(today.getDate() + 7);
  
  const upcomingEvents = cropEvents.filter(event => {
    return event.date >= today && event.date <= nextWeek;
  }).sort((a, b) => a.date.getTime() - b.date.getTime());

  const getEventColor = (type: string) => {
    switch (type) {
      case "planting":
        return "bg-green-100 text-green-800";
      case "fertilizing":
        return "bg-blue-100 text-blue-800";
      case "harvesting":
        return "bg-yellow-100 text-yellow-800";
      case "pestControl":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="Crop Calendar" showBack={true} />
      
      <div className="p-4 space-y-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="calendar">Calendar</TabsTrigger>
            <TabsTrigger value="upcoming">Upcoming Events</TabsTrigger>
          </TabsList>
          
          <TabsContent value="calendar" className="space-y-4">
            <Card>
              <CardContent className="p-0">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  className="border-0"
                />
              </CardContent>
            </Card>
            
            {date && (
              <div>
                <div className="flex items-center space-x-2 mb-3">
                  <CalendarIcon className="h-5 w-5 text-agro-green" />
                  <h3 className="font-medium text-gray-800">
                    Events for {formatDate(date)}
                  </h3>
                </div>
                
                {eventsForSelectedDate.length > 0 ? (
                  <div className="space-y-3">
                    {eventsForSelectedDate.map((event, index) => (
                      <Card key={index}>
                        <CardContent className="p-3">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium">{event.title}</h4>
                            <span className={`text-xs px-2 py-1 rounded-full ${getEventColor(event.type)}`}>
                              {event.type}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 mt-1">{event.crop}</p>
                          <p className="text-sm mt-2">{event.description}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <Card>
                    <CardContent className="p-4 text-center text-gray-500">
                      No events scheduled for this day
                    </CardContent>
                  </Card>
                )}
                
                <div className="mt-4">
                  <Button
                    onClick={() => console.log("Add event clicked")}
                    className="w-full bg-agro-green hover:bg-agro-green-dark"
                  >
                    Add Crop Event
                  </Button>
                </div>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="upcoming">
            <div className="space-y-4 mt-4">
              <h3 className="font-medium text-gray-800">Upcoming Events (7 days)</h3>
              
              {upcomingEvents.length > 0 ? (
                upcomingEvents.map((event, index) => (
                  <Card key={index}>
                    <CardContent className="p-3">
                      <div className="flex justify-between items-center">
                        <div>
                          <h4 className="font-medium">{event.title}</h4>
                          <p className="text-sm text-gray-600">{event.crop}</p>
                          <p className="text-xs text-gray-500 mt-1">{formatDate(event.date)}</p>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full ${getEventColor(event.type)}`}>
                          {event.type}
                        </span>
                      </div>
                      <p className="text-sm mt-2 border-t pt-2">{event.description}</p>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <Card>
                  <CardContent className="p-4 text-center text-gray-500">
                    No upcoming events in the next 7 days
                  </CardContent>
                </Card>
              )}
              
              <Button
                onClick={() => console.log("Create crop plan clicked")}
                className="w-full bg-agro-green hover:bg-agro-green-dark"
              >
                Create Crop Plan
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
      
      <Navigation />
    </div>
  );
};

export default CropCalendar;
