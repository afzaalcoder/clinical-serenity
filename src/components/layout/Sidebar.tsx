import { LayoutDashboard, Package, Users, FileText, Settings, LogOut, HelpCircle, Download } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Link, useLocation } from 'react-router-dom';
import { useGlobalState } from '../../context/GlobalStateContext';

const navItems = [
  { icon: LayoutDashboard, label: 'Overview', href: '/admin' },
  { icon: Package, label: 'Inventory', href: '/admin/inventory' },
  { icon: Users, label: 'User Management', href: '/admin/users' },
  { icon: FileText, label: 'Report Logs', href: '/admin/reports' },
  { icon: Settings, label: 'Settings', href: '/admin/settings' },
];

export function Sidebar() {
  const location = useLocation();
  const { user, logout } = useGlobalState();

  return (
    <div className="w-64 border-r bg-white h-screen flex flex-col sticky top-0">
      <div className="p-6">
        <h1 className="text-xl font-bold text-primary tracking-tight">Clinical Serenity</h1>
      </div>

      <div className="px-4 mb-6">
        <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-50 border border-slate-100">
          <Avatar className="h-10 w-10 border-2 border-white shadow-sm">
            <AvatarImage src="https://picsum.photos/seed/doctor/100/100" />
            <AvatarFallback>{user?.email[0].toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-semibold text-slate-900 truncate">{user?.email.split('@')[0]}</span>
            <span className="text-xs text-slate-500 font-medium">{user?.role}</span>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-2 space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.label}
            to={item.href}
            className={cn(
              "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
              location.pathname === item.href
                ? "bg-primary/10 text-primary shadow-sm"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            )}
          >
            <item.icon className={cn("h-4 w-4", location.pathname === item.href ? "text-primary" : "text-slate-400")} />
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="p-4 mt-auto space-y-4">
        <Button variant="default" className="w-full justify-center gap-2 bg-primary hover:bg-primary/90 shadow-md">
          <Download className="h-4 w-4" />
          Export Data
        </Button>
        <Separator className="bg-slate-100" />
        <div className="space-y-1">
          <Button variant="ghost" className="w-full justify-start gap-3 text-slate-600 hover:text-slate-900 hover:bg-slate-50">
            <HelpCircle className="h-4 w-4 text-slate-400" />
            Support
          </Button>
          <Button 
            variant="ghost" 
            className="w-full justify-start gap-3 text-destructive hover:text-destructive hover:bg-destructive/5"
            onClick={logout}
          >
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
}
