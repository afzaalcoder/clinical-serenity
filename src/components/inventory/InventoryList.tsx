import { useState } from 'react';
import { Search, Plus, Filter, Download, Edit2, Trash2, AlertCircle, Package, FileText } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { useGlobalState } from '../../context/GlobalStateContext';

export function InventoryList() {
  const { records, deleteRecord, addRecord } = useGlobalState();
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newEntry, setNewEntry] = useState({ name: '', category: 'GENERAL', status: 'Active' });

  const filteredRecords = records.filter(r => 
    r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = async () => {
    if (!newEntry.name) return;
    
    await addRecord({
      ...newEntry,
      lastUpdated: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      icd10: 'N/A'
    } as any);
    
    setIsAddOpen(false);
    setNewEntry({ name: '', category: 'GENERAL', status: 'Active' });
  };

  return (
    <div className="p-8 space-y-8 bg-slate-50/30 min-h-screen">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Inventory Management</h1>
          <p className="text-slate-500 font-medium">System-wide medical database and asset control.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input 
              placeholder="Search records..." 
              className="pl-10 bg-white border-slate-200" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90 shadow-md gap-2">
                <Plus className="h-4 w-4" /> Add New Entry
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Medical Entry</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Name</Label>
                  <Input 
                    value={newEntry.name} 
                    onChange={(e) => setNewEntry({...newEntry, name: e.target.value})}
                    placeholder="e.g. Amoxicillin"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Category</Label>
                  <select 
                    className="w-full h-10 px-3 rounded-md border border-slate-200 text-sm"
                    value={newEntry.category}
                    onChange={(e) => setNewEntry({...newEntry, category: e.target.value})}
                  >
                    <option value="GENERAL">GENERAL</option>
                    <option value="ANTIBIOTICS">ANTIBIOTICS</option>
                    <option value="DIAGNOSTIC">DIAGNOSTIC</option>
                    <option value="SURGICAL">SURGICAL</option>
                  </select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
                <Button onClick={handleAdd}>Save Entry</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-sm bg-white">
          <CardHeader className="pb-2">
            <CardDescription className="font-bold uppercase tracking-widest text-xs text-slate-400">Total Records</CardDescription>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-slate-900 tracking-tighter">{records.length}</span>
              <span className="text-sm font-bold text-emerald-500">+12%</span>
            </div>
          </CardHeader>
        </Card>
        <Card className="border-none shadow-sm bg-white">
          <CardHeader className="pb-2">
            <CardDescription className="font-bold uppercase tracking-widest text-xs text-slate-400">Critical Stock</CardDescription>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-slate-900 tracking-tighter">24</span>
              <Badge variant="destructive" className="bg-red-50 text-red-600 border-none font-bold">Alert</Badge>
            </div>
          </CardHeader>
        </Card>
        <Card className="border-none shadow-sm bg-white">
          <CardHeader className="pb-2">
            <CardDescription className="font-bold uppercase tracking-widest text-xs text-slate-400">Recent System Integrity</CardDescription>
            <div className="flex items-center justify-between mb-2">
              <Progress value={98.2} className="h-2 flex-1 mr-4 bg-slate-100" />
              <span className="text-sm font-bold text-primary">98.2%</span>
            </div>
            <p className="text-[10px] text-slate-400 italic">Last sync: 2 minutes ago</p>
          </CardHeader>
        </Card>
      </div>

      <Card className="border-none shadow-sm bg-white overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between border-b border-slate-50 pb-6">
          <CardTitle className="text-xl">Medical Records List</CardTitle>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="text-slate-400 hover:text-slate-900">
              <Filter className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="text-slate-400 hover:text-slate-900">
              <Download className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow className="hover:bg-transparent border-none">
                <TableHead className="text-[10px] font-bold uppercase tracking-widest text-slate-400 py-4 pl-6">Name</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-widest text-slate-400 py-4">Category</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-widest text-slate-400 py-4">Last Updated</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-widest text-slate-400 py-4">Status</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-widest text-slate-400 py-4 text-right pr-6">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRecords.map((record) => (
                <TableRow key={record.id} className="group hover:bg-slate-50/50 transition-colors border-slate-50">
                  <TableCell className="py-6 pl-6">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-lg bg-slate-100 flex items-center justify-center text-primary group-hover:bg-white group-hover:shadow-sm transition-all">
                        {record.category === 'ANTIBIOTICS' ? <Package className="h-5 w-5" /> : <FileText className="h-5 w-5" />}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-900">{record.name}</span>
                        <span className="text-xs text-slate-400 font-medium">
                          {record.batch ? `Batch: ${record.batch}` : `ICD-10: ${record.icd10}`}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="bg-slate-100 text-slate-600 border-none font-bold text-[10px] px-2 py-0.5">
                      {record.category}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-slate-500 font-medium">{record.lastUpdated}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        record.status === 'Active' ? "bg-emerald-500" : "bg-orange-500"
                      )} />
                      <span className={cn(
                        "text-xs font-bold",
                        record.status === 'Active' ? "text-emerald-600" : "text-orange-600"
                      )}>
                        {record.status}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right pr-6">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-primary">
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 text-slate-400 hover:text-destructive"
                        onClick={() => deleteRecord(record.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="p-6 border-t border-slate-50 flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Showing {filteredRecords.length} of {records.length} entries</span>
            <div className="flex items-center gap-1">
               <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-slate-400" disabled>
                 {"<"}
               </Button>
               {[1].map((page, i) => (
                 <Button 
                   key={i} 
                   variant={page === 1 ? 'default' : 'ghost'} 
                   size="sm" 
                   className={cn("h-8 w-8 p-0 text-xs font-bold", page === 1 ? "bg-primary text-white" : "text-slate-500")}
                 >
                   {page}
                 </Button>
               ))}
               <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-slate-400">
                 {">"}
               </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
