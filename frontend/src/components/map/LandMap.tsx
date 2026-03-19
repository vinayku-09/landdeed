import { useEffect } from "react";
import { MapContainer, TileLayer, Polygon, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { Button } from "@/components/ui/button";

// 1. Helper component to handle auto-zooming/moving the camera
function MapController({ center }: { center: [number, number] | null }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, 16, { duration: 1.5 }); // Smooth zoom to the selected land
    }
  }, [center, map]);
  return null;
}

const mockBlockchainLands = [
  {
    id: "0x7a...4F9",
    owner: "0x12...8A2",
    price: "4.5 ETH",
    status: "For Sale",
    polygon: [[19.2403, 73.1305], [19.2415, 73.1310], [19.2410, 73.1325], [19.2395, 73.1315]] as [number, number][], 
  },
  {
    id: "0x3c...9E2",
    owner: "0x55...1B1",
    price: "2.1 ETH",
    status: "Pending",
    polygon: [[19.2420, 73.1330], [19.2430, 73.1335], [19.2425, 73.1350], [19.2410, 73.1340]] as [number, number][], 
  }
];

// 2. Accept activePropertyId as a prop from App.tsx
export function LandMap({ activePropertyId }: { activePropertyId?: string | null }) {
  
  // Find coordinates of the property being added/claimed
  const activeLand = mockBlockchainLands.find(l => l.id === activePropertyId);
  const flyToCenter = activeLand ? activeLand.polygon[0] : null;

  return (
    <div className="group relative h-full w-full bg-slate-100 overflow-hidden">
      
      {/* Status Overlay */}
      <div className="absolute top-3 right-3 z-20">
        <div className="flex items-center gap-2 rounded-full border border-white/40 bg-white/70 px-3 py-1 shadow-lg backdrop-blur-md dark:bg-zinc-900/70">
          <span className={`h-1.5 w-1.5 rounded-full animate-pulse ${activePropertyId ? 'bg-amber-500' : 'bg-emerald-500'}`} />
          <span className="text-[9px] font-black uppercase tracking-tighter text-slate-600 dark:text-slate-300">
            {activePropertyId ? "Action: Locating..." : "Node: Active"}
          </span>
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none z-10 rounded-[2rem] ring-1 ring-inset ring-black/5" />
      
      <MapContainer 
        center={[19.2415, 73.1325]} 
        zoom={14} 
        zoomControl={false}
        className="h-full w-full"
      >
        {/* The Camera Controller */}
        <MapController center={flyToCenter} />

        <TileLayer
          attribution='&copy; OpenStreetMap'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />

        {mockBlockchainLands.map((land, index) => {
          const isActive = land.id === activePropertyId;

          return (
            <Polygon 
              key={index} 
              positions={land.polygon} 
              pathOptions={{ 
                // Color logic: Blue for sale, Amber for pending, and Bright Gold if just selected
                color: isActive ? "#fbbf24" : (land.status === "For Sale" ? "#3b82f6" : "#f59e0b"), 
                fillColor: isActive ? "#fbbf24" : (land.status === "For Sale" ? "#3b82f6" : "#f59e0b"),
                fillOpacity: isActive ? 0.6 : 0.25,
                weight: isActive ? 4 : 2,
                dashArray: land.status === "Pending" || isActive ? "4, 8" : "0"
              }}
            >
              <Popup className="neo-popup">
                <div className="font-sans p-1 min-w-[140px]">
                  <div className="flex justify-between items-center mb-2">
                    <span className={`text-[8px] font-black uppercase px-1.5 py-0.5 rounded-md ${
                      land.status === "For Sale" ? "bg-blue-100 text-blue-600" : "bg-amber-100 text-amber-600"
                    }`}>
                      {isActive ? "Your Selection" : land.status}
                    </span>
                    <span className="text-[10px] font-bold text-slate-900">{land.price}</span>
                  </div>
                  <h3 className="text-[10px] font-black tracking-tight text-slate-800">DEED: {land.id}</h3>
                  <Button size="sm" className="mt-2 h-6 w-full rounded-md bg-slate-900 text-[9px] font-bold">
                    {isActive ? "Verify Aadhar" : "View On-Chain"}
                  </Button>
                </div>
              </Popup>
            </Polygon>
          )
        })}
      </MapContainer>

      <div className="absolute bottom-3 left-3 z-20 flex items-center gap-2 rounded-xl bg-slate-900/90 px-3 py-1.5 shadow-xl backdrop-blur-sm">
        <span className="text-[10px] font-bold text-white tracking-tight italic">
          Kalyan West <span className="text-slate-400 font-normal ml-1">Live Node</span>
        </span>
      </div>
    </div>
  );
}
