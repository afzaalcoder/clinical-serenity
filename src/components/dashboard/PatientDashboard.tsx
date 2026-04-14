import React, { useState } from 'react';
import { Search, ArrowRight, Upload, Activity, Heart, ShieldAlert, Loader2, CheckCircle2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

export function PatientDashboard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [showHelpDialog, setShowHelpDialog] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      // In a real app, this would navigate to a search results page
      console.log('Searching for:', searchTerm);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50/50 pb-12">
      <div className="container mx-auto px-4 pt-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
            How can we support your <span className="text-primary">health journey</span> today?
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Access Clinical Serenity's advanced medical tools and professional guidance for a comprehensive understanding of your well-being.
          </p>
        </motion.div>

        <form onSubmit={handleSearch} className="relative max-w-4xl mb-16">
          <div className="relative">
            {isSearching ? (
              <Loader2 className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-primary animate-spin" />
            ) : (
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            )}
            <Input 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search Medicines, dosage, or interactions..." 
              className="pl-12 h-14 text-lg bg-white shadow-lg border-none rounded-2xl focus-visible:ring-primary/20"
            />
          </div>
          <div className="flex items-center gap-3 mt-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Trending:</span>
            {['Paracetamol', 'Amoxicillin', 'Vitamin D3'].map((tag) => (
              <Badge 
                key={tag} 
                variant="secondary" 
                className="bg-primary/10 text-primary hover:bg-primary/20 border-none px-3 py-1 cursor-pointer"
                onClick={() => setSearchTerm(tag)}
              >
                {tag}
              </Badge>
            ))}
          </div>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="group hover:shadow-xl transition-all duration-300 border-none bg-white overflow-hidden relative">
            <CardHeader className="pb-2">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Activity className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-2xl">Symptom Checker</CardTitle>
              <CardDescription className="text-slate-500 text-base">
                Assess your health status with our clinically-validated diagnostic engine. High-precision analysis for immediate peace of mind.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/symptoms" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
                Start assessment <ArrowRight className="h-4 w-4" />
              </Link>
            </CardContent>
            <div className="absolute -bottom-4 -right-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Activity className="h-32 w-32" />
            </div>
          </Card>

          <Card className="group hover:shadow-xl transition-all duration-300 border-none bg-white overflow-hidden relative">
            <CardHeader className="pb-2">
              <div className="h-12 w-12 rounded-xl bg-orange-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Upload className="h-6 w-6 text-orange-600" />
              </div>
              <CardTitle className="text-2xl">Blood Report Guidance</CardTitle>
              <CardDescription className="text-slate-500 text-base">
                Decipher complex laboratory results. Upload your latest blood panel to receive clear, actionable insights and historical trend analysis.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/lab" className="inline-flex items-center gap-2 text-orange-600 font-semibold hover:gap-3 transition-all">
                Upload report <Upload className="h-4 w-4" />
              </Link>
            </CardContent>
            <div className="absolute bottom-0 right-0 w-1/2 h-1/2 opacity-10 group-hover:opacity-20 transition-opacity">
               <img src="https://picsum.photos/seed/lab/400/400" alt="Lab" className="object-cover w-full h-full rounded-tl-3xl" referrerPolicy="no-referrer" />
            </div>
          </Card>

          <div className="space-y-6">
             <Card className="bg-primary text-white border-none shadow-lg overflow-hidden relative group">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                      <Heart className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold">Daily Vitality</h3>
                  </div>
                  <p className="text-primary-foreground/80 mb-6 font-medium">
                    Consistency in sleep patterns is as critical as medication adherence. Aim for 7.5 hours of uninterrupted rest to optimize cognitive recovery.
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold uppercase tracking-widest opacity-70">Health Metric</span>
                    <span className="text-2xl font-bold">98% <span className="text-xs opacity-70">↗</span></span>
                  </div>
                </CardContent>
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                   <Activity className="h-20 w-20" />
                </div>
             </Card>

             <Card className="bg-red-50 border-red-100 border-2 shadow-sm">
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <div className="h-12 w-12 rounded-full bg-red-100 flex items-center justify-center mb-4">
                    <ShieldAlert className="h-6 w-6 text-red-600" />
                  </div>
                  <h3 className="text-xl font-bold text-red-900 mb-2">Emergency Hub</h3>
                  <p className="text-red-700 text-sm mb-6">
                    Immediate contact for clinical emergencies or platform support.
                  </p>
                  <Dialog open={showHelpDialog} onOpenChange={setShowHelpDialog}>
                    <DialogTrigger asChild>
                      <Button variant="destructive" className="w-full bg-red-600 hover:bg-red-700 shadow-md">
                        Access Help Center
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Emergency Help Center</DialogTitle>
                        <DialogDescription>
                          If this is a life-threatening emergency, please call your local emergency services immediately.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="p-4 rounded-xl bg-red-50 border border-red-100 flex items-center justify-between">
                          <div>
                            <h4 className="font-bold text-red-900">Emergency Hotline</h4>
                            <p className="text-sm text-red-700">Available 24/7 for urgent care</p>
                          </div>
                          <Button className="bg-red-600 hover:bg-red-700">Call Now</Button>
                        </div>
                        <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                          <div>
                            <h4 className="font-bold text-slate-900">Platform Support</h4>
                            <p className="text-sm text-slate-500">Technical issues or account help</p>
                          </div>
                          <Button variant="outline">Chat with us</Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </CardContent>
             </Card>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <Card className="md:col-span-2 bg-white border-none shadow-sm">
              <CardHeader>
                <div className="flex items-center gap-2 text-slate-400 mb-2">
                  <Activity className="h-4 w-4" />
                  <span className="text-xs font-bold uppercase tracking-widest">Recent Activity</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                 {[
                   { title: 'CBC Report Analyzed', time: '2 days ago', color: 'bg-primary' },
                   { title: 'Medication Search', time: 'Last week', color: 'bg-slate-300' }
                 ].map((item, i) => (
                   <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-slate-50/50 border border-slate-100 group hover:bg-white hover:shadow-md transition-all cursor-pointer">
                      <div className={cn("h-2 w-2 rounded-full", item.color)} />
                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-900">{item.title}</h4>
                        <span className="text-xs text-slate-500">{item.time}</span>
                      </div>
                   </div>
                 ))}
              </CardContent>
           </Card>
        </div>
      </div>

      <footer className="container mx-auto px-4 mt-20 pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-slate-500">© 2024 Clinical Serenity Integrated Medical Systems. All rights reserved.</p>
        <div className="flex items-center gap-8">
          <Link to="#" className="text-sm font-semibold text-slate-600 hover:text-primary">Privacy Protocols</Link>
          <Link to="#" className="text-sm font-semibold text-slate-600 hover:text-primary">Clinical Standards</Link>
          <Link to="#" className="text-sm font-semibold text-slate-600 hover:text-primary">Help & Support</Link>
        </div>
      </footer>

      <Button className="fixed bottom-8 right-8 h-14 w-14 rounded-full shadow-2xl bg-primary hover:bg-primary/90 p-0">
        <div className="relative">
          <div className="absolute inset-0 bg-white/20 rounded-full animate-ping" />
          <span className="text-2xl text-white">+</span>
        </div>
      </Button>
    </div>
  );
}
