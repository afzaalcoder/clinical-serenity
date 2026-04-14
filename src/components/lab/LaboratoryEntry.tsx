import { useState } from 'react';
import { Search, Activity, AlertCircle, CheckCircle2, Info, ChevronRight, UserCircle, Package, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { useGlobalState } from '../../context/GlobalStateContext';

export function LaboratoryEntry() {
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [metrics, setMetrics] = useState({
    hemoglobin: '14.2',
    sugar: '185',
    cholesterol: '190'
  });

  const { addRecord } = useGlobalState();

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await addRecord({
        name: 'Laboratory Findings',
        category: 'DIAGNOSTIC',
        lastUpdated: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        status: 'Active',
        metrics: metrics, // Store the metrics object
        icd10: 'Z01.7' // ICD-10 for laboratory examination
      } as any);
      
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      console.error("Failed to save findings:", error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 pb-20">
      <div className="container mx-auto px-4 pt-12">
        <div className="max-w-4xl mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">Laboratory Entry</h1>
          <p className="text-lg text-slate-500 leading-relaxed">
            Log new patient diagnostics to update historical trends. The system will automatically calculate anomalies based on clinical baselines.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            <Card className="border-none shadow-sm bg-white overflow-hidden">
              <CardHeader className="p-8 border-b border-slate-50">
                <CardTitle className="text-2xl">Vital Blood Metrics</CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-10">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Hemoglobin (G/DL)</Label>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Reference: 13.5 - 17.5</span>
                  </div>
                  <Input 
                    value={metrics.hemoglobin} 
                    onChange={(e) => setMetrics({...metrics, hemoglobin: e.target.value})}
                    className="h-14 text-xl font-bold bg-slate-100/50 border-none rounded-xl px-6" 
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Sugar (MG/DL)</Label>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Fasting Target: {"<"} 100</span>
                  </div>
                  <Input 
                    value={metrics.sugar} 
                    onChange={(e) => setMetrics({...metrics, sugar: e.target.value})}
                    className="h-14 text-xl font-bold bg-slate-100/50 border-none rounded-xl px-6" 
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Cholesterol (MG/DL)</Label>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Target: {"<"} 200</span>
                  </div>
                  <Input 
                    value={metrics.cholesterol} 
                    onChange={(e) => setMetrics({...metrics, cholesterol: e.target.value})}
                    className="h-14 text-xl font-bold bg-slate-100/50 border-none rounded-xl px-6" 
                  />
                </div>

                <div className="relative">
                  <AnimatePresence>
                    {showSuccess && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute -top-12 left-0 right-0 flex justify-center"
                      >
                        <div className="bg-emerald-500 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4" /> Results Recorded Successfully
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <Button 
                    className="w-full h-14 bg-primary hover:bg-primary/90 shadow-xl text-lg font-bold rounded-xl"
                    onClick={handleSave}
                    disabled={isSaving}
                  >
                    {isSaving ? <Loader2 className="h-6 w-6 animate-spin" /> : "Record Findings"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
               <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Live Alerts</h3>
               
               <Card className={cn(
                 "border shadow-sm transition-all duration-500",
                 Number(metrics.sugar) > 140 ? "bg-red-50 border-red-100" : "bg-emerald-50 border-emerald-100"
               )}>
                  <CardContent className="p-6 flex gap-4">
                    <div className={cn(
                      "h-10 w-10 rounded-lg flex items-center justify-center shrink-0",
                      Number(metrics.sugar) > 140 ? "bg-red-100" : "bg-emerald-100"
                    )}>
                      {Number(metrics.sugar) > 140 ? <AlertCircle className="h-5 w-5 text-red-600" /> : <CheckCircle2 className="h-5 w-5 text-emerald-600" />}
                    </div>
                    <div>
                      <h4 className={cn(
                        "font-bold mb-1",
                        Number(metrics.sugar) > 140 ? "text-red-900" : "text-emerald-900"
                      )}>
                        {Number(metrics.sugar) > 140 ? "Sugar levels are high" : "Sugar levels are normal"}
                      </h4>
                      <p className={cn(
                        "text-sm leading-relaxed",
                        Number(metrics.sugar) > 140 ? "text-red-700" : "text-emerald-700"
                      )}>
                        {Number(metrics.sugar) > 140 
                          ? "Patient indicates hyperglycemia risk. Immediate dietary review recommended."
                          : "Current fasting levels are within the healthy clinical range."}
                      </p>
                    </div>
                  </CardContent>
               </Card>

               <Card className="bg-blue-50/50 border-blue-100 border shadow-sm">
                  <CardContent className="p-6 flex gap-4">
                    <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-blue-900 mb-1">Hemoglobin levels are normal</h4>
                      <p className="text-sm text-blue-700 leading-relaxed">
                        Current values match the patient's biological baseline for this quarter.
                      </p>
                    </div>
                  </CardContent>
               </Card>

               <Card className="bg-blue-50/50 border-blue-100 border shadow-sm">
                  <CardContent className="p-6 flex gap-4">
                    <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-blue-900 mb-1">Cholesterol levels are normal</h4>
                      <p className="text-sm text-blue-700 leading-relaxed">
                        Metric falls within the safe cardiovascular range.
                      </p>
                    </div>
                  </CardContent>
               </Card>
            </div>

            <Card className="bg-primary border-none shadow-xl overflow-hidden relative group h-48">
               <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-blue-900" />
               <img 
                 src="https://picsum.photos/seed/medical/800/400" 
                 alt="Medical" 
                 className="absolute inset-0 object-cover w-full h-full opacity-20 mix-blend-overlay group-hover:scale-110 transition-transform duration-700"
                 referrerPolicy="no-referrer"
               />
               <CardContent className="relative z-10 h-full flex flex-col justify-end p-8">
                  <span className="text-[10px] font-bold text-white/60 uppercase tracking-widest mb-2">Clinical Standard</span>
                  <p className="text-white font-medium italic text-lg leading-snug">
                    "Precision in data entry is the first step toward therapeutic excellence."
                  </p>
               </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
