import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin } from "lucide-react";

export function ClaimProperty({ userId, onClaimSuccess }: { userId: number, onClaimSuccess: (id: string) => void }) {
  const [propertyId, setPropertyId] = useState("");
  const [loading, setLoading] = useState(false);

  const handleClaim = async () => {
    setLoading(true);
    // 1. Tell the Backend to connect this User to this Property ID
    const res = await fetch("http://localhost:8000/api/property/claim", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prop_num: propertyId, user_id: userId })
    });

    if (res.ok) {
      // 2. Tell the Map to highlight this ID
      onClaimSuccess(propertyId);
      alert("Property Claimed! Waiting for Admin Approval.");
    } else {
      alert("Error claiming property.");
    }
    setLoading(false);
  };

  return (
    <div className="p-6 bg-white/80 backdrop-blur-md rounded-[2.5rem] shadow-2xl border border-white/20 w-full max-w-sm">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="p-2 bg-blue-100 rounded-lg">
            <MapPin className="h-4 w-4 text-blue-600" />
          </div>
          <h3 className="text-sm font-black uppercase tracking-tighter text-slate-900">Add Property</h3>
        </div>
        
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Enter Unique ID</p>
        <Input 
          placeholder="e.g. 0x7a...4F9" 
          value={propertyId}
          onChange={(e) => setPropertyId(e.target.value)}
          className="h-12 rounded-xl border-slate-200 font-bold"
        />
        
        <Button 
          onClick={handleClaim} 
          disabled={loading}
          className="h-12 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all"
        >
          {loading ? "Locating..." : "Identify & Claim"}
        </Button>
      </div>
    </div>
  );
}