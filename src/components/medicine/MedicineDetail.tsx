import { useState } from 'react';
import { Star, ShoppingCart, Search, Info, ShieldAlert, FileText, FlaskConical, Download, MapPin, CheckCircle2, Package, Activity, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

export function MedicineDetail() {
  const [rating, setRating] = useState(4);
  const [comment, setComment] = useState('');
  const [reviews, setReviews] = useState([
    { name: 'John D.', rating: 5, time: '2 days ago', text: 'Effective for my tension headaches. Gentle on the stomach compared to other alternatives.' },
    { name: 'Maria R.', rating: 4, time: '1 week ago', text: 'Standard fever reducer. Takes about 45 minutes to kick in for me.' }
  ]);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isCheckingInteractions, setIsCheckingInteractions] = useState(false);
  const [interactionResult, setInteractionResult] = useState<string | null>(null);
  const [showCartSuccess, setShowCartSuccess] = useState(false);

  const handlePostReview = () => {
    if (!comment.trim()) return;
    const newReview = {
      name: 'You',
      rating,
      time: 'Just now',
      text: comment
    };
    setReviews([newReview, ...reviews]);
    setComment('');
    setRating(4);
  };

  const handleAddToCart = () => {
    setIsAddingToCart(true);
    setTimeout(() => {
      setIsAddingToCart(false);
      setShowCartSuccess(true);
      setTimeout(() => setShowCartSuccess(false), 3000);
    }, 1000);
  };

  const handleCheckInteractions = () => {
    setIsCheckingInteractions(true);
    setTimeout(() => {
      setIsCheckingInteractions(false);
      setInteractionResult('No significant interactions found with your current profile.');
      setTimeout(() => setInteractionResult(null), 5000);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50/50 pb-20">
      <div className="container mx-auto px-4 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            <Card className="border-none shadow-sm bg-white overflow-hidden">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row gap-10">
                  <div className="w-full md:w-64 shrink-0">
                    <div className="aspect-square rounded-2xl bg-slate-100 flex items-center justify-center overflow-hidden border border-slate-100 shadow-inner">
                      <img 
                        src="https://picsum.photos/seed/medicine/400/400" 
                        alt="Medicine" 
                        className="object-cover w-full h-full"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                  <div className="flex-1 space-y-6">
                    <div>
                      <span className="text-[10px] font-bold text-primary uppercase tracking-widest mb-2 block">Analgesic & Antipyretic</span>
                      <h1 className="text-4xl font-bold text-slate-900 mb-2 tracking-tight">Paracetamol</h1>
                      <p className="text-slate-500 font-medium text-lg">Acetaminophen (500mg Oral Tablet)</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {['Pain Relief', 'Fever Reduction', 'OTC Approved'].map(tag => (
                        <Badge key={tag} variant="secondary" className="bg-slate-100 text-slate-600 border-none font-bold text-[10px] px-3 py-1">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                       <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Status</span>
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-primary" />
                            <span className="font-bold text-slate-900">Verified</span>
                          </div>
                       </div>
                       <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Supply</span>
                          <div className="flex items-center gap-2">
                            <Package className="h-4 w-4 text-primary" />
                            <span className="font-bold text-slate-900">In Stock</span>
                          </div>
                       </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <Card className="border-none shadow-sm bg-white">
                  <CardHeader className="pb-2 flex flex-row items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                      <Info className="h-5 w-5" />
                    </div>
                    <CardTitle className="text-xl">Purpose</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 leading-relaxed">
                      Indicated for the temporary relief of minor aches and pains associated with the common cold, headache, toothache, muscular aches, and backache. Also effectively reduces fever.
                    </p>
                  </CardContent>
               </Card>

               <Card className="border-none shadow-sm bg-white border-l-4 border-l-primary">
                  <CardHeader className="pb-2 flex flex-row items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                      <Activity className="h-5 w-5" />
                    </div>
                    <CardTitle className="text-xl">Dosage</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-4 w-4 text-primary mt-1 shrink-0" />
                      <p className="text-sm font-bold text-slate-900">Adults: 1-2 tablets every 4 to 6 hours</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-4 w-4 text-primary mt-1 shrink-0" />
                      <p className="text-sm font-bold text-slate-900">Do not exceed 8 tablets in 24 hours</p>
                    </div>
                    <div className="p-3 rounded-lg bg-slate-50 flex gap-3">
                       <Info className="h-4 w-4 text-slate-400 mt-0.5 shrink-0" />
                       <p className="text-xs text-slate-500 font-medium">Take with a full glass of water. Can be taken with or without food.</p>
                    </div>
                  </CardContent>
               </Card>
            </div>

            <Card className="bg-red-50 border-red-100 border shadow-sm">
               <CardHeader className="pb-2 flex flex-row items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-red-100 flex items-center justify-center text-red-600">
                    <ShieldAlert className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-xl text-red-900">Precautions</CardTitle>
               </CardHeader>
               <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <h4 className="font-bold text-red-900">Liver Health</h4>
                    <p className="text-sm text-red-700 leading-relaxed">
                      Severe liver damage may occur if you take more than the maximum daily amount or with other drugs containing acetaminophen.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-bold text-red-900">Allergy Alert</h4>
                    <p className="text-sm text-red-700 leading-relaxed">
                      Acetaminophen may cause severe skin reactions. Symptoms include skin reddening, blisters, or rash.
                    </p>
                  </div>
               </CardContent>
            </Card>

            <Card className="border-none shadow-sm bg-white overflow-hidden">
               <CardHeader className="p-8 border-b border-slate-50">
                  <CardTitle className="text-2xl">Patient Reviews</CardTitle>
               </CardHeader>
               <CardContent className="p-8 space-y-10">
                  <div className="p-8 rounded-2xl bg-slate-50/50 border border-slate-100 space-y-6">
                    <h4 className="font-bold text-slate-900">Share your experience</h4>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Rating</Label>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map(star => (
                          <Star 
                            key={star} 
                            className={cn("h-6 w-6 cursor-pointer transition-all", star <= rating ? "text-orange-400 fill-orange-400" : "text-slate-300")} 
                            onClick={() => setRating(star)}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Comment</Label>
                      <textarea 
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="How did this medicine work for you?" 
                        className="w-full h-32 rounded-xl bg-white border border-slate-200 p-4 text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                      />
                    </div>
                    <Button 
                      className="bg-primary hover:bg-primary/90 px-8 font-bold"
                      onClick={handlePostReview}
                      disabled={!comment.trim()}
                    >
                      Post Review
                    </Button>
                  </div>

                  <div className="space-y-8">
                     {reviews.map((review, i) => (
                       <motion.div 
                         initial={{ opacity: 0, y: 10 }}
                         animate={{ opacity: 1, y: 0 }}
                         key={i} 
                         className="flex gap-4"
                       >
                          <Avatar className="h-10 w-10 border border-slate-100">
                            <AvatarFallback className="bg-primary/10 text-primary font-bold">{review.name[0]}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1 space-y-2">
                            <div className="flex items-center justify-between">
                              <h5 className="font-bold text-slate-900">{review.name}</h5>
                              <span className="text-xs text-slate-400 font-medium">{review.time}</span>
                            </div>
                            <div className="flex gap-0.5">
                              {[1, 2, 3, 4, 5].map(star => (
                                <Star key={star} className={cn("h-3 w-3", star <= review.rating ? "text-orange-400 fill-orange-400" : "text-slate-200")} />
                              ))}
                            </div>
                            <p className="text-sm text-slate-600 leading-relaxed">{review.text}</p>
                          </div>
                       </motion.div>
                     ))}
                  </div>
               </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-4">
               <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Pharmacy Availability</h3>
               <Card className="border-none shadow-sm bg-white overflow-hidden">
                  <CardContent className="p-6 space-y-6">
                    <div className="flex items-center gap-3 text-emerald-600">
                      <CheckCircle2 className="h-5 w-5" />
                      <span className="font-bold">In Stock at Central Mall</span>
                    </div>
                    <div className="space-y-3 relative">
                      <AnimatePresence>
                        {showCartSuccess && (
                          <motion.div 
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            className="absolute -top-10 left-0 right-0 flex justify-center"
                          >
                            <div className="bg-emerald-500 text-white px-3 py-1.5 rounded-lg text-[10px] font-bold shadow-lg flex items-center gap-2">
                              <CheckCircle2 className="h-3 w-3" /> Added to Prescription
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                      <Button 
                        className="w-full h-12 bg-primary hover:bg-primary/90 shadow-lg font-bold gap-2"
                        onClick={handleAddToCart}
                        disabled={isAddingToCart}
                      >
                        {isAddingToCart ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShoppingCart className="h-4 w-4" />}
                        Add to Prescription
                      </Button>
                      <Button variant="outline" className="w-full h-12 border-slate-200 text-slate-600 font-bold gap-2">
                        <MapPin className="h-4 w-4" /> Find Nearby Pharmacy
                      </Button>
                    </div>
                  </CardContent>
               </Card>
            </div>

            <Card className="bg-primary border-none shadow-xl overflow-hidden relative group">
               <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-blue-900" />
               <CardHeader className="relative z-10 pb-2">
                  <CardTitle className="text-xl text-white">Drug Interaction Check</CardTitle>
               </CardHeader>
               <CardContent className="relative z-10 space-y-6">
                  <p className="text-white/80 text-sm leading-relaxed">
                    Check if Paracetamol interacts with your current medications stored in Clinical Serenity.
                  </p>
                  <div className="space-y-4">
                    <Button 
                      variant="secondary" 
                      className="bg-white/10 hover:bg-white/20 text-white border-none font-bold backdrop-blur-sm w-full"
                      onClick={handleCheckInteractions}
                      disabled={isCheckingInteractions}
                    >
                      {isCheckingInteractions ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <FlaskConical className="h-4 w-4 mr-2" />}
                      Run Cross-Check
                    </Button>
                    <AnimatePresence>
                      {interactionResult && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="p-3 rounded-lg bg-white/10 backdrop-blur-md border border-white/20"
                        >
                          <p className="text-xs text-white font-medium leading-relaxed">
                            {interactionResult}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
               </CardContent>
               <div className="absolute bottom-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                  <FlaskConical className="h-24 w-24 text-white" />
               </div>
            </Card>

            <div className="space-y-4">
               <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Quick References</h3>
               <Card className="border-none shadow-sm bg-white divide-y divide-slate-50">
                  {[
                    { label: 'FDA Leaflet (PDF)', icon: Download },
                    { label: 'Manufacturer Details', icon: FileText },
                    { label: 'Clinical Studies', icon: FlaskConical }
                  ].map((item, i) => (
                    <div key={i} className="p-4 flex items-center justify-between group cursor-pointer hover:bg-slate-50 transition-colors">
                      <span className="text-sm font-bold text-slate-700 group-hover:text-primary transition-colors">{item.label}</span>
                      <item.icon className="h-4 w-4 text-slate-400 group-hover:text-primary transition-colors" />
                    </div>
                  ))}
               </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
