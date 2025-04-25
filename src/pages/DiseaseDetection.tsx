
import React, { useState } from "react";
import { Camera, Upload, AlertCircle, RefreshCw } from "lucide-react";
import Header from "@/components/Header";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const DiseaseDetection: React.FC = () => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  
  const handleCapture = () => {
    // In a real app, this would access the device camera
    console.log("Opening camera...");
    
    // For demo purposes, simulate a camera capture
    setTimeout(() => {
      // Placeholder image URL - in a real app this would be from camera
      const mockCapturedImage = "https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3";
      setImagePreview(mockCapturedImage);
    }, 1000);
  };
  
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImagePreview(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const analyzeImage = () => {
    if (!imagePreview) return;
    
    setAnalyzing(true);
    
    // Simulate API call delay
    setTimeout(() => {
      // Mock result data
      const mockResult = {
        diseaseName: "Bacterial Leaf Blight",
        confidence: 92.8,
        description: "A bacterial disease affecting rice plants, characterized by water-soaked to yellowish stripes on leaf blades or leaf tips.",
        severity: "Moderate",
        treatments: [
          {
            type: "Chemical",
            name: "Copper Oxychloride",
            application: "Spray 2.5g/liter of water at 7-10 day intervals"
          },
          {
            type: "Organic",
            name: "Neem Oil Solution",
            application: "5ml per liter of water, spray on affected areas"
          }
        ],
        preventiveMeasures: [
          "Use disease-free seeds",
          "Maintain field sanitation",
          "Avoid excessive nitrogen fertilization",
          "Practice crop rotation"
        ]
      };
      
      setResult(mockResult);
      setAnalyzing(false);
    }, 2000);
  };
  
  const resetDetection = () => {
    setImagePreview(null);
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="Disease Detection" showBack={true} />
      
      <div className="p-4 space-y-6">
        <Card className="overflow-hidden">
          <CardContent className="p-4">
            <h2 className="text-lg font-semibold mb-2">Plant Disease Scanner</h2>
            <p className="text-gray-600 text-sm mb-4">
              Take a clear photo of the affected plant part to identify diseases and get treatment recommendations.
            </p>
            
            {!imagePreview ? (
              <div className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <div className="flex flex-col items-center justify-center space-y-2">
                    <Camera className="h-10 w-10 text-gray-400" />
                    <p className="text-gray-500">Take or upload a photo</p>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <Button 
                    onClick={handleCapture} 
                    className="flex-1 bg-agro-green hover:bg-agro-green-dark"
                  >
                    <Camera className="mr-2 h-4 w-4" /> Capture
                  </Button>
                  
                  <label className="flex-1">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full border-agro-green text-agro-green hover:bg-agro-green/10"
                    >
                      <Upload className="mr-2 h-4 w-4" /> Upload
                    </Button>
                  </label>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative">
                  <img 
                    src={imagePreview} 
                    alt="Captured plant" 
                    className="w-full h-64 object-cover rounded-lg"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    className="absolute top-2 right-2 bg-white rounded-full"
                    onClick={resetDetection}
                  >
                    <RefreshCw className="h-4 w-4" />
                  </Button>
                </div>
                
                {!analyzing && !result && (
                  <Button 
                    onClick={analyzeImage}
                    className="w-full bg-agro-green hover:bg-agro-green-dark"
                  >
                    Analyze Image
                  </Button>
                )}
                
                {analyzing && (
                  <div className="text-center p-4">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-agro-green mx-auto mb-2"></div>
                    <p className="text-gray-600">Analyzing image...</p>
                  </div>
                )}
                
                {result && (
                  <div className="space-y-4 bg-white p-4 rounded-lg border border-gray-200">
                    <div className="flex items-center space-x-2">
                      <AlertCircle className="h-5 w-5 text-yellow-500" />
                      <div>
                        <h3 className="font-medium text-gray-900">{result.diseaseName}</h3>
                        <div className="flex items-center">
                          <div className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded">
                            {result.confidence}% confidence
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-600">{result.description}</p>
                    
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Recommended Treatments</h4>
                      <div className="space-y-2">
                        {result.treatments.map((treatment: any, index: number) => (
                          <div key={index} className="bg-gray-50 p-2 rounded text-sm">
                            <div className="font-medium">{treatment.type}: {treatment.name}</div>
                            <div className="text-gray-600">{treatment.application}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Prevention</h4>
                      <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                        {result.preventiveMeasures.map((measure: string, index: number) => (
                          <li key={index}>{measure}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <Button
                      onClick={resetDetection}
                      variant="outline"
                      className="w-full"
                    >
                      Scan Another Plant
                    </Button>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      
      <Navigation />
    </div>
  );
};

export default DiseaseDetection;
