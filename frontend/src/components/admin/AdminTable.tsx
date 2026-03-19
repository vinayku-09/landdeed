import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle, Shield, User, MapPin } from "lucide-react";

export function AdminTable() {
  const [pending, setPending] = useState([]);

  // 1. Fetch all property claims waiting for approval
  const loadPending = async () => {
    const res = await fetch("http://localhost:8000/api/admin/pending");
    const data = await res.json();
    setPending(data);
  };

  // 2. Approve and trigger the Blockchain Hash
  const handleApprove = async (id: number) => {
    const res = await fetch(`http://localhost:8000/api/admin/approve/${id}`, {
      method: "POST"
    });
    if (res.ok) {
      const result = await res.json();
      alert(`Success! Blockchain Hash: ${result.blockchain_record}`);
      loadPending(); // Refresh the list
    }
  };

  useEffect(() => { loadPending(); }, []);

  return (
    <div className="w-full max-w-5xl mx-auto mt-10 p-8 bg-white/70 backdrop-blur-2xl rounded-[3rem] shadow-2xl border border-white">
      <div className="flex items-center justify-between mb-8 px-4">
        <div>
          <h2 className="text-2xl font-black tracking-tighter text-slate-900">Registry Approvals</h2>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Aadhar Verified Node</p>
        </div>
        <div className="h-10 w-10 bg-slate-900 rounded-xl flex items-center justify-center">
          <Shield className="text-white h-5 w-5" />
        </div>
      </div>

      <div className="grid gap-4">
        {pending.map((item) => (
          <div key={item.id} className="group flex items-center justify-between p-6 bg-white rounded-2xl border border-slate-100 transition-all hover:shadow-lg hover:border-blue-100">
            <div className="flex items-center gap-6">
              <div className="flex flex-col">
                <span className="flex items-center gap-1 text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">
                  <User className="h-3 w-3" /> {item.owner_name}
                </span>
                <span className="text-sm font-bold text-slate-500">Aadhar: {item.aadhar}</span>
              </div>
              <div className="h-8 w-[1px] bg-slate-100" />
              <div className="flex flex-col">
                <span className="flex items-center gap-1 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                  <MapPin className="h-3 w-3" /> Property ID
                </span>
                <span className="text-sm font-black text-slate-900">{item.property_number}</span>
              </div>
            </div>

            <Button 
              onClick={() => handleApprove(item.id)}
              className="bg-slate-900 hover:bg-blue-600 text-white font-bold rounded-xl px-6 py-5 transition-all flex gap-2"
            >
              <CheckCircle className="h-4 w-4" /> Approve Sale
            </Button>
          </div>
        ))}

        {pending.length === 0 && (
          <div className="text-center py-20 bg-slate-50/50 rounded-3xl border-2 border-dashed border-slate-100">
            <p className="text-sm font-bold text-slate-400">All property records are currently up-to-date.</p>
          </div>
        )}
      </div>
    </div>
  );
}