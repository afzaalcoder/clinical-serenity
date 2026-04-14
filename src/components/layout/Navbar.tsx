import { Bell, User, Search, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useGlobalState } from '../../context/GlobalStateContext';

export function Navbar() {
  const location = useLocation();
  const { user, logout } = useGlobalState();

  const navItems = [
    { label: 'Dashboard', href: '/' },
    { label: 'Symptom Checker', href: '/symptoms' },
    { label: 'Blood Reports', href: '/lab' },
    { label: 'Medicine Detail', href: '/medicine/paracetamol' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-8 shrink-0">
          <Link to="/" className="text-xl font-bold text-primary tracking-tight">
            Clinical Serenity
          </Link>
          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className={cn(
                  "text-sm font-medium transition-colors relative py-1",
                  location.pathname === item.href
                    ? "text-primary after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary"
                    : "text-slate-500 hover:text-slate-900"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2 md:gap-4 shrink-0">
          <div className="hidden sm:flex flex-col items-end mr-2">
            <span className="text-xs font-bold text-slate-900">{user?.email.split('@')[0]}</span>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{user?.role}</span>
          </div>
          <Button variant="ghost" size="icon" className="text-slate-500 hover:text-slate-900 rounded-full">
            <Bell className="h-5 w-5" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-slate-500 hover:text-destructive rounded-full"
            onClick={logout}
          >
            <LogOut className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-slate-500 hover:text-slate-900 rounded-full border border-slate-200">
            <User className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
