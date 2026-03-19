import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { MapPin, Loader2, PlusCircle, FileText } from "lucide-react";

export function ClaimProperty() {
  const [propertyNumber, setPropertyNumber] = useState("");
  const [documentUrl, setDocumentUrl] = useState(""); // 🟢 NEW STATE
  const [isLoading, setIsLoading] = useState(false);

  const handleClaim = async () => {
    if (!propertyNumber || !documentUrl) return alert("Please enter PID and provide a Document Link");

    const userString = localStorage.getItem("landeed_user");
    if (!userString) return alert("Please log in as a citizen first!");
    const user = JSON.parse(userString);

    if (user.is_admin) return alert("Admins cannot claim property.");

    setIsLoading(true);
    try {
      const res = await fetch("http://localhost:8000/api/property/claim", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          property_number: propertyNumber,
          user_id: user.id,
          document_url: documentUrl // 🟢 SENDING DOCUMENT TO BACKEND
        })
      });

      const data = await res.json();

      if (res.ok) {
        alert("✅ Property Claim Submitted with Document!");
        setPropertyNumber(""); 
        setDocumentUrl("");
      } else {
        alert(`❌ Error: ${data.detail}`);
      }
    } catch (error) {
      alert("Network Error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="rounded-[2.5rem] border-slate-100 shadow-xl overflow-hidden w-[800px] h-[300px] mt-6 flex flex-row">
      <CardHeader className="bg-slate-50 border-r border-slate-100 w-[40%] h-full flex flex-col justify-center p-8">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 shadow-inner">
          <MapPin className="h-7 w-7" />
        </div>
        <CardTitle className="text-3xl font-black tracking-tighter text-slate-900">Claim Land</CardTitle>
        <CardDescription className="text-sm font-bold text-slate-500 mt-2 leading-relaxed">
          Submit your Property ID and legal deed (7/12 or Sale Deed) for Admin verification.
        </CardDescription>
      </CardHeader>
      
      <CardContent className="w-[60%] h-full p-8 flex flex-col justify-center space-y-4 bg-white">
        <div className="flex gap-4">
          <div className="space-y-2 flex-1">
            <Label className="text-[11px] font-black uppercase tracking-widest text-slate-400">Property ID</Label>
            <Input
              placeholder="KALYAN-001"
              className="h-12 rounded-2xl border-2 border-slate-100 bg-slate-50/50 px-4 text-sm font-black tracking-widest uppercase focus:border-blue-500 focus:bg-white"
              value={propertyNumber}
              onChange={(e) => setPropertyNumber(e.target.value.toUpperCase())}
            />
          </div>
          
          <div className="space-y-2 flex-1">
            <Label className="text-[11px] font-black uppercase tracking-widest text-slate-400">Document Link</Label>
            <div className="relative">
              <FileText className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
              <Input
                placeholder="Drive or IPFS Link"
                className="h-12 pl-10 rounded-2xl border-2 border-slate-100 bg-slate-50/50 text-sm font-bold focus:border-blue-500 focus:bg-white"
                value={documentUrl}
                onChange={(e) => setDocumentUrl(e.target.value)}
              />
            </div>
          </div>
        </div>

        <Button
          onClick={handleClaim}
          disabled={isLoading}
          className="w-full h-12 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black shadow-lg shadow-blue-600/20"
        >
          {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <><PlusCircle className="mr-2 h-5 w-5" /> Submit for Verification</>}
        </Button>
      </CardContent>
    </Card>
  );
}