
import React from 'react';
import { QuotationTheme } from '../../types/design';
import { 
  Palette, 
  Type, 
  Layout, 
  Image as ImageIcon, 
  FileText,
  PanelTop,
  Rows,
  AlignCenter,
  BoxSelect,
  CreditCard
} from 'lucide-react';

interface ControlsProps {
  theme: QuotationTheme;
  setTheme: React.Dispatch<React.SetStateAction<QuotationTheme>>;
}

export default function DesignerControls({ theme, setTheme }: ControlsProps) {
  
  const update = (section: keyof QuotationTheme, key: string, value: any) => {
    setTheme(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof QuotationTheme],
        [key]: value
      }
    }));
  };

  const HEADER_OPTIONS = [
    { id: 'standard', label: 'Standard', icon: PanelTop },
    { id: 'minimal', label: 'Minimal', icon: Rows },
    { id: 'centered', label: 'Centered', icon: AlignCenter },
    { id: 'industrial', label: 'Industrial', icon: BoxSelect },
    { id: 'block', label: 'Block', icon: CreditCard },
  ];

  return (
    <div className="space-y-8">
      
      {/* 1. BRANDING */}
      <section className="space-y-4">
        <h3 className="flex items-center gap-2 text-blue-400 font-bold text-sm uppercase tracking-wider">
          <Palette size={16} /> Branding
        </h3>
        
        <div className="grid gap-4 bg-white/5 p-4 rounded-xl border border-white/5">
          <div>
            <label className="text-xs text-slate-400 block mb-2">Primary Color</label>
            <div className="flex gap-2">
              <input 
                type="color" 
                value={theme.branding.primaryColor}
                onChange={(e) => update('branding', 'primaryColor', e.target.value)}
                className="h-10 w-10 rounded cursor-pointer bg-transparent border-none"
              />
              <input 
                type="text" 
                value={theme.branding.primaryColor}
                onChange={(e) => update('branding', 'primaryColor', e.target.value)}
                className="flex-1 bg-black/30 border border-white/10 rounded px-3 text-sm font-mono text-white"
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-slate-400 block mb-2">Logo Position</label>
            <div className="grid grid-cols-3 gap-2">
              {['left', 'center', 'right'].map(pos => (
                <button
                  key={pos}
                  onClick={() => update('branding', 'logoPosition', pos)}
                  className={`py-2 text-xs font-bold rounded border capitalize ${theme.branding.logoPosition === pos ? 'bg-blue-600 border-blue-500 text-white' : 'border-white/10 text-slate-400 hover:bg-white/5'}`}
                >
                  {pos}
                </button>
              ))}
            </div>
          </div>
          
          <div>
             <label className="text-xs text-slate-400 block mb-2">Logo Size ({theme.branding.logoSize}%)</label>
             <input 
               type="range" min="10" max="100" 
               value={theme.branding.logoSize} 
               onChange={(e) => update('branding', 'logoSize', Number(e.target.value))}
               className="w-full accent-blue-500"
             />
          </div>
        </div>
      </section>

      {/* 2. TYPOGRAPHY */}
      <section className="space-y-4">
        <h3 className="flex items-center gap-2 text-emerald-400 font-bold text-sm uppercase tracking-wider">
          <Type size={16} /> Typography
        </h3>
        <div className="grid gap-4 bg-white/5 p-4 rounded-xl border border-white/5">
           <div>
            <label className="text-xs text-slate-400 block mb-2">Header Font</label>
            <select 
              value={theme.typography.headerFont}
              onChange={(e) => update('typography', 'headerFont', e.target.value)}
              className="w-full bg-black/30 border border-white/10 rounded p-2 text-sm text-white"
            >
              <option value="inter">Inter (Modern)</option>
              <option value="playfair">Playfair (Luxury)</option>
              <option value="mono">Roboto Mono (Industrial)</option>
            </select>
           </div>
        </div>
      </section>

      {/* 3. LAYOUT & WATERMARK */}
      <section className="space-y-4">
        <h3 className="flex items-center gap-2 text-purple-400 font-bold text-sm uppercase tracking-wider">
          <Layout size={16} /> Layout
        </h3>
        <div className="grid gap-4 bg-white/5 p-4 rounded-xl border border-white/5">
           
           {/* Header Style Selector */}
           <div>
             <label className="text-xs text-slate-400 block mb-2">Header Style</label>
             <div className="grid grid-cols-2 gap-2">
               {HEADER_OPTIONS.map((style) => (
                 <button
                   key={style.id}
                   onClick={() => update('layout', 'headerStyle', style.id)}
                   className={`
                     relative flex items-center gap-3 p-2 rounded-lg border transition-all text-left
                     ${theme.layout.headerStyle === style.id 
                       ? 'bg-purple-600/20 border-purple-500 text-white' 
                       : 'border-white/10 text-slate-400 hover:bg-white/5'}
                   `}
                 >
                   <style.icon size={16} />
                   <span className="text-[10px] font-bold uppercase tracking-wide">{style.label}</span>
                   {theme.layout.headerStyle === style.id && (
                     <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-purple-500 rounded-full" />
                   )}
                 </button>
               ))}
             </div>
           </div>

           <div>
            <label className="text-xs text-slate-400 block mb-2">Table Style</label>
            <div className="grid grid-cols-2 gap-2">
               <button onClick={() => update('layout', 'tableStyle', 'grid')} className={`py-2 text-xs border rounded ${theme.layout.tableStyle === 'grid' ? 'bg-blue-600 border-blue-500' : 'border-white/10'}`}>Grid (Boxed)</button>
               <button onClick={() => update('layout', 'tableStyle', 'clean')} className={`py-2 text-xs border rounded ${theme.layout.tableStyle === 'clean' ? 'bg-blue-600 border-blue-500' : 'border-white/10'}`}>Clean (Lines)</button>
            </div>
           </div>

           <div className="pt-4 border-t border-white/10">
             <div className="flex justify-between items-center mb-2">
               <label className="text-xs text-slate-400">Watermark</label>
               <input 
                 type="checkbox" 
                 checked={theme.layout.showWatermark} 
                 onChange={(e) => update('layout', 'showWatermark', e.target.checked)}
               />
             </div>
             {theme.layout.showWatermark && (
               <div className="space-y-3">
                 <input 
                   type="text" 
                   value={theme.layout.watermarkText}
                   onChange={(e) => update('layout', 'watermarkText', e.target.value)}
                   className="w-full bg-black/30 border border-white/10 rounded px-3 py-2 text-sm text-white"
                   placeholder="DRAFT"
                 />
                 <input 
                   type="range" min="0" max="50" 
                   value={theme.layout.watermarkOpacity}
                   onChange={(e) => update('layout', 'watermarkOpacity', Number(e.target.value))}
                   className="w-full accent-purple-500"
                 />
               </div>
             )}
           </div>
        </div>
      </section>

    </div>
  );
}
