
import React, { useState, useEffect } from 'react';
import { useSettings } from '../../context/SettingsContext';
import { QuotationThemeConfig } from '../../types';
import DesignerControls from '../../components/settings/DesignerControls';
import LivePreview from '../../components/settings/LivePreview';
import { Save, RotateCcw, Check, PenTool, X, Layers, ChevronDown, LayoutTemplate } from 'lucide-react';
import { useToast } from '../../components/ui/Toast';

const PREDEFINED_THEMES: Record<string, QuotationThemeConfig> = {
  'elite-core': {
    id: 'elite-core',
    name: 'ElitePro Standard',
    core: 'ELITEPRO',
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
    name: 'JAG Industrial',
    core: 'JAG',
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
    name: 'Site Ops Blue',
    core: 'SITE',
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
    name: 'Right Luxury',
    core: 'RIGHT',
    global: { orientation: 'PORTRAIT', margins: 20 },
    palette: { primary: '#000000', secondary: '#f3f4f6', textHeading: '#000000', textBody: '#374151', backgroundHeader: '#ffffff' },
    typography: { headerFont: 'Playfair Display', bodyFont: 'Inter', baseFontSize: 12 },
    header: { layout: 'CENTERED', showLogo: true, logoPosition: 'center', logoSize: 140, customTitle: 'PROPOSAL' },
    watermark: { enabled: false, type: 'TEXT', text: '', opacity: 0 },
    content: { tableStyle: 'STRIPED', showVat: true, showCr: true },
    footer: { showBankDetails: true, showSignature: true, showTerms: true, customFooterNote: 'Valid for 7 days.' }
  }
};

interface QuotationStudioProps {
  onExit?: () => void;
}

export default function QuotationStudio({ onExit }: QuotationStudioProps) {
  const { settings, setSettings } = useSettings();
  const { showToast } = useToast();
  
  // Initialize with active theme or fallback to default
  const [config, setConfig] = useState<QuotationThemeConfig>(settings.activeTheme || PREDEFINED_THEMES['elite-core']);
  const [isSaved, setIsSaved] = useState(false);

  // Sync internal config if settings change externally
  useEffect(() => {
    if (settings.activeTheme) {
        setConfig(settings.activeTheme);
    }
  }, []);

  const handleSave = () => {
    setSettings({ ...settings, activeTheme: config });
    setIsSaved(true);
    showToast("Template configuration saved globally.", "SUCCESS");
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
      showToast(`Applied ${PREDEFINED_THEMES[themeId].name} preset.`, "INFO");
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex h-screen bg-slate-950 text-white overflow-hidden animate-in slide-in-from-bottom-10 duration-500 font-sans">
      
      {/* LEFT: CONTROLS PANEL */}
      <div className="w-[420px] flex-shrink-0 border-r border-white/10 bg-slate-900/95 backdrop-blur-xl flex flex-col z-20 shadow-2xl">
        
        {/* Header with Theme Selector */}
        <div className="p-6 border-b border-white/10 flex flex-col gap-5 bg-slate-900/95 z-30 backdrop-blur-md">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-black text-white tracking-tighter flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 shadow-lg">
                <PenTool size={16} className="text-white" />
              </span>
              Quote Studio
            </h2>
            <div className="flex gap-2">
              <button onClick={handleReset} className="p-2 text-slate-500 hover:text-white bg-white/5 rounded-lg transition-colors border border-white/5" title="Reset to Default">
                <RotateCcw size={16} />
              </button>
            </div>
          </div>

          {/* Theme Dropdown */}
          <div className="relative group">
             <div className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400 pointer-events-none transition-transform group-hover:scale-110">
               <LayoutTemplate size={16} />
             </div>
             <select 
                className="w-full bg-black/40 border border-white/10 rounded-xl py-3.5 pl-10 pr-10 text-xs font-bold text-white outline-none focus:border-purple-500 appearance-none cursor-pointer hover:bg-black/60 transition-colors uppercase tracking-wide"
                onChange={handleThemeChange}
                value={Object.keys(PREDEFINED_THEMES).find(key => PREDEFINED_THEMES[key].core === config.core) || 'custom'}
             >
                <optgroup label="Core Presets">
                    {Object.entries(PREDEFINED_THEMES).map(([key, t]) => (
                        <option key={key} value={key}>{t.name}</option>
                    ))}
                </optgroup>
                <option value="custom">Custom Configuration</option>
             </select>
             <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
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
             {isSaved ? "Configuration Saved" : "Save Template"}
           </button>
        </div>
      </div>

      {/* RIGHT: LIVE PREVIEW AREA */}
      <div className="flex-1 bg-slate-950 relative flex flex-col min-w-0">
        
        {/* Toolbar */}
        <div className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-slate-900/50 backdrop-blur-sm z-20">
           <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Live Rendering</span>
           </div>
           {onExit && (
             <button onClick={onExit} className="flex items-center gap-2 px-4 py-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors text-xs font-bold uppercase tracking-wide">
               <X size={16} /> Exit
             </button>
           )}
        </div>

        {/* Canvas Area */}
        <div className="flex-1 overflow-auto p-8 md:p-12 flex justify-center items-start bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-slate-950/80 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 to-purple-900/10 pointer-events-none" />
          
          <div className="relative z-10 w-full max-w-5xl flex justify-center pb-20">
            <div className="shadow-2xl ring-1 ring-white/10 transition-transform duration-300">
                <LivePreview config={config} />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
