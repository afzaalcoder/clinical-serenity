import { useState } from 'react';
import { Search, Activity, AlertCircle, Info, ChevronRight, UserCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { SYMPTOMS } from '../../constants';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

export function SymptomChecker() {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<any[] | null>(null);

  const toggleSymptom = (id: string) => {
    setSelectedSymptoms(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const handleAnalyze = () => {
    if (selectedSymptoms.length === 0) return;
    setIsAnalyzing(true);
    // Simulate analysis
    setTimeout(() => {
      setResults([
        { name: 'Influenza (Flu)', correlation: 88, tags: ['CONSULT GP', 'REST REQUIRED'] },
        { name: 'Common Cold', correlation: 64, tags: ['MATCHES SORE THROAT'] },
        { name: 'Seasonal Allergies', correlation: 22, tags: ['LOW CORRELATION'] },
        { name: 'Bronchitis', correlation: 12, tags: ['MINIMAL MATCHING'] },
      ]);
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50/50 pb-20">
      <div className="container mx-auto px-4 pt-12">
        <div className="max-w-4xl mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">Symptom Checker</h1>
          <p className="text-lg text-slate-500 leading-relaxed">
            Select your symptoms from the list below to analyze potential medical conditions. This tool provides preliminary insights and is not a substitute for professional diagnosis.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-6">
            <Card className="border-none shadow-sm bg-white overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between border-b border-slate-50 pb-6">
                <CardTitle className="text-xl">Reported Symptoms</CardTitle>
                <div className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
                  {selectedSymptoms.length} Selected
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-8">
                {['General', 'Respiratory', 'Neurological'].map((category) => (
                  <div key={category} className="space-y-4">
                    <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{category}</h3>
                    <div className="space-y-3">
                      {SYMPTOMS.filter(s => s.category === category).map((symptom) => (
                        <div key={symptom.id} className="flex items-center space-x-3 group cursor-pointer" onClick={() => toggleSymptom(symptom.id)}>
                          <Checkbox 
                            id={symptom.id} 
                            checked={selectedSymptoms.includes(symptom.id)}
                            className="h-5 w-5 border-slate-300 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                          />
                          <Label 
                            htmlFor={symptom.id} 
                            className={cn(
                              "text-sm font-medium transition-colors cursor-pointer",
                              selectedSymptoms.includes(symptom.id) ? "text-slate-900" : "text-slate-500 group-hover:text-slate-700"
                            )}
                          >
                            {symptom.name}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
                <Button 
                  className="w-full h-12 bg-primary hover:bg-primary/90 shadow-lg text-lg font-bold"
                  onClick={handleAnalyze}
                  disabled={selectedSymptoms.length === 0 || isAnalyzing}
                >
                  {isAnalyzing ? "Analyzing..." : "Run Diagnostic Analysis"}
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-blue-50/50 border-blue-100 border shadow-sm">
              <CardContent className="p-6 flex gap-4">
                <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                  <AlertCircle className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-blue-900 mb-1">Emergency Warning?</h4>
                  <p className="text-sm text-blue-700 leading-relaxed">
                    If you have difficulty breathing, persistent pain in chest, or new confusion, seek emergency care immediately.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {results ? (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <Card className="border-none shadow-sm bg-white">
                    <CardHeader className="flex flex-row items-center justify-between border-b border-slate-50 pb-6">
                      <div>
                        <CardTitle className="text-2xl">Possible Results</CardTitle>
                        <CardDescription className="font-medium">Based on {selectedSymptoms.length} selected symptoms</CardDescription>
                      </div>
                      <div className="flex items-center gap-2 text-orange-600">
                        <Activity className="h-4 w-4 animate-pulse" />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Live Correlation</span>
                      </div>
                    </CardHeader>
                    <CardContent className="p-6 space-y-8">
                      {results.map((result, i) => (
                        <div key={i} className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="h-10 w-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400">
                                <Activity className="h-5 w-5" />
                              </div>
                              <div>
                                <h4 className="font-bold text-slate-900">{result.name}</h4>
                                <div className="flex gap-2 mt-1">
                                  {result.tags.map(tag => (
                                    <span key={tag} className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{tag}</span>
                                  ))}
                                </div>
                              </div>
                            </div>
                            <span className="text-xl font-bold text-slate-900">{result.correlation}%</span>
                          </div>
                          <Progress value={result.correlation} className="h-2 bg-slate-100" />
                          <div className="flex gap-2">
                             {result.tags.map(tag => (
                               <Badge key={tag} variant="secondary" className="bg-slate-100 text-slate-500 border-none text-[9px] font-bold px-2 py-0.5">
                                 {tag}
                               </Badge>
                             ))}
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  <Card className="bg-slate-100/50 border-none shadow-sm">
                    <CardContent className="p-8 relative overflow-hidden">
                       <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-[10px] mb-4">
                              <Info className="h-3 w-3" />
                              Expert Tip
                            </div>
                            <p className="text-slate-700 leading-relaxed mb-6 font-medium">
                              Hydration and vitamin C intake are highly recommended for the current symptom profile. Monitor your temperature every 4 hours.
                            </p>
                            <div className="flex items-center gap-4">
                               <div className="flex -space-x-2">
                                  <Avatar className="h-8 w-8 border-2 border-white">
                                    <AvatarImage src="https://picsum.photos/seed/doc1/100/100" />
                                  </Avatar>
                                  <Avatar className="h-8 w-8 border-2 border-white">
                                    <AvatarImage src="https://picsum.photos/seed/doc2/100/100" />
                                  </Avatar>
                               </div>
                               <Button variant="link" className="text-primary font-bold p-0 h-auto flex items-center gap-2">
                                 Talk to an available specialist <ChevronRight className="h-4 w-4" />
                               </Button>
                            </div>
                          </div>
                          <div className="hidden md:block opacity-10">
                             <UserCircle className="h-32 w-32" />
                          </div>
                       </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-slate-200 rounded-3xl bg-white/50">
                  <Activity className="h-16 w-16 text-slate-200 mb-6" />
                  <h3 className="text-xl font-bold text-slate-400 mb-2">Awaiting Analysis</h3>
                  <p className="text-slate-400 max-w-xs">
                    Select your symptoms and run the diagnostic analysis to see potential results here.
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
