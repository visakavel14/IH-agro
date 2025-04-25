
import React, { useState, useEffect } from "react";
import { Calculator as CalculatorIcon } from "lucide-react";
import Header from "@/components/Header";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface CropType {
  name: string;
  npkRatio: {
    n: number; // kg/acre
    p: number;
    k: number;
  };
}

interface CalculationResult {
  nitrogen: { amount: number; cost: number };
  phosphorus: { amount: number; cost: number };
  potassium: { amount: number; cost: number };
  total: { amount: number; cost: number };
}

const FertilizerCalculator: React.FC = () => {
  // Sample crop data
  const crops: CropType[] = [
    { name: "Rice", npkRatio: { n: 100, p: 50, k: 50 } },
    { name: "Wheat", npkRatio: { n: 120, p: 60, k: 40 } },
    { name: "Sugarcane", npkRatio: { n: 150, p: 60, k: 60 } },
    { name: "Cotton", npkRatio: { n: 100, p: 50, k: 50 } },
    { name: "Maize", npkRatio: { n: 120, p: 60, k: 30 } },
  ];
  
  const [selectedCrop, setSelectedCrop] = useState<string>("Rice");
  const [areaSize, setAreaSize] = useState<number>(1);
  const [areaUnit, setAreaUnit] = useState<string>("acre");
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Sample fertilizer costs (per kg)
  const fertilizerCosts = {
    nitrogen: 60, // rupees per kg
    phosphorus: 45,
    potassium: 35,
  };

  const calculateFertilizer = () => {
    // Find selected crop
    const crop = crops.find(c => c.name === selectedCrop);
    if (!crop) return;
    
    // Convert area to acres if needed
    let areaInAcres = areaSize;
    if (areaUnit === "hectare") {
      areaInAcres = areaSize * 2.47105;
    } else if (areaUnit === "sqm") {
      areaInAcres = areaSize * 0.000247105;
    }
    
    // Calculate fertilizer amounts
    const nitrogenAmount = crop.npkRatio.n * areaInAcres;
    const phosphorusAmount = crop.npkRatio.p * areaInAcres;
    const potassiumAmount = crop.npkRatio.k * areaInAcres;
    
    // Calculate costs
    const nitrogenCost = nitrogenAmount * fertilizerCosts.nitrogen;
    const phosphorusCost = phosphorusAmount * fertilizerCosts.phosphorus;
    const potassiumCost = potassiumAmount * fertilizerCosts.potassium;
    
    const totalAmount = nitrogenAmount + phosphorusAmount + potassiumAmount;
    const totalCost = nitrogenCost + phosphorusCost + potassiumCost;
    
    setResult({
      nitrogen: { amount: nitrogenAmount, cost: nitrogenCost },
      phosphorus: { amount: phosphorusAmount, cost: phosphorusCost },
      potassium: { amount: potassiumAmount, cost: potassiumCost },
      total: { amount: totalAmount, cost: totalCost },
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="Fertilizer Calculator" showBack={true} />
      
      <div className="p-4 space-y-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2 mb-4">
              <CalculatorIcon className="h-5 w-5 text-agro-green" />
              <h2 className="text-lg font-medium">NPK Fertilizer Calculator</h2>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="crop">Select Crop</Label>
                <Select
                  value={selectedCrop}
                  onValueChange={setSelectedCrop}
                >
                  <SelectTrigger id="crop" className="w-full">
                    <SelectValue placeholder="Select crop" />
                  </SelectTrigger>
                  <SelectContent>
                    {crops.map((crop) => (
                      <SelectItem key={crop.name} value={crop.name}>
                        {crop.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="area">Field Area</Label>
                  <Input
                    id="area"
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={areaSize}
                    onChange={(e) => setAreaSize(parseFloat(e.target.value) || 0)}
                  />
                </div>
                
                <div>
                  <Label htmlFor="unit">Unit</Label>
                  <Select
                    value={areaUnit}
                    onValueChange={setAreaUnit}
                  >
                    <SelectTrigger id="unit">
                      <SelectValue placeholder="Select unit" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="acre">Acre</SelectItem>
                      <SelectItem value="hectare">Hectare</SelectItem>
                      <SelectItem value="sqm">Square Meter</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              {showAdvanced && (
                <div className="border rounded-md p-3 bg-gray-50">
                  <h3 className="text-sm font-medium mb-2">Soil Properties (Advanced)</h3>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <Label htmlFor="ph" className="text-xs">Soil pH</Label>
                      <Input id="ph" type="number" min="0" max="14" step="0.1" placeholder="6.5" />
                    </div>
                    <div>
                      <Label htmlFor="texture" className="text-xs">Soil Type</Label>
                      <Select defaultValue="loamy">
                        <SelectTrigger id="texture" className="h-9 text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="sandy">Sandy</SelectItem>
                          <SelectItem value="loamy">Loamy</SelectItem>
                          <SelectItem value="clay">Clay</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="organic" className="text-xs">Organic Matter %</Label>
                      <Input id="organic" type="number" min="0" max="100" step="0.1" placeholder="2.5" />
                    </div>
                  </div>
                </div>
              )}
              
              <div className="flex justify-between">
                <Button 
                  variant="link" 
                  className="text-agro-green p-0"
                  onClick={() => setShowAdvanced(!showAdvanced)}
                >
                  {showAdvanced ? "Hide Advanced Options" : "Show Advanced Options"}
                </Button>
                
                <Button 
                  className="bg-agro-green hover:bg-agro-green-dark"
                  onClick={calculateFertilizer}
                >
                  Calculate
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {result && (
          <Card>
            <CardContent className="p-4">
              <h3 className="font-medium mb-4">Recommended Fertilizer Amounts</h3>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                  <div className="text-sm">Nitrogen (N):</div>
                  <div className="text-sm font-medium">{result.nitrogen.amount.toFixed(1)} kg</div>
                  
                  <div className="text-sm">Phosphorus (P):</div>
                  <div className="text-sm font-medium">{result.phosphorus.amount.toFixed(1)} kg</div>
                  
                  <div className="text-sm">Potassium (K):</div>
                  <div className="text-sm font-medium">{result.potassium.amount.toFixed(1)} kg</div>
                  
                  <div className="text-sm font-medium pt-2 border-t">Total Amount:</div>
                  <div className="text-sm font-medium pt-2 border-t">{result.total.amount.toFixed(1)} kg</div>
                  
                  <div className="text-sm font-medium">Estimated Cost:</div>
                  <div className="text-sm font-medium">₹{result.total.cost.toFixed(2)}</div>
                </div>
                
                <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-sm">
                  <h4 className="font-medium text-yellow-800 mb-1">Application Advice</h4>
                  <p className="text-yellow-800">
                    For {selectedCrop}, apply nitrogen in 2-3 split doses. Apply phosphorus and potassium as basal dose before planting.
                  </p>
                </div>
                
                <div className="flex justify-center">
                  <Button
                    variant="outline"
                    onClick={() => console.log("View fertilizer products clicked")}
                  >
                    View Recommended Products
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
      
      <Navigation />
    </div>
  );
};

export default FertilizerCalculator;
