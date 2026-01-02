
import React, { useState } from 'react';
import { useSettings } from '../context/SettingsContext';
import { QuotationThemeConfig } from '../types';
import DesignerControls from '../components/settings/DesignerControls';
import LivePreview from '../components/settings/LivePreview';
import { Save, RotateCcw, Check, PenTool, X, Layers, ChevronDown } from 'lucide-react';
import { useToast } from '../components/ui/Toast';

const PREDEFINED_THEMES: Record<string, QuotationThemeConfig> = {
  'elite-core': {
    id: 'elite-core',
    name: 'ElitePro Core',
    global: { orientation: 'PORTRAIT', margins: 10 },
    palette: { primary: '#0d9488', secondary: '#f1f5f9', textHeading: '#0f172a', textBody: '#334155', backgroundHeader: '#ffffff' },
    typography: { headerFont: 'Inter', bodyFont: 'Inter', baseFontSize: 12 },
    header: { layout: 'STANDARD', showLogo: true, logoPosition: 'left', logoSize: 120, customTitle: 'QUOTATION' },
    watermark: { enabled: false, type: 'TEXT', text: 'DRAFT', opacity: 0.1 },
    content: { tableStyle: 'STRIPED', showVat: true, showCr: true },
    footer: { showBankDetails: true, showSignature: true, showTerms: true, customFooterNote: '' }
  },
  'jag-core': {
    id: 'jag-core',
    name: 'JAG Core',
    global: { orientation: 'PORTRAIT', margins: 12 },
    palette: { primary: '#dc2626', secondary: '#fef2f2', textHeading: '#7f1d1d', textBody: '#450a0a', backgroundHeader: '#fef2f2' },
    typography: { headerFont: 'Roboto', bodyFont: 'Roboto', baseFontSize: 12 },
    header: { layout: 'BOLD_STRIP', showLogo: true, logoPosition: 'right', logoSize: 100, customTitle: 'TAX INVOICE' },
    watermark: { enabled: true, type: 'TEXT', text: 'JAG ARABIA', opacity: 0.05 },
    content: { tableStyle: 'GRID', showVat: true, showCr: true },
    footer: { showBankDetails: true, showSignature: true, showTerms: true, customFooterNote: 'JAG Arabia Terms & Conditions Apply.' }
  },
  'site-core': {
    id: 'site-core',
    name: 'Site Core',
    global: { orientation: 'LANDSCAPE', margins: 15 },
    palette: { primary: '#2563eb', secondary: '#eff6ff', textHeading: '#1e3a8a', textBody: '#1e293b', backgroundHeader: '#ffffff' },
    typography: { headerFont: 'Inter', bodyFont: 'Inter', baseFontSize: 11 },
    header: { layout: 'MINIMAL', showLogo: true, logoPosition: 'left', logoSize: 80, customTitle: 'WORK ORDER' },
    watermark: { enabled: false, type: 'TEXT', text: '', opacity: 0 },
    content: { tableStyle: 'CLEAN', showVat: false, showCr: false },
    footer: { showBankDetails: false, showSignature: true, showTerms: false, customFooterNote: '' }
  },
  'right-core': {
    id: 'right-core',
    name: 'Right Events',
    global: { orientation: 'PORTRAIT', margins: 20 },
    palette: { primary: '#000000', secondary: '#f3f4f6', textHeading: '#000000', textBody: '#374151', backgroundHeader: '#ffffff' },
    typography: { headerFont: 'Playfair Display', bodyFont: 'Inter', baseFontSize: 12 },
    header: { layout: 'CENTERED', showLogo: true, logoPosition: 'center', logoSize: 140, customTitle: 'PROPOSAL' },
    watermark: { enabled: false, type: 'TEXT', text: '', opacity: 0 },
    content: { tableStyle: 'STRIPED', showVat: true, showCr: true },
    footer: { showBankDetails: true, showSignature: true, showTerms: true, customFooterNote: 'Valid for 7 days.' }
  }
};

