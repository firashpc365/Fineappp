
import React, { useState, useRef, useMemo, Suspense, lazy } from 'react';
import { generateQuote } from '../services/geminiService';
import { QuoteResult, QuoteItem } from '../types';
import { SEED_CLIENTS, CLIENTS } from '../constants';
import { COMPANY_CONFIG, CompanyId } from '../lib/companyConfig';
import { Download, Plus, Trash2, Rocket, FileText, BarChart3, Globe2, Layers, Loader2 } from 'lucide-react';
// @ts-ignore
import html2pdf from 'html2pdf.js';

// Lazy load the template
const QuotationTemplateLazy = lazy(() => import('./quotes/QuotationTemplate').then(mod => ({ default: mod.QuotationTemplate })));

const QuoteGenerator: React.FC = () => {
  const [client, setClient] = useState(CLIENTS[0]);
  // Initialize with qty 1 and base_cost 0
  const [items, setItems] = useState<QuoteItem[]>([{ name: '', base_cost: 0, qty: 1 }]);
  const [commission, setCommission] = useState(15);
  const [margin, setMargin] = useState(20);
  const [deepAnalysis, setDeepAnalysis] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState<CompanyId>('ELITE');
  
  const [loading, setLoading] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [result, setResult] = useState<QuoteResult | null>(null);
  const [touched, setTouched] = useState(false);
  const quotationRef = useRef<HTMLDivElement>(null);

  const addItem = () => {
    setItems([...items, { name: '', base_cost: 0, qty: 1 }]);
    setTouched(false);
  };

  const removeItem = (idx: number) => {
    if (items.length > 1) {
      setItems(items.filter((_, i) => i !== idx));
    }
  };

  const updateItem = (idx: number, field: keyof QuoteItem, val: any) => {
    const newItems = [...items];
    if (field === 'base_cost' || field === 'qty') {
      const numericVal = val === '' ? 0 : parseFloat(val);
      newItems[idx][field] = isNaN(numericVal) ? 0 : numericVal;
    } else {
      newItems[idx][field] = val;
    }
    setItems(newItems);
  };

  // Input Validation Logic
  const validationErrors = useMemo(() => {
    return items.map(item => ({
      name: item.name.trim() === '',
      cost: isNaN(item.base_cost) || item.base_cost <= 0
    }));
  }, [items]);

  const hasAnyErrors = useMemo(() => {
    return validationErrors.some(e => e.name || e.cost);
  }, [validationErrors]);

  const handleGenerate = async () => {
    setTouched(true);
    if (hasAnyErrors) return;
    
    setLoading(true);
    setResult(null);
    try {
      // Lookup Client Details for Rich Context
      const fullClient = SEED_CLIENTS.find(c => c.name === client);
      const clientContext = fullClient 
        ? `Client: ${fullClient.name}, Location: ${fullClient.address || 'Unknown'}, Industry Context: Corporate/Industrial, VAT: ${fullClient.vat}` 
        : `Client: ${client}`;

      const data = await generateQuote(clientContext, items, commission, margin, deepAnalysis);
      setResult(data);
    } catch (err) {
      console.error(err);
      alert('Estimation engine error. Please check your connectivity.');
    } finally {
      setLoading(false);
    }
  };

  const handleExportPDF = async () => {
    if (!quotationRef.current || !result) return;
    
    setIsExporting(true);
    try {
      const element = quotationRef.current;
      const opt = {
        margin: 0, // Template manages its own margins
        filename: `ElitePro_Estimator_${client}_${new Date().toISOString().split('T')[0]}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };
      
      await html2pdf().set(opt).from(element).save();
    } catch (err) {
      console.error('PDF Export failed:', err);
    } finally {
      setIsExporting(false);
    }
  };

  const totalValue = result?.calculated_items.reduce((sum, i) => sum + (i.suggested_unit_price * i.qty), 0) || 0;
  const company = COMPANY_CONFIG[selectedCompany];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="xl:col-span-4 space-y-6">
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] shadow-xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 bg-teal-500/10 rounded-2xl text-teal-400">
              <Rocket size={24} /> 
            </div>
            <div>
              <h3 className="text-xl font-black text-white tracking-tight">Intelligence Estimator</h3>
              <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Pricing Strategy Node</p>
            </div>
          </div>
          
          <div className="space-y-8">
            
            {/* Company Selection */}
            <div className="space-y-2">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Layers size={10} /> Issuing Entity
                </label>
                <div className="grid grid-cols-2 gap-2">
                    {(Object.keys(COMPANY_CONFIG) as CompanyId[]).map((id) => (
                      <button 
                        key={id} 
                        onClick={() => setSelectedCompany(id)} 
                        className={`p-3 rounded-xl border-2 transition-all text-left ${
                          selectedCompany === id ? 'border-blue-600 bg-blue-600/10' : 'border-slate-800 bg-slate-950 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <p className="text-[9px] font-bold uppercase tracking-widest text-white">{COMPANY_CONFIG[id].name.split(' ')[0]}</p>
                      </button>
                    ))}
                </div>
            </div>

            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Client Target</label>
              <select 
                value={client} 
                onChange={(e) => setClient(e.target.value)}
                className="w-full px-6 py-4 bg-black/40 border border-white/10 rounded-2xl outline-none text-white font-bold focus:ring-2 ring-teal-500/20 appearance-none cursor-pointer"
              >
                {CLIENTS.map(c => <option key={c} value={c} className="bg-slate-900">{c}</option>)}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Comm (%)</label>
                <input type="number" value={commission} onChange={(e) => setCommission(Number(e.target.value))} className="w-full px-6 py-4 bg-black/40 border border-white/10 rounded-2xl outline-none text-white font-bold" />
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Profit (%)</label>
                <input type="number" value={margin} onChange={(e) => setMargin(Number(e.target.value))} className="w-full px-6 py-4 bg-black/40 border border-white/10 rounded-2xl outline-none text-white font-bold" />
              </div>
            </div>

            {/* Deep Analysis Toggle */}
            <div 
              className={`p-6 border rounded-3xl flex items-center justify-between group cursor-pointer transition-all duration-300 ${
                deepAnalysis 
                  ? 'bg-purple-500/10 border-purple-500/30' 
                  : 'bg-white/5 border-white/5 hover:bg-white/10'
              }`} 
              onClick={() => setDeepAnalysis(!deepAnalysis)}
            >
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-xl transition-all ${deepAnalysis ? 'bg-purple-500 text-white' : 'bg-slate-800 text-slate-500'}`}>
                  <BarChart3 size={18} />
                </div>
                <div>
                  <p className={`text-sm font-black leading-tight ${deepAnalysis ? 'text-purple-200' : 'text-slate-400'}`}>Deep Market Analysis</p>
                  <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">Competitor Benchmarking</p>
                </div>
              </div>
              <div className={`w-10 h-5 rounded-full relative flex items-center transition-all px-1 ${deepAnalysis ? 'bg-purple-500' : 'bg-slate-700'}`}>
                <div className={`w-3.5 h-3.5 bg-white rounded-full transition-all shadow-md ${deepAnalysis ? 'translate-x-4.5' : 'translate-x-0'}`} />
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/5">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Service Inventory</label>
              <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
                {items.map((item, idx) => (
                  <div key={idx} className={`p-5 bg-black/20 rounded-3xl border space-y-4 relative group transition-all ${
                    touched && (validationErrors[idx].name || validationErrors[idx].cost) 
                      ? 'border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.1)]' 
                      : 'border-white/5 hover:border-white/10'
                  }`}>
                    {items.length > 1 && (
                      <button onClick={() => removeItem(idx)} className="absolute top-4 right-4 text-slate-600 hover:text-red-400"><Trash2 size={16} /></button>
                    )}
                    
                    <div className="space-y-1">
                      <input 
                        placeholder="Item name (e.g. Lamb Mandi Platter)" 
                        value={item.name} 
                        onChange={(e) => updateItem(idx, 'name', e.target.value)} 
                        className={`w-full bg-transparent border-b outline-none py-2 text-sm font-bold placeholder:text-slate-600 transition-colors ${
                          touched && validationErrors[idx].name 
                            ? 'border-red-500 text-red-200' 
                            : 'border-white/10 text-white focus:border-teal-500'
                        }`} 
                      />
                      {touched && validationErrors[idx].name && (
                        <p className="text-[9px] text-red-400 font-bold uppercase tracking-wide">Required</p>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                           <label className="text-[8px] font-bold text-slate-500 uppercase">Unit Base Cost</label>
                           <input 
                            type="number" 
                            value={item.base_cost || ''} 
                            onChange={(e) => updateItem(idx, 'base_cost', e.target.value)} 
                            className={`w-full bg-black/40 rounded-xl border px-4 py-2 text-xs font-bold transition-all ${
                              touched && validationErrors[idx].cost
                                ? 'border-red-500 text-red-200 placeholder:text-red-500/50'
                                : 'border-white/5 text-white focus:border-teal-500'
                            }`} 
                          />
                        </div>
                        <div className="space-y-1">
                           <label className="text-[8px] font-bold text-slate-500 uppercase">Quantity</label>
                           <input 
                            type="number" 
                            value={item.qty || 1} 
                            onChange={(e) => updateItem(idx, 'qty', e.target.value)} 
                            className="w-full bg-black/40 rounded-xl border border-white/5 px-4 py-2 text-xs font-bold text-white focus:border-teal-500" 
                          />
                        </div>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={addItem} className="w-full py-4 border border-dashed border-white/10 rounded-2xl text-[10px] font-black uppercase text-slate-500 hover:text-teal-400 transition-all flex items-center justify-center gap-2">
                <Plus size={14} /> Add Line Item
              </button>
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading || (touched && hasAnyErrors)}
              className={`w-full py-6 font-black rounded-[2rem] shadow-2xl transition-all flex items-center justify-center gap-4 text-xs uppercase tracking-[0.2em] ${
                touched && hasAnyErrors 
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed opacity-50' 
                  : (deepAnalysis ? 'bg-purple-600 shadow-purple-900/40 hover:bg-purple-500' : 'bg-teal-500 shadow-teal-900/40 hover:bg-teal-400') + ' text-white active:scale-[0.98]'
              }`}
            >
              {loading ? (
                <><div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> {deepAnalysis ? 'Analyzing Markets...' : 'Computing...'}</>
              ) : (
                <><FileText size={18} /> {deepAnalysis ? 'Run Deep Analysis' : 'Run AI Valuation'}</>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="xl:col-span-8">
        {result ? (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center px-6 gap-4">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <p className="text-[10px] font-black text-teal-400 uppercase tracking-widest">Validated Output</p>
                </div>
                {deepAnalysis && (
                  <div className="flex items-center gap-2 px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-full animate-in fade-in zoom-in">
                    <Globe2 size={12} className="text-purple-400" />
                    <p className="text-[9px] font-black text-purple-400 uppercase tracking-widest">Market Insights Applied</p>
                  </div>
                )}
              </div>
              <button onClick={handleExportPDF} disabled={isExporting} className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-white text-slate-900 font-black rounded-2xl text-[10px] uppercase tracking-widest shadow-xl hover:bg-slate-100 transition-colors">
                {isExporting ? '...' : <Download size={14} />} Export PDF
              </button>
            </div>

            <div className="bg-slate-900/50 rounded-[3rem] border border-slate-800 p-4 sm:p-8 flex justify-center items-start overflow-hidden">
                {/* Responsive Scale Wrapper */}
                <div className="w-full overflow-x-auto flex justify-center">
                  <div className="scale-[0.4] sm:scale-[0.5] md:scale-[0.6] lg:scale-[0.85] origin-top shadow-2xl">
                    <Suspense fallback={
                        <div className="w-[210mm] h-[297mm] bg-white flex flex-col items-center justify-center gap-4 text-slate-300">
                            <Loader2 className="animate-spin text-blue-500" size={48} />
                            <p className="font-bold uppercase tracking-widest text-xs">Generating Document...</p>
                        </div>
                    }>
                        <QuotationTemplateLazy 
                            ref={quotationRef}
                            company={company}
                            scopeOfWork={result.scope_of_work_text}
                            data={{
                                id: `EST-${Date.now().toString().slice(-6)}`,
                                date: new Date().toLocaleDateString(),
                                validity: '15 Days',
                                clientName: client,
                                clientAddress: SEED_CLIENTS.find(c => c.name === client)?.address || 'Address Not Available',
                                clientVat: SEED_CLIENTS.find(c => c.name === client)?.vat,
                                items: result.calculated_items.map((item, id) => ({
                                    id,
                                    title: item.item,
                                    description: item.reasoning,
                                    qty: item.qty,
                                    price: item.suggested_unit_price
                                })),
                                terms: "1. This is an AI-generated estimation for budgetary purposes.\n2. Final price subject to official site survey.",
                                salesman: "AI Estimator"
                            }}
                        />
                    </Suspense>
                  </div>
                </div>
            </div>
          </div>
        ) : (
          <div className="h-[600px] border-4 border-dashed border-white/5 rounded-[4rem] flex flex-col items-center justify-center p-20 text-center bg-white/5 backdrop-blur-3xl">
            <FileText size={64} className="text-slate-700 mb-6" />
            <h4 className="text-sm font-black text-slate-500 uppercase tracking-widest">Neural Buffer Empty</h4>
            <p className="text-xs text-slate-600 mt-2">Define your requirements on the left to generate an AI-powered proposal.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuoteGenerator;
