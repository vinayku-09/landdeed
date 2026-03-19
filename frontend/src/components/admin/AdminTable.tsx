import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, CheckCircle, ShieldAlert, MapPin, ArrowRightLeft } from "lucide-react";

export function AdminTable() {
  const [view, setView] = useState<"claims" | "transfers">("claims");
  const [items, setItems] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [processingId, setProcessingId] = useState<number | null>(null);

  useEffect(() => {
    fetchData();
  }, [view]);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const endpoint = view === "claims" ? "/api/admin/pending" : "/api/admin/transfers";
      const res = await fetch(`http://localhost:8000${endpoint}`);
      if (res.ok) setItems(await res.json());
    } catch (error) {
      console.error("Failed to fetch admin queue");
    } finally {
      setIsLoading(false);
    }
  };

  const handleApprove = async (propId: number) => {
    setProcessingId(propId);
    try {
      const endpoint = view === "claims" ? `/api/admin/approve/${propId}` : `/api/admin/approve-transfer/${propId}`;
      const res = await fetch(`http://localhost:8000${endpoint}`, { method: "POST" });
      const data = await res.json();

      if (res.ok) {
        alert(`✅ Approved & Anchored!\nHash: ${data.blockchain_record}`);
        setItems((prev) => prev.filter((p) => p.id !== propId));
      } else {
        alert(`❌ Failed: ${data.detail}`);
      }
    } catch (error) {
      alert("Network Error: Could not connect to Blockchain.");
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Dashboard Toggle */}
      <div className="flex gap-4 p-2 bg-slate-200/50 rounded-2xl w-fit">
        <Button onClick={() => setView("claims")} variant={view === "claims" ? "default" : "ghost"} className="rounded-xl font-black text-xs uppercase tracking-widest">
          New Land Claims
        </Button>
        <Button onClick={() => setView("transfers")} variant={view === "transfers" ? "default" : "ghost"} className="rounded-xl font-black text-xs uppercase tracking-widest">
          Marketplace Sales
        </Button>
      </div>

      <div className="bg-white rounded-[3rem] border border-slate-100 shadow-xl overflow-hidden min-h-[300px]">
        {isLoading ? (
          <div className="flex justify-center p-12"><Loader2 className="h-10 w-10 animate-spin text-blue-600" /></div>
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12">
            <ShieldAlert className="h-16 w-16 text-slate-200 mb-4" />
            <h3 className="text-xl font-black text-slate-800 tracking-tighter">Queue Empty</h3>
            <p className="text-slate-500 font-medium">No pending {view} require approval.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-black uppercase tracking-widest text-slate-400">
                  <th className="p-6">Property ID</th>
                  <th className="p-6">{view === "claims" ? "Citizen Name" : "Transfer Details"}</th>
                  <th className="p-6">Aadhar Verification</th>
                  <th className="p-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-6">
                      <div className="flex items-center gap-2 font-black text-slate-900">
                        <MapPin className="h-4 w-4 text-blue-500" /> PID: {item.property_number}
                      </div>
                    </td>
                    
                    <td className="p-6">
                      {view === "claims" ? (
                        <span className="font-bold text-slate-700">{item.owner_name}</span>
                      ) : (
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-red-500">{item.current_owner}</span>
                          <ArrowRightLeft className="h-4 w-4 text-slate-300" />
                          <span className="font-bold text-emerald-500">{item.buyer_name}</span>
                          <span className="bg-slate-100 text-slate-600 text-[10px] px-2 py-1 rounded-md font-black ml-2">₹{item.price}</span>
                        </div>
                      )}
                    </td>

                    <td className="p-6 font-mono text-xs font-bold text-slate-500 tracking-widest">
                      {view === "claims" ? `XXXX-XXXX-${item.aadhar.slice(-4)}` : `XXXX-XXXX-${item.buyer_aadhar.slice(-4)}`}
                    </td>
                    
                    <td className="p-6 text-right">
                      <Button onClick={() => handleApprove(item.id)} disabled={processingId === item.id} className="rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-black shadow-lg shadow-emerald-500/20">
                        {processingId === item.id ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Mining...</> : <><CheckCircle className="mr-2 h-4 w-4" /> Approve & Anchor</>}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}