interface QuotationDesignerProps {
  onExit?: () => void;
}

export default function QuotationDesignerPage({ onExit }: QuotationDesignerProps) {
  const { settings, setSettings } = useSettings();
  const { showToast } = useToast();
  
  // Local state for the design being edited
  const [config, setConfig] = useState<QuotationThemeConfig>(settings.activeTheme || PREDEFINED_THEMES['elite-core']);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    setSettings({ ...settings, activeTheme: config });
    setIsSaved(true);
    showToast("Theme configuration saved to global settings.", "SUCCESS");
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleReset = () => {
    if (confirm("Reset design to factory defaults?")) {
      setConfig(PREDEFINED_THEMES['elite-core']);
      showToast("Design reset to default.", "INFO");
    }
  };

  const handleThemeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const themeId = e.target.value;
    if (PREDEFINED_THEMES[themeId]) {
      setConfig(PREDEFINED_THEMES[themeId]);
      showToast(`Applied theme: ${PREDEFINED_THEMES[themeId].name}`, "INFO");
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex h-screen bg-slate-950 text-white overflow-hidden animate-in slide-in-from-bottom-10 duration-500">
      
      {/* LEFT: CONTROLS PANEL */}
      <div className="w-[400px] flex-shrink-0 border-r border-white/10 bg-slate-900/95 backdrop-blur-xl flex flex-col z-20">
        
        {/* Header with Theme Selector */}
        <div className="p-6 border-b border-white/10 flex flex-col gap-4 bg-slate-900/95 z-30 backdrop-blur-md">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-black text-white tracking-tighter flex items-center gap-3">
              <span className="text-purple-500 text-2xl">🎨</span> Quote Studio
            </h2>
            <div className="flex gap-2">
              <button onClick={handleReset} className="p-2 text-slate-500 hover:text-white bg-white/5 rounded-lg transition-colors" title="Reset to Default">
                <RotateCcw size={18} />
              </button>
            </div>
          </div>

          {/* Theme Dropdown */}
          <div className="relative">
             <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">
               <Layers size={14} />
             </div>
             <select 
                className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-10 pr-10 text-xs font-bold text-white outline-none focus:border-purple-500 appearance-none cursor-pointer hover:bg-black/60 transition-colors"
                onChange={handleThemeChange}
                value={PREDEFINED_THEMES[config.id] ? config.id : 'custom'}
             >
                {Object.values(PREDEFINED_THEMES).map(t => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                ))}
                <option value="custom">Custom / Modified</option>
             </select>
             <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                <ChevronDown size={14} />
             </div>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
          <DesignerControls config={config} onChange={setConfig} />
        </div>

        <div className="p-6 border-t border-white/10 bg-slate-900">
           <button 
             onClick={handleSave}
             className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-black uppercase tracking-widest text-xs rounded-xl flex items-center justify-center gap-3 transition-all active:scale-95 shadow-lg shadow-emerald-900/20"
           >
             {isSaved ? <Check size={18} /> : <Save size={18} />}
             {isSaved ? "Theme Active" : "Save Configuration"}
           </button>
        </div>
      </div>

      {/* RIGHT: LIVE PREVIEW AREA */}
      <div className="flex-1 bg-slate-950 relative flex flex-col">
        
        {/* Toolbar */}
        <div className="h-16 border-b border-white/5 flex items-center justify-end px-8 bg-slate-900/50 backdrop-blur-sm z-20">
           <button onClick={onExit} className="flex items-center gap-2 px-4 py-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
             <X size={18} /> Exit Studio
           </button>
        </div>

        {/* Canvas Area */}
        <div className="flex-1 overflow-auto p-8 flex justify-center items-start bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-slate-950/80 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 to-purple-900/10 pointer-events-none" />
          
          <div className="relative z-10 w-full max-w-5xl flex justify-center">
            <LivePreview config={config} />
          </div>
        </div>

      </div>
    </div>
  );
}
