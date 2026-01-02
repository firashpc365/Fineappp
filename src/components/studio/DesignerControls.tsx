
import React, { useState } from 'react';
import { QuotationTheme, CoreTemplate } from '../../types/design';
import { 
  Palette, 
  Type, 
  Layout, 
  FileText, 
  ChevronDown, 
  ChevronRight,
  AlignLeft,
  AlignCenter,
  AlignRight,
  PanelTop,
  CreditCard,
  Rows,
  BoxSelect,
  Layers,
  Check,
  LayoutTemplate
} from 'lucide-react';

interface DesignerControlsProps {
  theme: QuotationTheme;
  setTheme: React.Dispatch<React.SetStateAction<QuotationTheme>>;
}

type SectionKey = 'BRANDING' | 'TYPOGRAPHY' | 'LAYOUT' | 'FOOTER';

export default function DesignerControls({ theme, setTheme }: DesignerControlsProps) {
  const [openSections, setOpenSections] = useState<Record<SectionKey, boolean>>({
    BRANDING: true,
    TYPOGRAPHY: false,
    LAYOUT: true, 
    FOOTER: false,
  });

  const toggleSection = (key: SectionKey) => {
    setOpenSections(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const update = (
    section: keyof Omit<QuotationTheme, 'core'>, 
    key: string, 
    value: any
  ) => {
    setTheme(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }));
  };

  const applyCorePreset = (core: CoreTemplate) => {
    let preset: Partial<QuotationTheme> = { core };
    
    switch (core) {
      case 'JAG':
        preset = {
          ...preset,
          branding: { ...theme.branding, primaryColor: '#DC2626', logoPosition: 'right' },
          layout: { ...theme.layout, headerStyle: 'industrial', tableStyle: 'grid', showWatermark: true, watermarkText: 'JAG ARABIA' },
          typography: { ...theme.typography, headerFont: 'roboto' },
          footer: { ...theme.footer, customTerms: 'JAG Arabia Industrial Contracting Terms & Conditions Apply.' }
        };
        break;
      case 'ELITEPRO':
        preset = {
          ...preset,
          branding: { ...theme.branding, primaryColor: '#0D9488', logoPosition: 'left' },
          layout: { ...theme.layout, headerStyle: 'standard', tableStyle: 'striped', showWatermark: false },
          typography: { ...theme.typography, headerFont: 'inter' },
          footer: { ...theme.footer, customTerms: 'Standard Event Services Terms & Conditions apply.' }
        };
        break;
      case 'SITE':
        preset = {
          ...preset,
          branding: { ...theme.branding, primaryColor: '#2563EB', logoPosition: 'left' },
          layout: { ...theme.layout, headerStyle: 'minimal', tableStyle: 'clean', showWatermark: false },
          typography: { ...theme.typography, headerFont: 'mono' },
          footer: { ...theme.footer, customTerms: 'Site Operations & Logistics Manifest Terms.' }
        };
        break;
      case 'RIGHT':
        preset = {
          ...preset,
          branding: { ...theme.branding, primaryColor: '#000000', logoPosition: 'center' },
          layout: { ...theme.layout, headerStyle: 'centered', tableStyle: 'clean', showWatermark: false },
          typography: { ...theme.typography, headerFont: 'playfair' },
          footer: { ...theme.footer, customTerms: 'Strictly confidential proposal. Valid for 7 days.' }
        };
        break;
    }

    setTheme(prev => ({ ...prev, ...preset }));
  };

  const HEADER_OPTIONS = [
    { id: 'standard', label: 'Standard', icon: PanelTop },
    { id: 'minimal', label: 'Minimal', icon: Rows },
    { id: 'centered', label: 'Centered', icon: AlignCenter },
    { id: 'industrial', label: 'Industrial', icon: BoxSelect },
    { id: 'block', label: 'Block', icon: CreditCard },
  ];

  return (
    <div className="space-y-3">
        {/* CORE PRESETS */}
        <div className="grid grid-cols-2 gap-2 mb-6">
            {(['ELITEPRO', 'JAG', 'SITE', 'RIGHT'] as CoreTemplate[]).map(core => (
                <button
                    key={core}
                    onClick={() => applyCorePreset(core)}
                    className={`p-3 rounded-xl border text-left transition-all relative overflow-hidden group ${theme.core === core ? 'bg-blue-600/10 border-blue-500' : 'bg-white/5 border-white/5 hover:border-white/10'}`}
                >
                    <p className={`text-[10px] font-black uppercase tracking-widest ${theme.core === core ? 'text-blue-400' : 'text-slate-400 group-hover:text-white'}`}>{core}</p>
                    {theme.core === core && <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-blue-500 rounded-full" />}
                </button>
            ))}
        </div>

        {/* BRANDING */}
        <div className="border border-white/5 rounded-xl bg-white/[0.02] overflow-hidden">
            <button onClick={() => toggleSection('BRANDING')} className={`w-full flex items-center justify-between p-4 transition-colors ${openSections.BRANDING ? 'bg-white/5 text-white' : 'text-slate-400'}`}>
                <div className="flex items-center gap-3">
                    <Palette size={16} className={openSections.BRANDING ? "text-blue-400" : ""} />
                    <span className="text-xs font-bold uppercase tracking-wider">Branding</span>
                </div>
                {openSections.BRANDING ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
            </button>
            {openSections.BRANDING && (
                <div className="p-4 border-t border-white/5 space-y-4">
                    <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block mb-2">Primary Color</label>
                        <div className="flex gap-2">
                            <input type="color" value={theme.branding.primaryColor} onChange={(e) => update('branding', 'primaryColor', e.target.value)} className="h-8 w-12 bg-transparent rounded cursor-pointer" />
                            <input type="text" value={theme.branding.primaryColor} onChange={(e) => update('branding', 'primaryColor', e.target.value)} className="flex-1 bg-black/40 border border-white/10 rounded px-2 text-xs font-mono text-white uppercase" />
                        </div>
                    </div>
                    <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block mb-2">Logo Position</label>
                        <div className="flex bg-black/40 p-1 rounded-lg border border-white/5">
                            {['left', 'center', 'right'].map((pos: any) => (
                                <button key={pos} onClick={() => update('branding', 'logoPosition', pos)} className={`flex-1 py-1.5 rounded-md flex justify-center transition-all ${theme.branding.logoPosition === pos ? 'bg-blue-600 text-white shadow' : 'text-slate-500 hover:text-white'}`}>
                                    {pos === 'left' && <AlignLeft size={14} />}
                                    {pos === 'center' && <AlignCenter size={14} />}
                                    {pos === 'right' && <AlignRight size={14} />}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>

        {/* LAYOUT */}
        <div className="border border-white/5 rounded-xl bg-white/[0.02] overflow-hidden">
            <button onClick={() => toggleSection('LAYOUT')} className={`w-full flex items-center justify-between p-4 transition-colors ${openSections.LAYOUT ? 'bg-white/5 text-white' : 'text-slate-400'}`}>
                <div className="flex items-center gap-3">
                    <Layout size={16} className={openSections.LAYOUT ? "text-purple-400" : ""} />
                    <span className="text-xs font-bold uppercase tracking-wider">Layout</span>
                </div>
                {openSections.LAYOUT ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
            </button>
            {openSections.LAYOUT && (
                <div className="p-4 border-t border-white/5 space-y-6">
                    {/* Header Style */}
                    <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block mb-3">Header Style</label>
                        <div className="grid grid-cols-2 gap-2">
                            {HEADER_OPTIONS.map(opt => (
                                <button
                                    key={opt.id}
                                    onClick={() => update('layout', 'headerStyle', opt.id)}
                                    className={`flex items-center gap-2 p-2.5 rounded-lg border text-left transition-all ${theme.layout.headerStyle === opt.id ? 'bg-purple-600/20 border-purple-500 text-white' : 'bg-black/20 border-white/5 text-slate-400 hover:bg-white/5'}`}
                                >
                                    <opt.icon size={14} />
                                    <span className="text-[10px] font-bold uppercase">{opt.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Watermark Controls - ADDED AS REQUESTED */}
                    <div className="pt-4 border-t border-white/5">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Background Watermark</span>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input 
                                    type="checkbox" 
                                    className="sr-only peer"
                                    checked={theme.layout.showWatermark}
                                    onChange={(e) => update('layout', 'showWatermark', e.target.checked)}
                                />
                                <div className="w-9 h-5 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-purple-600"></div>
                            </label>
                        </div>

                        {theme.layout.showWatermark && (
                            <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
                                <div>
                                    <label className="text-[10px] font-bold text-slate-500 uppercase mb-1.5 block">Watermark Text</label>
                                    <input 
                                        type="text"
                                        value={theme.layout.watermarkText}
                                        onChange={(e) => update('layout', 'watermarkText', e.target.value)}
                                        className="w-full bg-black/40 border border-slate-700 rounded-lg px-3 py-2.5 text-xs text-white outline-none focus:border-purple-500 font-bold"
                                        placeholder="DRAFT"
                                    />
                                </div>
                                <div>
                                    <div className="flex justify-between mb-1.5">
                                        <label className="text-[10px] font-bold text-slate-500 uppercase">Opacity Level</label>
                                        <span className="text-[10px] font-mono text-slate-400">{theme.layout.watermarkOpacity}%</span>
                                    </div>
                                    <input 
                                        type="range"
                                        min="0"
                                        max="100"
                                        value={theme.layout.watermarkOpacity}
                                        onChange={(e) => update('layout', 'watermarkOpacity', Number(e.target.value))}
                                        className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>

        {/* TYPOGRAPHY */}
        <div className="border border-white/5 rounded-xl bg-white/[0.02] overflow-hidden">
            <button onClick={() => toggleSection('TYPOGRAPHY')} className={`w-full flex items-center justify-between p-4 transition-colors ${openSections.TYPOGRAPHY ? 'bg-white/5 text-white' : 'text-slate-400'}`}>
                <div className="flex items-center gap-3">
                    <Type size={16} className={openSections.TYPOGRAPHY ? "text-emerald-400" : ""} />
                    <span className="text-xs font-bold uppercase tracking-wider">Typography</span>
                </div>
                {openSections.TYPOGRAPHY ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
            </button>
            {openSections.TYPOGRAPHY && (
                <div className="p-4 border-t border-white/5 space-y-4">
                    <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block mb-2">Header Font</label>
                        <select 
                            value={theme.typography.headerFont}
                            onChange={(e) => update('typography', 'headerFont', e.target.value)}
                            className="w-full bg-black/40 border border-white/10 rounded-lg p-2 text-xs text-white"
                        >
                            <option value="inter">Inter (Clean)</option>
                            <option value="playfair">Playfair (Serif)</option>
                            <option value="mono">Roboto Mono (Tech)</option>
                            <option value="roboto">Roboto (Standard)</option>
                        </select>
                    </div>
                </div>
            )}
        </div>

        {/* FOOTER */}
        <div className="border border-white/5 rounded-xl bg-white/[0.02] overflow-hidden">
            <button onClick={() => toggleSection('FOOTER')} className={`w-full flex items-center justify-between p-4 transition-colors ${openSections.FOOTER ? 'bg-white/5 text-white' : 'text-slate-400'}`}>
                <div className="flex items-center gap-3">
                    <FileText size={16} className={openSections.FOOTER ? "text-amber-400" : ""} />
                    <span className="text-xs font-bold uppercase tracking-wider">Footer Content</span>
                </div>
                {openSections.FOOTER ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
            </button>
            {openSections.FOOTER && (
                <div className="p-4 border-t border-white/5 space-y-4">
                    <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block mb-2">Terms & Conditions</label>
                        <textarea 
                            value={theme.footer.customTerms}
                            onChange={(e) => update('footer', 'customTerms', e.target.value)}
                            className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-xs text-white h-20 resize-none focus:border-amber-500/50 outline-none"
                        />
                    </div>
                    <div className="flex items-center justify-between">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Show Bank Details</label>
                        <input type="checkbox" checked={theme.footer.showBankDetails} onChange={(e) => update('footer', 'showBankDetails', e.target.checked)} className="accent-amber-500" />
                    </div>
                    <div className="flex items-center justify-between">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Show Signature</label>
                        <input type="checkbox" checked={theme.footer.showSignature} onChange={(e) => update('footer', 'showSignature', e.target.checked)} className="accent-amber-500" />
                    </div>
                </div>
            )}
        </div>
    </div>
  );
}
