import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { ShieldCheck, Smartphone, UserCheck, Loader2 } from "lucide-react";

export function RegisterModal() {
  const [step, setStep] = useState(1); 
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    aadhar: "",
    mobile: "", 
    password: "", // Set to empty so user can create their own
    otp: ""
  });

  // 1. Step 1 -> Step 2: Call Backend to Send OTP
  const handleRequestOTP = async () => {
    if (!formData.name || formData.aadhar.length !== 12 || formData.mobile.length < 10 || !formData.password) {
      alert("Please enter full name, 12-digit Aadhar, valid mobile number, and a password.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(`http://localhost:8000/api/send-otp/${formData.mobile}`);
      if (response.ok) {
        setStep(2);
      } else {
        alert("Failed to send OTP. Check if backend is running.");
      }
    } catch (error) {
      alert("Network Error: Could not reach backend.");
    } finally {
      setIsLoading(false);
    }
  };

  // 2. Step 2 -> Step 3: Verify OTP & Save to Database
  const handleFinalRegister = async (otpValue: string) => {
    setIsLoading(true);
    try {
      const response = await fetch(`http://localhost:8000/api/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          aadhar: formData.aadhar,
          mobile: formData.mobile,
          password: formData.password,
          otp: otpValue
        })
      });

      if (response.ok) {
        setStep(3);
        // Refresh page or redirect to dashboard after 2 seconds
        setTimeout(() => window.location.reload(), 2000);
      } else {
        const errorData = await response.json();
        alert(errorData.detail || "Registration failed. Invalid OTP.");
      }
    } catch (error) {
      alert("Error connecting to registry server.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog onOpenChange={(isOpen) => { if (!isOpen) setStep(1); }}>
      <DialogTrigger asChild>
        <Button className="rounded-2xl bg-slate-900 px-6 text-[11px] font-black uppercase tracking-widest text-white shadow-xl hover:scale-105 transition-all">
          Register
        </Button>
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-[400px] rounded-[2.5rem] border-none bg-white/95 backdrop-blur-2xl shadow-2xl">
        <DialogHeader className="items-start text-left">
          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-500/20">
            {step === 1 && <ShieldCheck className="h-5 w-5" />}
            {step === 2 && <Smartphone className="h-5 w-5" />}
            {step === 3 && <UserCheck className="h-5 w-5" />}
          </div>
          <DialogTitle className="text-2xl font-black tracking-tighter">
            {step === 1 && "Identity Registration"}
            {step === 2 && "Mobile Verification"}
            {step === 3 && "Registration Complete"}
          </DialogTitle>
          <DialogDescription className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {step === 1 && "Enter your legal details to continue"}
            {step === 2 && `6-digit code sent to ${formData.mobile}`}
            {step === 3 && "Welcome to Landeed Infotech Pvt Ltd"}
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-5 py-4">
          {step === 1 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Full Name</Label>
                <Input 
                  placeholder="Vinay Kumar Singh" 
                  className="h-12 rounded-xl border-slate-200 bg-slate-50/50 px-4 text-sm font-bold" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Aadhar Number</Label>
                <Input 
                  placeholder="1234 5678 9012" 
                  maxLength={12}
                  className="h-12 rounded-xl border-slate-200 bg-slate-50/50 px-4 text-sm font-bold tracking-[0.1em]" 
                  value={formData.aadhar}
                  onChange={(e) => setFormData({...formData, aadhar: e.target.value.replace(/\D/g, '')})}
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Mobile Number</Label>
                <Input 
                  placeholder="9819086916" 
                  maxLength={10}
                  className="h-12 rounded-xl border-slate-200 bg-slate-50/50 px-4 text-sm font-bold" 
                  value={formData.mobile}
                  onChange={(e) => setFormData({...formData, mobile: e.target.value.replace(/\D/g, '')})}
                />
              </div>
              {/* ADDED PASSWORD BOX HERE */}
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

              <Button onClick={handleRequestOTP} className="h-12 w-full bg-blue-600 font-bold rounded-xl shadow-lg shadow-blue-600/20 mt-2" disabled={isLoading}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Verify & Get OTP"}
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col items-center space-y-6 py-4">
              <InputOTP maxLength={6} onComplete={handleFinalRegister} disabled={isLoading}>
                <InputOTPGroup className="gap-2">
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <InputOTPSlot key={i} index={i} className="h-12 w-10 rounded-lg border-slate-300 font-black text-blue-600" />
                  ))}
                </InputOTPGroup>
              </InputOTP>
              {isLoading && <div className="flex items-center gap-2 text-[10px] font-bold text-blue-600 animate-pulse uppercase tracking-widest"><Loader2 className="h-3 w-3 animate-spin"/> Verifying Data...</div>}
              <Button variant="ghost" className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-blue-600">
                Resend Code
              </Button>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col items-center py-6 animate-in zoom-in duration-500">
              <div className="h-16 w-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                <UserCheck className="h-8 w-8" />
              </div>
              <p className="text-sm font-black text-slate-900 tracking-tight">Verified Successfully</p>
              <p className="text-[11px] text-slate-500 font-medium mt-1 text-center">Your identity is now anchored.<br/>Directing to Dashboard...</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}