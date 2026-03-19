import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, FileText, CheckCircle, Clock } from "lucide-react";

export function MyProperties() {
  const [myProps, setMyProps] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMine = async () => {
      const userString = localStorage.getItem("landeed_user");
      if (!userString) return;
      const user = JSON.parse(userString);

      try {
        const res = await fetch(`http://localhost:8000/api/property/my-properties/${user.id}`);
        if (res.ok) setMyProps(await res.json());
      } catch (error) {
        console.error("Failed to fetch properties");
      } finally {
        setIsLoading(false);
      }
    };
    fetchMine();
  }, []);

  if (isLoading) return <Loader2 className="h-8 w-8 animate-spin mx-auto mt-10 text-blue-600" />;

  if (myProps.length === 0) return <p className="text-slate-500 font-bold mt-10">You have no claimed properties.</p>;

  return (
    <div className="grid gap-4 mt-6 w-[800px]">
      <h3 className="font-black text-xl tracking-tighter text-slate-800">My Portfolio</h3>
      {myProps.map((prop) => (
        <Card key={prop.id} className="rounded-2xl border-slate-100 shadow-md">
          <CardContent className="p-4 flex justify-between items-center">
            <div>
              <p className="font-black text-lg text-slate-900">{prop.property_number}</p>
              <a href={prop.document_url} target="_blank" className="text-xs text-blue-500 font-bold flex items-center gap-1 hover:underline">
                <FileText className="h-3 w-3" /> View Submitted Document
              </a>
            </div>
            
            <div className="text-right">
              {prop.status === "APPROVED" ? (
                <span className="flex items-center gap-1 text-emerald-500 font-black text-sm bg-emerald-50 px-3 py-1 rounded-lg">
                  <CheckCircle className="h-4 w-4" /> APPROVED
                </span>
              ) : (
                <span className="flex items-center gap-1 text-amber-500 font-black text-sm bg-amber-50 px-3 py-1 rounded-lg">
                  <Clock className="h-4 w-4" /> PENDING ADMIN
                </span>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}