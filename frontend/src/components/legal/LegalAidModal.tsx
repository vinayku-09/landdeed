import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Fake data for property lawyers
const lawyers = [
  { 
    id: 1, 
    name: "Adv. Ramesh Sharma", 
    specialty: "Property Disputes", 
    experience: "15 Years", 
    contact: "Consult Now" 
  },
  { 
    id: 2, 
    name: "Adv. Priya Patel", 
    specialty: "Blockchain & Smart Contracts", 
    experience: "8 Years", 
    contact: "Consult Now" 
  },
  { 
    id: 3, 
    name: "Adv. Vikram Desai", 
    specialty: "Land Acquisition Act", 
    experience: "20 Years", 
    contact: "Consult Now" 
  },
];

export function LegalAidModal() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="border-amber-500 text-amber-700 hover:bg-amber-50 font-semibold">
          ⚖️ Legal Aid
        </Button>
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-2xl">Verified Legal Experts</DialogTitle>
          <DialogDescription>
            Connect with our vetted lawyers for property disputes, deed verification, and smart contract audits.
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex flex-col gap-4 mt-4">
          {lawyers.map((lawyer) => (
            <div key={lawyer.id} className="flex flex-col justify-between p-4 border rounded-lg bg-slate-50 gap-3 sm:flex-row sm:items-center">
              <div>
                <h4 className="font-bold text-slate-900">{lawyer.name}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                    {lawyer.specialty}
                  </Badge>
                  <span className="text-xs text-slate-500 font-medium">Exp: {lawyer.experience}</span>
                </div>
              </div>
              <Button size="sm" className="bg-amber-600 hover:bg-amber-700 text-white w-full sm:w-auto">
                {lawyer.contact}
              </Button>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}