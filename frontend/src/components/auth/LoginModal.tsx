import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Lock, User, Loader2 } from "lucide-react";

export function LoginModal({ onLoginSuccess }: { onLoginSuccess: (data: any) => void }) {
  const [formData, setFormData] = useState({ aadhar: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("http://localhost:8000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const data = await response.json();
        onLoginSuccess(data);
      } else {
        alert("Invalid credentials. Try again.");
      }
    } catch (error) {
      alert("Backend server is not responding.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" className="font-bold text-slate-600 hover:text-blue-600 px-6">
          Login
        </Button>
      </DialogTrigger>
      
      {/* 🛠️ This centers and cleans up that floating box from your screenshot */}
      <DialogContent className="sm:max-w-[380px] rounded-[2rem] border-none bg-white shadow-2xl p-8">
        <DialogHeader className="space-y-3 items-center text-center">
          <div className="h-12 w-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
            <Lock className="h-6 w-6" />
          </div>
          <DialogTitle className="text-2xl font-black tracking-tighter">Welcome Back</DialogTitle>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Enter Aadhar to access registry</p>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Aadhar Number</Label>
            <Input 
              placeholder="0000 0000 0000"
              className="h-12 rounded-xl bg-slate-50 border-slate-100 font-bold"
              value={formData.aadhar}
              onChange={(e) => setFormData({...formData, aadhar: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Password</Label>
            <Input 
              type="password"
              placeholder="••••••••"
              className="h-12 rounded-xl bg-slate-50 border-slate-100 font-bold"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </div>
          <Button onClick={handleLogin} className="w-full h-12 bg-slate-900 rounded-xl font-bold shadow-lg mt-2" disabled={isLoading}>
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Sign In"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}