import React, { useState, useEffect } from "react";
// UI Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
// Icons
import { Shield, LayoutDashboard, Loader2, CheckCircle2, ShoppingCart, Tag, FileSignature, TrendingUp } from "lucide-react";
// Project Components
import { Header } from "./components/layout/Header";
import { AdminTable } from "./components/admin/AdminTable";
import { LandMap } from "./components/map/LandMap";
import { ClaimProperty } from "./components/property/ClaimProperty";
import { MyProperties } from "./components/property/MyProperties"; // 🟢 ADDED IMPORT
import { LoginModal } from "./components/auth/LoginModal";
import { RegisterModal } from "./components/auth/RegisterModal";
import { PricePredictor } from "./components/predict/PricePredictor";
import { Marketplace } from "./components/property/Marketplace"; 

interface UserProfile {
  id: number;
  name: string;
  is_admin: boolean;
  aadhar: string;
}

function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [activeTab, setActiveTab] = useState("buy");
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  // State for the new "Sell" Form
  const [sellPropId, setSellPropId] = useState("");
  const [sellPrice, setSellPrice] = useState("");
  const [isSelling, setIsSelling] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem("landeed_user");
    if (savedUser) setUser(JSON.parse(savedUser));
    setIsInitializing(false);
  }, []);

  const handleLoginSuccess = (userData: UserProfile) => {
    setUser(userData);
    localStorage.setItem("landeed_user", JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("landeed_user");
    setActiveTab("buy");
    setSelectedPropertyId(null);
  };

  // Function to submit a property for sale
  const handleSellSubmit = async () => {
    if (!sellPropId || !sellPrice) return alert("Please fill in both fields.");
    setIsSelling(true);
    try {
      const res = await fetch(`http://localhost:8000/api/property/sell/${sellPropId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ price: sellPrice, user_id: user?.id })
      });
      const data = await res.json();
      alert(data.message || data.detail);
      
      // If successful, take them to the market to see it!
      if (res.ok) {
        setSellPropId("");
        setSellPrice("");
        setActiveTab("buy"); 
      }
    } catch (e) {
      alert("Error connecting to server.");
    } finally {
      setIsSelling(false);
    }
  };

  if (isInitializing) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="h-10 w-10 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col font-sans text-slate-900">
      <Header 
        isLoggedIn={!!user} 
        isAdmin={user?.is_admin || false} 
        onLogout={handleLogout}
        activeTab={activeTab}
        setActiveTab={setActiveTab} 
        onLoginSuccess={handleLoginSuccess}
      />

      <main className="flex-grow container mx-auto px-6 py-10 max-w-7xl">
        
        {!user?.is_admin ? (
          <div className="flex flex-col lg:flex-row gap-12 animate-in fade-in duration-700">
            
            {/* Left Column: Dynamic Content */}
            <div className="flex-1 space-y-8 pt-4">
              {!user ? (
                /* 🟢 GUEST VIEW (Now Includes Predictor!) 🟢 */
                <div className="space-y-12">
                  <div className="space-y-8">
                    <div className="space-y-4">
                      <h1 className="text-7xl font-black tracking-tighter leading-[0.85] text-slate-900">
                        Secure Your <br/><span className="text-blue-600">Land Legacy.</span>
                      </h1>
                      <p className="text-slate-500 font-medium max-w-md text-lg leading-relaxed">
                        Kalyan's first decentralized registry. Verify ownership via Aadhar and anchor it to a tamper-proof blockchain.
                      </p>
                    </div>

                    <div className="flex flex-col gap-4">
                      <div className="flex items-center gap-4">
                        <LoginModal onLoginSuccess={handleLoginSuccess} />
                        <RegisterModal />
                      </div>
                      
                      <div className="pt-6 space-y-3">
                        {["Immutable Blockchain Records", "Aadhar-Verified Ownership", "Real-time Land Map Tracking"].map((feature, i) => (
                          <div key={i} className="flex items-center gap-2 text-slate-400 font-bold text-[10px] uppercase tracking-widest">
                            <CheckCircle2 className="h-4 w-4 text-emerald-500" /> {feature}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* The Predictor is now directly on the Guest Home Page */}
                  <div className="pt-8 border-t border-slate-200/60">
                    <div className="flex items-center gap-3 mb-6">
                      <TrendingUp className="h-6 w-6 text-blue-600" />
                      <h3 className="text-2xl font-black tracking-tighter">Market Predictor</h3>
                    </div>
                    <PricePredictor />
                  </div>
                </div>
              ) : (
                /* USER VIEW */
                <div className="space-y-8">
                  <div className="space-y-2">
                    <h2 className="text-5xl font-black tracking-tighter">Welcome, {user.name.split(' ')[0]}</h2>
                    <span className="bg-blue-50 text-blue-700 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest border border-blue-100">
                      Session Active: {user.aadhar}
                    </span>
                  </div>

                  {/* 🟢 SEPARATED TAB LOGIC 🟢 */}
                  {activeTab === "predict" ? (
                    <PricePredictor /> 
                  ) : activeTab === "buy" ? (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <ShoppingCart className="h-8 w-8 text-blue-600" />
                          <h2 className="text-3xl font-black tracking-tighter">Marketplace</h2>
                        </div>
                      </div>
                      <Marketplace />
                    </div>
                  ) : activeTab === "sell" ? (
                    <div className="space-y-6">
                      <div className="flex items-center gap-3">
                        <Tag className="h-8 w-8 text-blue-600" />
                        <h2 className="text-3xl font-black tracking-tighter">List Land for Sale</h2>
                      </div>
                      <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-slate-100 ring-1 ring-slate-200/10 space-y-6">
                        <p className="text-sm font-bold text-slate-500">
                          Enter your Database Property ID and asking price to list your land on the public marketplace.
                        </p>
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Property Database ID</Label>
                            <Input placeholder="e.g. 1" value={sellPropId} onChange={(e) => setSellPropId(e.target.value)} className="h-12 rounded-xl bg-slate-50 border-slate-200 font-bold" />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Asking Price (₹)</Label>
                            <Input placeholder="e.g. 5000000" value={sellPrice} onChange={(e) => setSellPrice(e.target.value)} className="h-12 rounded-xl bg-slate-50 border-slate-200 font-bold" />
                          </div>
                          <Button onClick={handleSellSubmit} disabled={isSelling} className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-lg shadow-blue-600/20">
                            {isSelling ? <Loader2 className="animate-spin h-4 w-4" /> : "Publish to Marketplace"}
                          </Button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    // REGISTER TAB
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <FileSignature className="h-8 w-8 text-blue-600" />
                          <h2 className="text-3xl font-black tracking-tighter">Register New Land</h2>
                        </div>
                      </div>
                      
                      {/* 🟢 CLAIM PROPERTY CARD 🟢 */}
                      <ClaimProperty />
                      
                      {/* 🟢 MY PROPERTIES LIST GOES HERE 🟢 */}
                      <MyProperties />
                      
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right Column: The Persistent Map */}
            <div className="w-full lg:w-[500px] shrink-0">
              <div className="sticky top-10 space-y-4">
                <div className="h-[480px] w-full rounded-[3.5rem] overflow-hidden shadow-2xl border-8 border-white bg-slate-200 relative group transition-all hover:shadow-blue-500/10">
                   <LandMap activePropertyId={selectedPropertyId} />
                </div>
                <div className="flex justify-between items-center px-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  <span>Kalyan Registry Node</span>
                  <span className="text-emerald-500 flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" /> Live on Ganache
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* ADMIN VIEW */
          <div className="space-y-8 animate-in slide-in-from-bottom-6 duration-700">
            <div className="flex items-center gap-3">
              <LayoutDashboard className="h-8 w-8 text-blue-600" />
              <h2 className="text-4xl font-black tracking-tighter">Officer Approval Queue</h2>
            </div>
            <AdminTable />
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="bg-white border-t border-slate-100 py-12 px-10 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-black uppercase tracking-widest text-slate-400">
          <div className="flex items-center gap-2 text-slate-900">
            <div className="h-8 w-8 bg-slate-900 rounded-lg flex items-center justify-center text-white italic">L</div>
            <span className="font-black tracking-tighter">LANDEED INFOTECH</span>
          </div>
          <div className="flex gap-10">
            <a href="#" className="hover:text-blue-600 transition-colors">Security Audit</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Privacy</a>
          </div>
          <p className="text-slate-300 italic">Blockchain Verified © 2026</p>
        </div>
      </footer>
    </div>
  );
}

export default App;