
import React, { useState, useRef } from 'react';
import { 
  Palette, Type, Layout, Image as ImageIcon, 
  Settings, Droplet, Upload, Trash2, AlignLeft, 
  AlignCenter, AlignRight, Grid, Minus, Menu,
  Monitor, PanelTop, CreditCard, Rows, BoxSelect,
  Layers, Check
} from 'lucide-react';
import { QuotationThemeConfig } from '../../types';

interface DesignerControlsProps {
  config: QuotationThemeConfig;
  onChange: (config: QuotationThemeConfig) => void;
}

const AccordionItem = ({ title, icon: Icon, isOpen, onClick, children }: any) => (
  <div className="border border-white/5 rounded-xl bg-white/[0.02] overflow-hidden mb-3">
    <button 
      onClick={onClick}
      className={`w-full flex items-center justify-between p-4 transition-colors ${isOpen ? 'bg-white/5 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
    >
      <div className="flex items-center gap-3">
        <Icon size={16} className={isOpen ? "text-purple-400" : ""} />
        <span className="text-xs font-bold uppercase tracking-wider">{title}</span>
      </div>
      <span className={`text-xs transition-transform ${isOpen ? 'rotate-180' : ''}`}>▼</span>
    </button>
    {isOpen && <div className="p-4 border-t border-white/5 space-y-5">{children}</div>}
  </div>
);

const ColorInput = ({ label, value, onChange }: { label: string, value: string, onChange: (val: string) => void }) => (
  <div className="flex items-center justify-between">
    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">{label}</span>
    <div className="flex items-center gap-2">
      <input 
        type="text" 
        value={value} 
        onChange={(e) => onChange(e.target.value)}
        className="w-20 bg-black/40 border border-slate-700 rounded-lg px-2 py-1 text-xs text-white font-mono text-center outline-none focus:border-purple-500"
      />
      <div className="w-8 h-8 rounded-lg border border-white/10 p-0.5 overflow-hidden relative">
        <input 
            type="color" 
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="absolute -top-2 -left-2 w-12 h-12 cursor-pointer"
        />
      </div>
    </div>
  </div>
);

export default function DesignerControls({ config, onChange }: DesignerControlsProps) {
  const [openSection, setOpenSection] = useState<string>('HEADER');
  const logoInputRef = useRef<HTMLInputElement>(null);
  const watermarkInputRef = useRef<HTMLInputElement>(null);

  const update = (section: keyof Omit<QuotationThemeConfig, 'id' | 'name' | 'core'>, key: string, value: any) => {
    onChange({
      ...config,
      [section]: {
        ...config[section],
        [key]: value
      }
    });
  };

  const applyCorePreset = (core: QuotationThemeConfig['core']) => {
    let preset: Partial<QuotationThemeConfig> = { core };

    switch (core) {
      case 'JAG':
        preset = {
          core: 'JAG',
          palette: { primary: '#dc2626', secondary: '#fef2f2', textHeading: '#7f1d1d', textBody: '#450a0a', backgroundHeader: '#fef2f2' },
          typography: { ...config.typography, headerFont: 'Roboto' },
          header: { ...config.header, layout: 'INDUSTRIAL', logoPosition: 'right', customTitle: 'TAX INVOICE' },
          watermark: { ...config.watermark, enabled: true, text: 'JAG ARABIA', opacity: 0.05 },
          content: { ...config.content, tableStyle: 'GRID' },
          footer: { ...config.footer, customFooterNote: 'JAG Arabia Terms & Conditions Apply.' }
        };
        break;
      case 'ELITEPRO':
        preset = {
          core: 'ELITEPRO',
          palette: { primary: '#0d9488', secondary: '#f1f5f9', textHeading: '#0f172a', textBody: '#334155', backgroundHeader: '#ffffff' },
          typography: { ...config.typography, headerFont: 'Inter' },
          header: { ...config.header, layout: 'STANDARD', logoPosition: 'left', customTitle: 'QUOTATION' },
          watermark: { ...config.watermark, enabled: false },
          content: { ...config.content, tableStyle: 'STRIPED' }
        };
        break;
      case 'SITE':
        preset = {
          core: 'SITE',
          palette: { primary: '#2563eb', secondary: '#eff6ff', textHeading: '#1e3a8a', textBody: '#1e293b', backgroundHeader: '#ffffff' },
          typography: { ...config.typography, headerFont: 'Inter' },
          header: { ...config.header, layout: 'MINIMAL', logoPosition: 'left', customTitle: 'WORK ORDER' },
          watermark: { ...config.watermark, enabled: false },
          content: { ...config.content, tableStyle: 'CLEAN' }
        };
        break;
      case 'RIGHT':
        preset = {
          core: 'RIGHT',
          palette: { primary: '#000000', secondary: '#f3f4f6', textHeading: '#000000', textBody: '#374151', backgroundHeader: '#ffffff' },
          typography: { ...config.typography, headerFont: 'Playfair Display' },
          header: { ...config.header, layout: 'CENTERED', logoPosition: 'center', customTitle: 'PROPOSAL' },
          watermark: { ...config.watermark, enabled: false },
          content: { ...config.content, tableStyle: 'STRIPED' }
        };
        break;
    }

    onChange({ ...config, ...preset } as QuotationThemeConfig);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, target: 'LOGO' | 'WATERMARK') => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      if (target === 'LOGO') update('header', 'logoUrl', reader.result);
      else update('watermark', 'imageUrl', reader.result);
    };
    reader.readAsDataURL(file);
  };

  const HEADER_LAYOUTS = [
    { id: 'STANDARD', label: 'Standard', icon: PanelTop },
    { id: 'MINIMAL', label: 'Minimal', icon: Rows },
    { id: 'CENTERED', label: 'Centered', icon: AlignCenter },
    { id: 'INDUSTRIAL', label: 'Industrial', icon: BoxSelect },
    { id: 'BLOCK', label: 'Block', icon: CreditCard },
  ];

  return (
    <div>
      {/* HEADER & LAYOUT SECTION */}
      <AccordionItem 
        title="Header & Layout" 
        icon={Layout} 
        isOpen={openSection === 'HEADER'} 
        onClick={() => setOpenSection(openSection === 'HEADER' ? '' : 'HEADER')}
      >
         <div className="space-y-5">
            {/* Header Style Selector */}
            <div>
               <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block mb-3">Header Style</label>
               <div className="grid grid-cols-2 gap-2">
                  {HEADER_LAYOUTS.map((l) => (
                     <button
                       key={l.id}
                       onClick={() => update('header', 'layout', l.id)}
                       className={`
                         flex items-center gap-3 p-3 rounded-xl border transition-all text-left relative overflow-hidden group
                         ${config.header.layout === l.id 
                           ? 'bg-purple-600/20 border-purple-500 text-white shadow-lg shadow-purple-900/10' 
                           : 'bg-black/20 border-white/5 text-slate-400 hover:bg-white/5 hover:text-slate-200'}
                       `}
                     >
                        <l.icon size={18} className={config.header.layout === l.id ? 'text-purple-400' : 'text-slate-500 group-hover:text-slate-400'} />
                        <span className="text-[10px] font-bold uppercase tracking-wide">{l.label}</span>
                        {config.header.layout === l.id && (
                          <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-purple-500 rounded-full" />
                        )}
                     </button>
                  ))}
               </div>
            </div>

            <div className="h-px bg-white/5" />

            {/* LOGO MANAGEMENT */}
            <div>
               <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block mb-3">Logo Configuration</label>
               
               <div className="flex bg-black/30 rounded-lg p-1 border border-white/5 mb-4">
                  {['left', 'center', 'right'].map((pos) => (
                    <button 
                        key={pos}
                        onClick={() => update('header', 'logoPosition', pos)} 
                        className={`flex-1 py-2 rounded-md flex items-center justify-center transition-all ${config.header.logoPosition === pos ? 'bg-purple-600 text-white shadow' : 'text-slate-500 hover:text-white'}`}
                        title={`Align ${pos}`}
                    >
                        {pos === 'left' && <AlignLeft size={16}/>}
                        {pos === 'center' && <AlignCenter size={16}/>}
                        {pos === 'right' && <AlignRight size={16}/>}
                    </button>
                  ))}
               </div>
               
               <div className="space-y-3">
                 <div className="flex justify-between mb-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Size Scale</label>
                    <span className="text-[10px] font-mono text-slate-500">{config.header.logoSize}px</span>
                 </div>
                 <input 
                    type="range" min="50" max="300" 
                    value={config.header.logoSize}
                    onChange={(e) => update('header', 'logoSize', Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
                 />
               </div>
            </div>
         </div>
      </AccordionItem>

      {/* BRANDING SECTION */}
      <AccordionItem 
        title="Colors & Branding" 
        icon={Palette} 
        isOpen={openSection === 'BRANDING'} 
        onClick={() => setOpenSection(openSection === 'BRANDING' ? '' : 'BRANDING')}
      >
        <ColorInput 
          label="Primary Color" 
          value={config.palette.primary} 
          onChange={(v) => update('palette', 'primary', v)} 
        />
        <ColorInput 
          label="Secondary Color" 
          value={config.palette.secondary} 
          onChange={(v) => update('palette', 'secondary', v)} 
        />
        <ColorInput 
          label="Heading Text" 
          value={config.palette.textHeading} 
          onChange={(v) => update('palette', 'textHeading', v)} 
        />
        <ColorInput 
          label="Body Text" 
          value={config.palette.textBody} 
          onChange={(v) => update('palette', 'textBody', v)} 
        />
        <div className="pt-4 border-t border-white/5">
           <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block mb-3">Header Background</label>
           <div className="flex gap-2">
              <button onClick={() => update('palette', 'backgroundHeader', '#ffffff')} className="flex-1 py-2 bg-white text-black text-[9px] font-bold rounded hover:opacity-90">White</button>
              <button onClick={() => update('palette', 'backgroundHeader', 'transparent')} className="flex-1 py-2 bg-slate-800 text-slate-300 text-[9px] font-bold rounded hover:bg-slate-700">None</button>
              <button onClick={() => update('palette', 'backgroundHeader', '#f8fafc')} className="flex-1 py-2 bg-slate-100 text-slate-600 text-[9px] font-bold rounded hover:bg-slate-200">Grey</button>
           </div>
        </div>
      </AccordionItem>

      {/* TYPOGRAPHY SECTION */}
      <AccordionItem 
        title="Typography" 
        icon={Type} 
        isOpen={openSection === 'TYPO'} 
        onClick={() => setOpenSection(openSection === 'TYPO' ? '' : 'TYPO')}
      >
        <div className="space-y-4">
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block mb-2">Header Font</label>
            <select 
              value={config.typography.headerFont}
              onChange={(e) => update('typography', 'headerFont', e.target.value)}
              className="w-full bg-black/40 border border-slate-700 rounded-lg px-3 py-2.5 text-xs text-white outline-none focus:border-purple-500"
            >
              <option value="Inter">Inter (Modern)</option>
              <option value="Roboto">Roboto (Standard)</option>
              <option value="Playfair Display">Playfair (Serif)</option>
              <option value="Courier Prime">Courier (Monospace)</option>
            </select>
          </div>
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block mb-2">Body Font</label>
            <select 
              value={config.typography.bodyFont}
              onChange={(e) => update('typography', 'bodyFont', e.target.value)}
              className="w-full bg-black/40 border border-slate-700 rounded-lg px-3 py-2.5 text-xs text-white outline-none focus:border-purple-500"
            >
              <option value="Inter">Inter</option>
              <option value="Roboto">Roboto</option>
              <option value="Courier Prime">Courier</option>
            </select>
          </div>
          <div>
             <div className="flex justify-between mb-2">
               <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Base Size</label>
               <span className="text-[10px] text-slate-500 font-mono">{config.typography.baseFontSize}px</span>
             </div>
             <input 
               type="range" min="10" max="16" step="1"
               value={config.typography.baseFontSize}
               onChange={(e) => update('typography', 'baseFontSize', Number(e.target.value))}
               className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
             />
          </div>
        </div>
      </AccordionItem>

      {/* TEMPLATE CORE SECTION */}
      <AccordionItem
        title="Core Presets"
        icon={Layers}
        isOpen={openSection === 'TEMPLATE'}
        onClick={() => setOpenSection(openSection === 'TEMPLATE' ? '' : 'TEMPLATE')}
      >
        <div className="grid grid-cols-2 gap-3">
          {['JAG', 'ELITEPRO', 'SITE', 'RIGHT'].map((core) => (
            <button
              key={core}
              onClick={() => applyCorePreset(core as any)}
              className={`
                p-3 rounded-xl text-left border transition-all relative overflow-hidden group
                ${config.core === core 
                  ? 'bg-blue-600/20 border-blue-500 shadow-lg shadow-blue-900/20' 
                  : 'bg-black/40 border-white/5 hover:border-white/20 hover:bg-white/5'}
              `}
            >
              <p className={`text-[10px] font-black uppercase tracking-widest ${config.core === core ? 'text-blue-400' : 'text-slate-400 group-hover:text-white'}`}>
                {core}
              </p>
              <p className="text-[9px] text-slate-500 mt-1">Apply Identity</p>
              {config.core === core && (
                <div className="absolute top-2 right-2 bg-blue-500 rounded-full p-0.5">
                    <Check size={10} className="text-white" />
                </div>
              )}
            </button>
          ))}
        </div>
      </AccordionItem>

      {/* WATERMARK SECTION */}
      <AccordionItem 
        title="Watermark" 
        icon={Droplet} 
        isOpen={openSection === 'WATERMARK'} 
        onClick={() => setOpenSection(openSection === 'WATERMARK' ? '' : 'WATERMARK')}
      >
         <div className="space-y-4">
            <div className="flex items-center justify-between">
               <span className="text-[10px] font-bold text-slate-400 uppercase">Enable Watermark</span>
               <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                    <input type="checkbox" checked={config.watermark.enabled} onChange={(e) => update('watermark', 'enabled', e.target.checked)} className="accent-purple-500 h-4 w-4" />
               </div>
            </div>

            {config.watermark.enabled && (
               <>
                  <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-800">
                     <button onClick={() => update('watermark', 'type', 'TEXT')} className={`flex-1 py-1.5 text-[10px] font-bold rounded transition-all ${config.watermark.type === 'TEXT' ? 'bg-purple-600 text-white shadow' : 'text-slate-500'}`}>Text</button>
                     <button onClick={() => update('watermark', 'type', 'IMAGE')} className={`flex-1 py-1.5 text-[10px] font-bold rounded transition-all ${config.watermark.type === 'IMAGE' ? 'bg-purple-600 text-white shadow' : 'text-slate-500'}`}>Image</button>
                  </div>

                  {config.watermark.type === 'TEXT' ? (
                     <input 
                       value={config.watermark.text}
                       onChange={(e) => update('watermark', 'text', e.target.value)}
                       className="w-full bg-black/40 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-purple-500"
                       placeholder="CONFIDENTIAL"
                     />
                  ) : (
                     <div>
                        {!config.watermark.imageUrl ? (
                           <button onClick={() => watermarkInputRef.current?.click()} className="w-full py-3 border border-dashed border-slate-600 rounded-lg text-[10px] text-slate-400 hover:border-purple-500">Upload Image</button>
                        ) : (
                           <div className="flex items-center justify-between p-2 bg-white/5 rounded-lg border border-white/10">
                              <span className="text-[10px] text-slate-300">Image Set</span>
                              <button onClick={() => update('watermark', 'imageUrl', null)} className="text-red-400"><Trash2 size={14}/></button>
                           </div>
                        )}
                        <input type="file" ref={watermarkInputRef} className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'WATERMARK')} />
                     </div>
                  )}

                  <div>
                     <div className="flex justify-between mb-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Opacity</label>
                        <span className="text-[10px] text-slate-500">{Math.round(config.watermark.opacity * 100)}%</span>
                     </div>
                     <input 
                        type="range" min="0" max="1" step="0.05"
                        value={config.watermark.opacity}
                        onChange={(e) => update('watermark', 'opacity', Number(e.target.value))}
                        className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
                     />
                  </div>
               </>
            )}
         </div>
      </AccordionItem>

      {/* PAGE SETTINGS */}
      <AccordionItem
         title="Page Settings"
         icon={Monitor}
         isOpen={openSection === 'PAGE'}
         onClick={() => setOpenSection(openSection === 'PAGE' ? '' : 'PAGE')}
      >
         <div className="space-y-4">
            <div className="flex items-center justify-between">
               <span className="text-[10px] font-bold text-slate-400 uppercase">Orientation</span>
               <div className="flex bg-slate-900 rounded-lg p-1 border border-slate-800">
                  <button onClick={() => update('global', 'orientation', 'PORTRAIT')} className={`px-4 py-1.5 rounded text-[9px] font-bold uppercase transition-all ${config.global.orientation === 'PORTRAIT' ? 'bg-purple-600 text-white shadow' : 'text-slate-500 hover:text-white'}`}>Portrait</button>
                  <button onClick={() => update('global', 'orientation', 'LANDSCAPE')} className={`px-4 py-1.5 rounded text-[9px] font-bold uppercase transition-all ${config.global.orientation === 'LANDSCAPE' ? 'bg-purple-600 text-white shadow' : 'text-slate-500 hover:text-white'}`}>Landscape</button>
               </div>
            </div>
            
            <div>
               <div className="flex justify-between mb-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Margins (mm)</label>
                  <span className="text-[10px] text-slate-500 font-mono">{config.global.margins}mm</span>
               </div>
               <input 
                  type="range" min="0" max="50"
                  value={config.global.margins}
                  onChange={(e) => update('global', 'margins', Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
               />
            </div>
         </div>
      </AccordionItem>
    </div>
  );
}
