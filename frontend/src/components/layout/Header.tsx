import React from "react";
// UI Components
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"; 
// Auth Components
import { RegisterModal } from "../auth/RegisterModal";
import { LoginModal } from "../auth/LoginModal";
// Icons
import { Shield, LogOut, TrendingUp, ShoppingCart, Tag, FileSignature } from "lucide-react";

interface HeaderProps {
  isLoggedIn: boolean;
  isAdmin: boolean;
  onLogout: () => void;
  activeTab: string;
  setActiveTab: (value: string) => void;
  onLoginSuccess: (data: any) => void;
}

export function Header({ isLoggedIn, isAdmin, onLogout, activeTab, setActiveTab, onLoginSuccess }: HeaderProps) {
  return (
    <div className="flex justify-start pt-6 px-6 max-w-7xl mx-auto w-full">
      <header className="flex h-20 w-full items-center justify-between rounded-[2.5rem] border border-white/40 bg-white/40 px-8 shadow-sm backdrop-blur-xl ring-1 ring-black/5">
        
        {/* Left: Logo & Nav */}
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 shadow-lg">
              <span className="text-lg font-black text-white italic">L</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tighter leading-none">LANDEED</span>
              <span className="text-[7px] font-bold text-blue-600 tracking-[0.2em] uppercase mt-1">Blockchain Lab</span>
            </div>
          </div>

          {/* 🎯 Separated Header Navigation Tabs */}
          {isLoggedIn && !isAdmin && (
            <Tabs 
              value={activeTab} 
              onValueChange={setActiveTab} 
              className="bg-slate-200/50 p-1 rounded-2xl"
            >
              <TabsList className="h-10 bg-transparent gap-1">
                <TabsTrigger value="buy" className="rounded-xl px-4 text-[10px] font-black uppercase tracking-widest flex gap-2 data-[state=active]:bg-white data-[state=active]:text-slate-900">
                  <ShoppingCart className="h-3.5 w-3.5" /> Buy
                </TabsTrigger>
                <TabsTrigger value="sell" className="rounded-xl px-4 text-[10px] font-black uppercase tracking-widest flex gap-2 data-[state=active]:bg-white data-[state=active]:text-slate-900">
                  <Tag className="h-3.5 w-3.5" /> Sell
                </TabsTrigger>
                <TabsTrigger value="register" className="rounded-xl px-4 text-[10px] font-black uppercase tracking-widest flex gap-2 data-[state=active]:bg-white data-[state=active]:text-slate-900">
                  <FileSignature className="h-3.5 w-3.5" /> Register Land
                </TabsTrigger>
                <TabsTrigger value="predict" className="rounded-xl px-4 text-[10px] font-black uppercase tracking-widest flex gap-2 text-blue-600 data-[state=active]:bg-white data-[state=active]:text-blue-700">
                  <TrendingUp className="h-3.5 w-3.5" /> Predict
                </TabsTrigger>
              </TabsList>
            </Tabs>
          )}
        </div>

        {/* Right: Auth & Admin Badge */}
        <div className="flex items-center gap-4">
          {isLoggedIn ? (
            <div className="flex items-center gap-4">
              {isAdmin && (
                <div className="flex items-center gap-2 bg-amber-50 text-amber-700 px-4 py-1.5 rounded-full border border-amber-200">
                  <Shield className="h-3 w-3" />
                  <span className="text-[9px] font-black uppercase tracking-widest">Admin Authority</span>
                </div>
              )}
              <Button onClick={onLogout} variant="ghost" className="font-bold text-slate-500 hover:text-red-500 hover:bg-red-50 rounded-2xl flex gap-2">
                <LogOut className="h-4 w-4" /> 
                <span className="text-[10px] font-black uppercase tracking-widest">Exit</span>
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <LoginModal onLoginSuccess={onLoginSuccess} />
              <div className="h-4 w-[1px] bg-slate-200" />
              <RegisterModal />
            </div>
          )}
        </div>
      </header>
    </div>
  );
}

export default Header;