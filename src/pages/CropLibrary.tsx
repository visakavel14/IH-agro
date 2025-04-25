
import React, { useState } from "react";
import { Leaf, Search, Filter } from "lucide-react";
import Header from "@/components/Header";
import Navigation from "@/components/Navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface Crop {
  id: string;
  name: string;
  scientificName: string;
  image: string;
  category: string;
  growingSeason: string;
  waterRequirement: "low" | "medium" | "high";
  soilType: string[];
  description: string;
}

const CropLibrary: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedCrop, setSelectedCrop] = useState<Crop | null>(null);
  
  // Sample crop categories
  const categories = [
    "All",
    "Cereals",
    "Vegetables",
    "Fruits",
    "Cash Crops",
    "Pulses",
  ];
  
  // Sample crop data
  const crops: Crop[] = [
    {
      id: "rice",
      name: "Rice",
      scientificName: "Oryza sativa",
      image: "https://images.unsplash.com/photo-1568742009611-41fbfcf91a33?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3",
      category: "Cereals",
      growingSeason: "Kharif (Jun-Nov)",
      waterRequirement: "high",
      soilType: ["Clayey", "Loamy"],
      description: "Rice is one of the major food crops of India, cultivated widely across the country. It requires standing water and warm climate for optimal growth.",
    },
    {
      id: "wheat",
      name: "Wheat",
      scientificName: "Triticum aestivum",
      image: "https://images.unsplash.com/photo-1631699347973-f6ed95b5af42?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3",
      category: "Cereals",
      growingSeason: "Rabi (Nov-Apr)",
      waterRequirement: "medium",
      soilType: ["Loamy", "Clay Loam"],
      description: "Wheat is a widely cultivated cereal grain that is a staple food worldwide. It prefers cool growing conditions with moderate rainfall.",
    },
    {
      id: "sugarcane",
      name: "Sugarcane",
      scientificName: "Saccharum officinarum",
      image: "https://images.unsplash.com/photo-1588170598022-94076398aba6?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3",
      category: "Cash Crops",
      growingSeason: "Year-round",
      waterRequirement: "high",
      soilType: ["Loamy", "Sandy Loam"],
      description: "Sugarcane is a tropical crop that is primarily grown for its juice from which sugar is processed. It requires warm and humid conditions.",
    },
    {
      id: "tomato",
      name: "Tomato",
      scientificName: "Solanum lycopersicum",
      image: "https://images.unsplash.com/photo-1582284540020-8acbe03f4924?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3",
      category: "Vegetables",
      growingSeason: "Year-round",
      waterRequirement: "medium",
      soilType: ["Sandy Loam", "Loamy"],
      description: "Tomatoes are widely grown edible fruits that are consumed raw or cooked. They require warm temperatures and consistent moisture.",
    },
    {
      id: "cotton",
      name: "Cotton",
      scientificName: "Gossypium hirsutum",
      image: "https://images.unsplash.com/photo-1606311698062-21c4f57cb27f?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.0.3",
      category: "Cash Crops",
      growingSeason: "Kharif (May-Nov)",
      waterRequirement: "medium",
      soilType: ["Black Cotton Soil", "Loamy"],
      description: "Cotton is one of the world's leading agricultural crops, a significant source of fiber for textiles. It requires warm climate and adequate rainfall.",
    },
    {
      id: "mango",
      name: "Mango",
      scientificName: "Mangifera indica",
      image: "https://images.unsplash.com/photo-1591073113125-e46713c829ed?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.0.3",
      category: "Fruits",
      growingSeason: "Perennial",
      waterRequirement: "medium",
      soilType: ["Sandy Loam", "Loamy"],
      description: "Mango is a tropical fruit known for its sweet flavor. Trees require warm climate and well-drained soil to thrive.",
    },
  ];
  
  // Filter crops based on search query and category
  const filteredCrops = crops.filter(crop => {
    const matchesQuery = crop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       crop.scientificName.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = activeCategory === "All" || !activeCategory || crop.category === activeCategory;
    
    return matchesQuery && matchesCategory;
  });

  const handleCropSelect = (crop: Crop) => {
    setSelectedCrop(crop);
  };

  const handleBackToList = () => {
    setSelectedCrop(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="Crop Library" showBack={true} />
      
      <div className="p-4 space-y-6">
        {!selectedCrop ? (
          <>
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Search crops..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            {/* Categories */}
            <div className="flex overflow-x-auto space-x-2 pb-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={activeCategory === category ? "default" : "outline"}
                  className={
                    activeCategory === category 
                      ? "bg-agro-green text-white hover:bg-agro-green-dark whitespace-nowrap"
                      : "text-gray-700 border hover:bg-gray-100 whitespace-nowrap"
                  }
                  onClick={() => setActiveCategory(category === "All" ? null : category)}
                >
                  {category}
                </Button>
              ))}
            </div>
            
            {/* Crop List */}
            <div className="grid grid-cols-2 gap-4">
              {filteredCrops.map((crop) => (
                <Card
                  key={crop.id}
                  className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => handleCropSelect(crop)}
                >
                  <div className="h-32 overflow-hidden">
                    <img 
                      src={crop.image} 
                      alt={crop.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardContent className="p-3">
                    <h3 className="font-medium text-gray-800">{crop.name}</h3>
                    <p className="text-xs text-gray-500 italic">{crop.scientificName}</p>
                    <div className="flex items-center mt-2">
                      <Leaf className="h-3 w-3 text-agro-green mr-1" />
                      <span className="text-xs text-gray-600">{crop.category}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
              
              {filteredCrops.length === 0 && (
                <div className="col-span-2 text-center py-8 text-gray-500">
                  No crops found matching your search
                </div>
              )}
            </div>
          </>
        ) : (
          // Crop Detail View
          <div className="space-y-4">
            <Button
              variant="ghost"
              className="flex items-center text-agro-green hover:bg-agro-green/10"
              onClick={handleBackToList}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mr-1"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
              Back to List
            </Button>
            
            <div className="h-56 overflow-hidden rounded-lg">
              <img 
                src={selectedCrop.image} 
                alt={selectedCrop.name}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div>
              <h2 className="text-2xl font-bold text-gray-800">{selectedCrop.name}</h2>
              <p className="text-gray-600 italic">{selectedCrop.scientificName}</p>
            </div>
            
            <Card>
              <CardContent className="p-4 space-y-4">
                <div className="grid grid-cols-2 gap-y-3">
                  <div>
                    <p className="text-sm text-gray-500">Category</p>
                    <p className="font-medium">{selectedCrop.category}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Growing Season</p>
                    <p className="font-medium">{selectedCrop.growingSeason}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Water Requirement</p>
                    <p className="font-medium capitalize">{selectedCrop.waterRequirement}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Suitable Soil</p>
                    <p className="font-medium">{selectedCrop.soilType.join(", ")}</p>
                  </div>
                </div>
                
                <div>
                  <p className="text-sm text-gray-500 mb-1">Description</p>
                  <p>{selectedCrop.description}</p>
                </div>
              </CardContent>
            </Card>
            
            <div className="grid grid-cols-2 gap-4">
              <Button 
                variant="outline" 
                className="border-agro-green text-agro-green hover:bg-agro-green/10"
              >
                Cultivation Guide
              </Button>
              <Button className="bg-agro-green hover:bg-agro-green-dark">
                Add to My Crops
              </Button>
            </div>
          </div>
        )}
      </div>
      
      <Navigation />
    </div>
  );
};

export default CropLibrary;
