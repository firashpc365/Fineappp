
import React, { useState } from 'react';
import { useSettings } from '../../context/SettingsContext';
import { QuotationThemeConfig } from '../../types';
import DesignerControls from './DesignerControls';
import LivePreview from './LivePreview';
import { Save, RotateCcw, Check, PenTool } from 'lucide-react';
import { useToast } from '../ui/Toast';

const DEFAULT_THEME: QuotationThemeConfig = {
  id: 'default',
  name: 'Elite Standard',
  global: { orientation: 'PORTRAIT', margins: 10 },
  palette: { primary: '#0d9488', secondary: '#f1f5f9', textHeading: '#0f172a', textBody: '#334155', backgroundHeader: '#ffffff' },
  typography: { headerFont: 'Inter', bodyFont: 'Inter', baseFontSize: 12 },
  header: { layout: 'STANDARD', showLogo: true, logoPosition: 'left', logoSize: 120, customTitle: 'QUOTATION' },
  watermark: { enabled: false, type: 'TEXT', text: 'DRAFT', opacity: 0.1 },
  content: { tableStyle: 'STRIPED', showVat: true, showCr: true },
  footer: { showBankDetails: true, showSignature: true, showTerms: true, customFooterNote: '' }
};

export default function QuotationDesigner() {
  const { settings, setSettings } = useSettings();
  const { showToast } = useToast();
  
  // Local state for the design being edited
  const [config, setConfig] = useState<QuotationThemeConfig>(settings.activeTheme || DEFAULT_THEME);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    setSettings({ ...settings, activeTheme: config });
    setIsSaved(true);
    showToast("Theme configuration saved to global settings.", "SUCCESS");
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleReset = () => {
    if (confirm("Reset design to factory defaults?")) {
      setConfig(DEFAULT_THEME);
      showToast("Design reset to default.", "INFO");
    }
  };

  return (
    <div className="h-[calc(100vh-140px)] grid grid-cols-1 lg:grid-cols-12 gap-6 animate-in fade-in slide-in-from-bottom-4">
      
      {/* LEFT: CONTROLS */}
      <div className="lg:col-span-4 flex flex-col h-full overflow-hidden">
        <div className="bg-slate-900 border border-slate-800 rounded-t-[2rem] p-6 pb-2 shrink-0">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-black text-white tracking-tighter flex items-center gap-3">
              <PenTool className="text-purple-500" size={20} /> Design Studio
            </h3>
            <div className="flex gap-2">
              <button onClick={handleReset} className="p-2 text-slate-500 hover:text-white bg-white/5 rounded-lg" title="Reset">
                <RotateCcw size={16} />
              </button>
            </div>
          </div>
          <p className="text-slate-400 text-xs font-medium">Customize every pixel of your output document.</p>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar bg-slate-900 border-x border-slate-800 p-4">
          <DesignerControls config={config} onChange={setConfig} />
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-b-[2rem] p-4 shrink-0">
           <button 
             onClick={handleSave}
             className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-black uppercase tracking-widest text-xs rounded-xl flex items-center justify-center gap-3 transition-all active:scale-95 shadow-lg shadow-emerald-900/20"
           >
             {isSaved ? <Check size={18} /> : <Save size={18} />}
             {isSaved ? "Theme Active" : "Save Configuration"}
           </button>
        </div>
      </div>

      {/* RIGHT: PREVIEW */}
      <div className="lg:col-span-8 flex flex-col h-full bg-slate-900/50 border border-slate-800 rounded-[2.5rem] relative overflow-hidden">
         <LivePreview config={config} />
      </div>

    </div>
  );
}
