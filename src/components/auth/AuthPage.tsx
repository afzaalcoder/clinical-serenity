import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { useGlobalState } from '../../context/GlobalStateContext';

export function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setUser } = useGlobalState();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    // Mock authentication
    setTimeout(() => {
      if (email && password.length >= 6) {
        setUser({
          email,
          uid: Math.random().toString(36).substr(2, 9),
          role: email === 'afzaaal87@gmail.com' ? 'Administrator' : 'User'
        });
        navigate('/');
      } else {
        setError('Invalid email or password (min 6 characters)');
      }
      setLoading(false);
    }, 1000);
  };

  const handleGoogleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setUser({
        email: 'afzaaal87@gmail.com',
        uid: 'google-uid-123',
        role: 'Administrator'
      });
      navigate('/');
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="max-w-5xl w-full bg-white rounded-[2rem] shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[700px]">
        {/* Left Side - Form */}
        <div className="flex-1 p-8 md:p-16 flex flex-col items-center justify-center relative">
          <div className="w-full max-w-sm space-y-8">
            <div className="text-center space-y-2 mb-12">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-primary text-white mb-4 shadow-lg shadow-primary/20">
                <ShieldCheck className="h-8 w-8" />
              </div>
              <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Clinical Serenity</h1>
              <p className="text-slate-500 font-medium text-sm uppercase tracking-widest">Empathetic Medical Intelligence</p>
            </div>

            <Card className="border-none shadow-none bg-transparent">
              <CardContent className="p-0 space-y-6">
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold text-slate-900">{isLogin ? 'Sign In' : 'Create Account'}</h2>
                  <p className="text-slate-500 text-sm">{isLogin ? 'Access your medical dashboard' : 'Join our medical network today'}</p>
                </div>

                {error && (
                  <div className="p-3 rounded-lg bg-red-50 border border-red-100 text-red-600 text-xs font-medium">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <Input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="clinician@hospital.com" 
                        className="h-12 pl-12 bg-slate-100 border-none rounded-xl focus-visible:ring-primary/20"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Password</Label>
                      {isLogin && (
                        <button type="button" className="text-[10px] font-bold text-primary uppercase tracking-widest hover:underline">Forgot?</button>
                      )}
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <Input 
                        type="password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••" 
                        className="h-12 pl-12 bg-slate-100 border-none rounded-xl focus-visible:ring-primary/20"
                        required
                      />
                    </div>
                  </div>

                  <Button type="submit" disabled={loading} className="w-full h-12 bg-primary hover:bg-primary/90 shadow-xl text-sm font-bold rounded-xl gap-2">
                    {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Sign Up')} <ArrowRight className="h-4 w-4" />
                  </Button>
                </form>

                <div className="relative py-4">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-slate-100" />
                  </div>
                  <div className="relative flex justify-center text-[10px] uppercase font-bold">
                    <span className="bg-white px-4 text-slate-400 tracking-widest">Or continue with</span>
                  </div>
                </div>

                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={handleGoogleLogin}
                  disabled={loading}
                  className="w-full h-12 border-slate-200 hover:bg-slate-50 text-slate-600 font-bold rounded-xl gap-3"
                >
                  <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="h-5 w-5" />
                  Google Login
                </Button>

                <div className="text-center">
                  <p className="text-sm text-slate-500 font-medium">
                    {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
                    <button 
                      onClick={() => setIsLogin(!isLogin)}
                      className="text-primary font-bold hover:underline"
                    >
                      {isLogin ? 'Sign Up' : 'Sign In'}
                    </button>
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="pt-12 flex items-center justify-center gap-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-t border-slate-50">
              <Link to="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <Link to="#" className="hover:text-primary transition-colors">Terms of Service</Link>
              <Link to="#" className="hover:text-primary transition-colors">Support</Link>
            </div>
            <p className="text-center text-[9px] font-bold text-slate-300 uppercase tracking-[0.2em] mt-4">
              © 2024 Clinical Serenity Systems
            </p>
          </div>
        </div>

        {/* Right Side - Image/Branding */}
        <div className="hidden md:block w-[400px] relative p-12 bg-primary overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src="https://picsum.photos/seed/hospital/800/1200" 
              alt="Medical Facility" 
              className="object-cover h-full w-full opacity-40 mix-blend-overlay"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent" />
          </div>
          
          <div className="relative h-full flex flex-col justify-end space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="text-4xl font-bold text-white leading-tight tracking-tight">
                Data Integrity for Compassionate Care.
              </h3>
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-white/80 text-lg leading-relaxed font-medium"
            >
              Connecting patient records with clinical insights through an empathetic digital framework designed for the modern practitioner.
            </motion.p>
            
            <div className="flex gap-2 pt-4">
              <div className="h-1 w-8 bg-white rounded-full" />
              <div className="h-1 w-2 bg-white/30 rounded-full" />
              <div className="h-1 w-2 bg-white/30 rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
