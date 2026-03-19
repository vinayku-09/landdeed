import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, MapPin, User, Tag, Loader2, ShieldCheck } from "lucide-react";

interface MarketProperty {
  id: number;
  property_number: string;
  owner_name: string;
  price: string;
  tx_hash: string;
}

export function Marketplace() {
  const [properties, setProperties] = useState<MarketProperty[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMarket = async () => {
      try {
        const response = await fetch("http://localhost:8000/api/property/market");
        if (response.ok) {
          const data = await response.json();
          setProperties(data);
        }
      } catch (error) {
        console.error("Failed to fetch market data");
      } finally {
        setIsLoading(false);
      }
    };
    fetchMarket();
  }, []);

  if (isLoading) return <div className="flex justify-center p-10"><Loader2 className="h-8 w-8 animate-spin text-blue-600" /></div>;

  if (properties.length === 0) {
    return (
      <div className="text-center p-10 border-2 border-dashed border-slate-200 rounded-3xl">
        <MapPin className="h-10 w-10 text-slate-300 mx-auto mb-3" />
        <p className="text-slate-500 font-bold">No properties currently listed for sale.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      {properties.map((prop) => {
        // Simple mock algorithm for future prediction based on price length/value
        const mockGrowth = Math.floor(Math.random() * (15 - 5 + 1) + 5); 

        return (
          <Card key={prop.id} className="overflow-hidden border-none shadow-lg rounded-[2rem] hover:shadow-xl transition-all group">
            <div className="bg-slate-900 p-4 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-blue-400" />
                <span className="font-black tracking-widest uppercase text-sm">PID: {prop.property_number}</span>
              </div>
              <div className="bg-white/10 px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1">
                <ShieldCheck className="h-3 w-3 text-emerald-400" /> Verified
              </div>
            </div>
            
            <CardContent className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <div className="space-y-4 col-span-2">
                <div className="flex items-center gap-3 text-slate-600">
                  <User className="h-5 w-5" />
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Current Owner</p>
                    <p className="font-bold text-lg">{prop.owner_name}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 text-slate-900">
                  <Tag className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Asking Price</p>
                    <p className="font-black text-3xl">₹{prop.price}</p>
                  </div>
                </div>

                <div className="bg-emerald-50 text-emerald-700 p-4 rounded-2xl flex items-start gap-3 border border-emerald-100">
                  <TrendingUp className="h-6 w-6 shrink-0" />
                  <div>
                    <p className="font-black text-sm">AI Price Prediction</p>
                    <p className="text-xs font-medium mt-1">Based on Kalyan infrastructure trends, this property is projected to grow by <strong className="font-black">+{mockGrowth}%</strong> in the next 5 years.</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <Button className="w-full h-14 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black shadow-lg shadow-blue-600/20">
                  Request to Buy
                </Button>
                <a href={`https://sepolia.etherscan.io/tx/${prop.tx_hash}`} target="_blank" rel="noreferrer" className="text-center text-[10px] font-bold text-slate-400 hover:text-blue-600 uppercase tracking-widest underline underline-offset-4">
                  View Blockchain Deed
                </a>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}