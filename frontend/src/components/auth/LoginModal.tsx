import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Fingerprint, Loader2, ShieldAlert } from "lucide-react";

export function LoginModal({ onLoginSuccess }: { onLoginSuccess: (user: any) => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loginMode, setLoginMode] = useState("citizen");
  
  const [formData, setFormData] = useState({
    identifier: "", // Can be Aadhar OR Admin ID
    password: ""
  });

  const handleLogin = async () => {
    if (!formData.identifier || !formData.password) {
      alert("Please enter all fields.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(`http://localhost:8000/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // We send "identifier" as "aadhar" because the backend expects that key
        body: JSON.stringify({ 
          aadhar: formData.identifier, 
          password: formData.password 
        })
      });

      if (response.ok) {
        const userData = await response.json();
        onLoginSuccess(userData);
        setIsOpen(false);
      } else {
        const errorData = await response.json();
        alert(errorData.detail || "Login failed. Check your credentials.");
      }
    } catch (error) {
      alert("Network Error: Could not reach backend.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" className="font-bold text-slate-500 hover:text-blue-600 rounded-2xl">
          Log In
        </Button>
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-[400px] rounded-[2.5rem] border-none bg-white/95 backdrop-blur-2xl shadow-2xl">
        <DialogHeader className="items-start text-left">
          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white shadow-lg">
            {loginMode === "citizen" ? <Fingerprint className="h-5 w-5" /> : <ShieldAlert className="h-5 w-5 text-amber-400" />}
          </div>
          <DialogTitle className="text-2xl font-black tracking-tighter">Welcome Back</DialogTitle>
          <DialogDescription className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Access the decentralized registry
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="citizen" onValueChange={setLoginMode} className="w-full mt-2">
          <TabsList className="grid w-full grid-cols-2 bg-slate-100 rounded-xl p-1 mb-4">
            <TabsTrigger value="citizen" className="rounded-lg text-xs font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm">Citizen</TabsTrigger>
            <TabsTrigger value="admin" className="rounded-lg text-xs font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm">Land Officer</TabsTrigger>
          </TabsList>

          <div className="grid gap-4 py-2">
            {/* Dynamic Identifier Field based on Tab */}
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                {loginMode === "citizen" ? "Aadhar Number" : "Admin ID"}
              </Label>
              <Input 
                placeholder={loginMode === "citizen" ? "1234 5678 9012" : "ADMIN123"} 
                className="h-12 rounded-xl border-slate-200 bg-slate-50/50 px-4 text-sm font-bold tracking-widest" 
                value={formData.identifier}
                onChange={(e) => setFormData({...formData, identifier: e.target.value})}
              />
            </div>
            
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Password</Label>
              <Input 
                type="password"
                placeholder="••••••••" 
                className="h-12 rounded-xl border-slate-200 bg-slate-50/50 px-4 text-sm font-bold tracking-[0.2em]" 
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>

            <Button onClick={handleLogin} className="h-12 w-full bg-blue-600 hover:bg-blue-700 font-bold rounded-xl shadow-lg shadow-blue-600/20 mt-4" disabled={isLoading}>
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Authenticate Identity"}
            </Button>
          </div>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}