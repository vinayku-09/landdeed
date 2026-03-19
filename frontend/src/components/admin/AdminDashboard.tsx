import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ShieldCheck, ExternalLink, XCircle } from "lucide-react";

export function AdminDashboard() {
  const [pendingProperties, setPendingProperties] = useState([]);

  // Fetch pending properties from FastAPI
  const fetchPending = async () => {
    const res = await fetch("http://localhost:8000/api/admin/pending");
    const data = await res.json();
    setPendingProperties(data);
  };

  const handleApprove = async (propId: number) => {
    const res = await fetch(`http://localhost:8000/api/admin/approve/${propId}`, {
      method: "POST"
    });
    if (res.ok) {
      alert("Property Anchored to Blockchain!");
      fetchPending(); // Refresh list
    }
  };

  useEffect(() => { fetchPending(); }, []);

  return (
    <div className="p-10 max-w-5xl mx-auto bg-white rounded-[3rem] shadow-2xl mt-10">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-black tracking-tighter">Admin Control Node</h2>
        <span className="bg-emerald-100 text-emerald-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
          Secure Session
        </span>
      </div>

      <div className="space-y-4">
        {pendingProperties.map((prop) => (
          <div key={prop.id} className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100">
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Owner: {prop.owner_name}</p>
              <h3 className="text-lg font-bold text-slate-900">Parcel ID: {prop.property_number}</h3>
            </div>
            
            <div className="flex gap-3">
              <Button variant="outline" className="rounded-xl font-bold text-xs">
                <ExternalLink className="w-4 h-4 mr-2" /> View Deed
              </Button>
              <Button onClick={() => handleApprove(prop.id)} className="bg-blue-600 hover:bg-blue-700 rounded-xl font-bold text-xs">
                <ShieldCheck className="w-4 h-4 mr-2" /> Approve & Anchor
              </Button>
            </div>
          </div>
        ))}
        {pendingProperties.length === 0 && <p className="text-center text-slate-400 font-medium py-10">No pending approvals found.</p>}
      </div>
    </div>
  );
}