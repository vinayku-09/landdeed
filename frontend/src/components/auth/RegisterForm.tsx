import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Loader2 } from "lucide-react";

export function RegisterForm() {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  
  // Form State matching your backend User schema
  const [name, setName] = useState("");
  const [aadhar, setAadhar] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");

  // Step 1: Call Backend to Send OTP
  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    if (aadhar.length !== 12) return alert("Aadhar must be exactly 12 digits.");
    if (mobile.length < 10) return alert("Please enter a valid mobile number.");
    
    setIsLoading(true);
    try {
      // Calls your Express GET /api/send-otp/:mobile endpoint
      const response = await fetch(`http://localhost:8000/api/send-otp/${mobile}`);
      
      if (response.ok) {
        setStep(2);
      } else {
        alert("Failed to send OTP. Please try again.");
      }
    } catch (error) {
      alert("Backend server is not responding. Is it running on port 8000?");
    } finally {
      setIsLoading(false);
    }
  };

  // Step 2: Call Backend to Register User
  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 6) return alert("OTP must be exactly 6 digits.");

    setIsLoading(true);
    try {
      // Calls your Express POST /api/register endpoint
      const response = await fetch("http://localhost:8000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name,
          aadhar: aadhar,
          mobile: mobile,
          password: password,
          otp: otp
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Registration Successful! Welcome to Landeed.");
        // Redirect logic goes here (e.g., window.location.reload() or router.push('/'))
      } else {
        alert(data.detail || "Registration failed.");
      }
    } catch (error) {
      alert("Backend server is not responding.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto mt-10 shadow-lg border-none rounded-[2rem]">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-black tracking-tighter">Register on Landeed</CardTitle>
        <CardDescription className="text-xs font-bold uppercase tracking-widest text-slate-400 mt-2">
          {step === 1 
            ? "Enter your details to create an account" 
            : `Enter the 6-digit OTP sent to ${mobile}`}
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        {step === 1 ? (
          <form onSubmit={handleSendOTP} className="space-y-4">
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Full Name</Label>
              <Input 
                className="h-12 rounded-xl bg-slate-50 border-slate-100 font-bold"
                placeholder="John Doe" 
                value={name}
                onChange={(e) => setName(e.target.value)} 
                required
              />
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Aadhar Number</Label>
              <Input 
                className="h-12 rounded-xl bg-slate-50 border-slate-100 font-bold"
                placeholder="1234 5678 9012" 
                maxLength={12}
                value={aadhar}
                onChange={(e) => setAadhar(e.target.value.replace(/\D/g, ''))} 
                required
              />
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Mobile Number</Label>
              <Input 
                className="h-12 rounded-xl bg-slate-50 border-slate-100 font-bold"
                placeholder="9876543210" 
                maxLength={10}
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))} 
                required
              />
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Password</Label>
              <Input 
                type="password"
                className="h-12 rounded-xl bg-slate-50 border-slate-100 font-bold"
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)} 
                required
              />
            </div>
            <Button type="submit" className="w-full h-12 bg-slate-900 rounded-xl font-bold shadow-lg mt-4" disabled={isLoading}>
              {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Get OTP"}
            </Button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOTP} className="space-y-4">
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">One Time Password (OTP)</Label>
              <Input 
                className="h-12 rounded-xl bg-slate-50 border-slate-100 font-bold text-center tracking-widest text-xl"
                placeholder="123456" 
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))} 
                required
              />
            </div>
            <Button type="submit" className="w-full h-12 bg-green-600 hover:bg-green-700 rounded-xl font-bold shadow-lg mt-4 text-white" disabled={isLoading}>
              {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Verify & Register"}
            </Button>
            <Button 
              type="button" 
              variant="ghost" 
              className="w-full mt-2 font-bold text-slate-400" 
              onClick={() => setStep(1)}
            >
              Back to Details
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}