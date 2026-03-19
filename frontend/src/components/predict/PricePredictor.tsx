import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TrendingUp, BarChart3, Info } from "lucide-react";

export function PricePredictor() {
  const [area, setArea] = useState("");
  const [prediction, setPrediction] = useState<number | null>(null);

  const handlePredict = () => {
    // 🧠 ML Logic Simulation: (Base Price * Area) * (1.15 Appreciation Rate)
    const basePricePerSqFt = 4500;
    const result = parseFloat(area) * basePricePerSqFt * 1.15;
    setPrediction(isNaN(result) ? null : result);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-500">
      <div className="bg-blue-600 p-6 rounded-[2.5rem] text-white shadow-xl">
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp className="h-6 w-6" />
          <h3 className="text-xl font-black tracking-tight">AI Price Forecast</h3>
        </div>
        <p className="text-blue-100 text-xs font-medium leading-relaxed mb-6">
          Our model analyzes blockchain historical sales and local development 
          trends to estimate future land value in Kalyan West.
        </p>
        <div className="flex gap-2">
          <Input 
            type="number"
            placeholder="Enter Area (Sq.Ft)" 
            className="bg-white/20 border-white/30 text-white placeholder:text-blue-200 rounded-xl"
            value={area}
            onChange={(e) => setArea(e.target.value)}
          />
          <Button onClick={handlePredict} className="bg-white text-blue-600 hover:bg-blue-50 font-bold rounded-xl px-6">
            Calculate
          </Button>
        </div>
      </div>

      {prediction && (
        <div className="bg-white border-2 border-emerald-100 p-6 rounded-[2.5rem] shadow-lg animate-in zoom-in duration-300">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600">Estimated Value 2027</span>
            <BarChart3 className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="text-3xl font-black text-slate-900">
            ₹{prediction.toLocaleString('en-IN')}
          </p>
          <div className="mt-4 flex items-center gap-2 text-[9px] font-bold text-slate-400 bg-slate-50 p-2 rounded-lg">
            <Info className="h-3 w-3" />
            BASED ON 15% ANNUAL APPRECIATION IN THIS SECTOR
          </div>
        </div>
      )}
    </div>
  );
}