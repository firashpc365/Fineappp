
import React from 'react';
import { QuotationThemeConfig } from '../../types';
import { Building2, MapPin, Mail, Phone, Hash, ShieldCheck, User } from 'lucide-react';
// @ts-ignore
import Barcode from 'react-barcode';

// Mock Data for Preview Content
const PREVIEW_DATA = {
  id: 'QT-2024-001',
  date: new Date().toLocaleDateString(),
  validity: '30 Days',
  client: {
    name: 'Future Client Corp',
    address: '123 Business Bay, Riyadh',
    vat: '3000123456789',
    cr: '1010101010'
  },
  items: [
    { title: 'Professional Service A', desc: 'Consultation & Planning Phase', qty: 10, price: 450 },
    { title: 'Material Supply', desc: 'Premium grade components', qty: 5, price: 1200 },
    { title: 'Installation', desc: 'On-site deployment team', qty: 1, price: 2500 },
  ]
};

interface LivePreviewProps {
  config: QuotationThemeConfig;
}

export default function LivePreview({ config }: LivePreviewProps) {
  const { global, palette, typography, header, content, footer, watermark } = config;
  
  // Dynamic Company Details based on Core Selection
  const getCompanyDetails = () => {
    switch (config.core) {
      case 'JAG': return { name: 'JAG Arabia Contracting', address: 'King Fahd Road, Al Khobar 31952', email: 'projects@jagarabia.sa', cr: '2051056789', vat: '300456789100003', bank: { name: 'Saudi National Bank', iban: 'SA88 1000 0000 5555 4444 3333' } };
      case 'SITE': return { name: 'Site Services Co.', address: 'Jubail Industrial City', email: 'info@siteservices.sa', cr: '1010101010', vat: '300300300', bank: { name: 'Riyad Bank', iban: 'SA55 2000 0000 9090 1010 3030' } };
      case 'RIGHT': return { name: 'Right Events', address: 'Corniche Road, Khobar', email: 'connect@rightevents.sa', cr: '1020304050', vat: '310101010', bank: { name: 'SAB', iban: 'SA12 5500 0000 7070 8080 9090' } };
      case 'ELITEPRO': 
      default: return { name: 'ElitePro Events', address: 'Al Souq, Dammam 32242', email: 'info@elitepro.com', cr: '2051056789', vat: '300581379100003', bank: { name: 'Al Rajhi Bank', iban: 'SA42 8000 0000 6080 1010 2200' } };
    }
  };
  const company = getCompanyDetails();

  // Core Identity Visuals
  const getCoreVisuals = () => {
    switch (config.core) {
      case 'JAG':
        return {
          container: 'bg-stone-50 border-l-[12px] border-l-[#7f1d1d]',
          headerBorder: 'border-b-4 border-[#7f1d1d]',
          tableHeader: 'bg-[#1a1a1a] text-white uppercase tracking-wider',
          highlightText: 'text-[#7f1d1d]',
          accentBorder: 'border-[#7f1d1d]',
          barcodeColor: '#7f1d1d'
        };
      case 'SITE':
        return {
          container: 'bg-white ring-1 ring-blue-100 border-t-[8px] border-t-blue-600',
          headerBorder: 'border-b-2 border-dashed border-blue-300',
          tableHeader: 'bg-blue-50 text-blue-900 border-y border-blue-200 uppercase tracking-wide',
          highlightText: 'text-blue-600',
          accentBorder: 'border-blue-600',
          barcodeColor: '#2563eb'
        };
      case 'RIGHT':
        return {
          container: 'bg-white border-x-[16px] border-black',
          headerBorder: 'border-b border-black',
          tableHeader: 'bg-black text-white font-serif italic tracking-widest',
          highlightText: 'text-black',
          accentBorder: 'border-black',
          barcodeColor: '#000000'
        };
      case 'ELITEPRO':
      default:
        return {
          container: 'bg-white shadow-2xl',
          headerBorder: 'border-b border-gray-100',
          tableHeader: `bg-slate-50 text-[${palette.textHeading}] font-bold`,
          highlightText: `text-[${palette.primary}]`,
          accentBorder: `border-[${palette.primary}]`,
          barcodeColor: palette.primary
        };
    }
  };
  const coreStyle = getCoreVisuals();

  // Dimensions for scaling
  const width = global.orientation === 'PORTRAIT' ? 210 : 297; // mm
  const height = global.orientation === 'PORTRAIT' ? 297 : 210; // mm
  
  const subtotal = PREVIEW_DATA.items.reduce((s, i) => s + (i.price * i.qty), 0);
  const vat = subtotal * 0.15;
  const total = subtotal + vat;

  const fontStyle = { fontFamily: typography.bodyFont, fontSize: `${typography.baseFontSize}px`, color: palette.textBody };
  const headingStyle = { fontFamily: typography.headerFont, color: palette.textHeading };
  const primaryStyle = { color: palette.primary };
  const bgPrimary = { backgroundColor: palette.primary };

  // --- Header Layout Logic ---
  const isBlock = header.layout === 'BLOCK' || header.layout === 'BOLD_STRIP';
  const isIndustrial = header.layout === 'INDUSTRIAL';
  const isCentered = header.layout === 'CENTERED';
  const isMinimal = header.layout === 'MINIMAL';

  // Header Styles
  const getHeaderClasses = () => {
    if (isBlock) return 'flex flex-row justify-between items-center text-white p-12 -mx-[10mm] -mt-[10mm] mb-12 shadow-lg';
    if (isIndustrial) return `flex flex-row justify-between items-start border-b-4 border-slate-900 pb-8 mb-10 bg-slate-100 p-8 -mx-[10mm] -mt-[10mm]`;
    if (isCentered) return 'flex flex-col items-center text-center mb-10 pb-6 border-b border-slate-100';
    if (isMinimal) return 'flex flex-row items-center justify-between border-b pb-6 mb-8 pt-4';
    return `flex flex-row justify-between items-start mb-10 ${coreStyle.headerBorder} pb-8 pt-4`; // Standard
  };

  const headerBgStyle = isBlock ? bgPrimary : (isIndustrial ? { backgroundColor: '#f1f5f9' } : { backgroundColor: palette.backgroundHeader });
  const headerTextStyle = isBlock ? { color: 'white' } : (isIndustrial ? { color: '#0f172a' } : { color: palette.textHeading });

  // Render Logic Helpers
  const Logo = () => (
    header.logoUrl ? (
      <img 
        src={header.logoUrl} 
        alt="Logo" 
        style={{ width: `${header.logoSize}px` }} 
        className="object-contain" 
      />
    ) : (
      <div 
        style={{ width: `${header.logoSize}px`, height: `${header.logoSize * 0.5}px`, minWidth: '100px' }} 
        className={`flex items-center justify-center font-bold text-xs uppercase tracking-widest border-2 rounded-sm
          ${isBlock ? 'border-white/30 text-white' : (isIndustrial ? 'border-slate-900 text-slate-900' : 'border-slate-200 text-slate-400 bg-slate-50')}
        `}
      >
        LOGO
      </div>
    )
  );

  return (
    <div className="flex-1 w-full h-full flex items-center justify-center bg-slate-950 p-10 overflow-hidden relative">
      
      {/* Container simulating A4 Scale */}
      <div 
        className={`shadow-2xl transition-all duration-300 ease-out origin-center relative overflow-hidden ${coreStyle.container}`}
        style={{
          width: `${width}mm`,
          height: `${height}mm`,
          transform: 'scale(0.75)',
          padding: `${global.margins}mm`,
          ...fontStyle
        }}
      >
        {/* --- WATERMARK --- */}
        {watermark.enabled && (
          <div 
            className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none overflow-hidden"
            style={{ opacity: watermark.opacity }}
          >
            {watermark.type === 'TEXT' ? (
              <h1 className="text-[150px] font-black -rotate-45 whitespace-nowrap" style={{ color: palette.primary }}>
                {watermark.text}
              </h1>
            ) : watermark.imageUrl ? (
              <img src={watermark.imageUrl} className="w-[80%] opacity-50 transform -rotate-12" alt="" />
            ) : null}
          </div>
        )}

        <div className="w-full h-full relative flex flex-col z-10">
          
          {/* --- HEADER --- */}
          <div 
            className={getHeaderClasses()}
            style={headerBgStyle}
          >
             {isBlock && <div className="absolute inset-0 opacity-10 bg-black mix-blend-multiply pointer-events-none" />}

             {/* Logo Section */}
             <div className={`relative z-10 ${header.logoPosition === 'right' ? 'order-last' : ''} ${header.logoPosition === 'center' ? 'mx-auto mb-6' : ''}`}>
               {header.showLogo && <Logo />}
               
               {/* Provider Info (Standard/Minimal only) */}
               {!isBlock && !isIndustrial && !isCentered && (
                 <div className="mt-3 text-[10px] leading-tight opacity-70">
                    <p className="font-bold text-sm mb-1">{company.name}</p>
                    <p>{company.address}</p>
                 </div>
               )}
             </div>

             {/* Title & Meta Section */}
             <div className={`relative z-10 ${isCentered ? 'mt-4' : 'text-right'}`}>
                <h1 className="text-5xl font-black uppercase tracking-tighter leading-none" style={{ ...headingStyle, ...headerTextStyle }}>
                  {header.customTitle}
                </h1>
                
                {/* Specific Layout Adjustments for Header Info */}
                {isIndustrial ? (
                   <div className="mt-4 text-xs font-bold text-slate-800 flex flex-col gap-1 items-end">
                      <p className="bg-slate-200 px-2 py-1">REF: #{PREVIEW_DATA.id}</p>
                      <p>DATE: {PREVIEW_DATA.date}</p>
                   </div>
                ) : (
                   <>
                    <p className={`font-mono text-sm font-bold mt-2 ${isBlock ? 'opacity-80' : 'opacity-70'}`}>#{PREVIEW_DATA.id}</p>
                    <div className={`mt-2 text-[10px] font-bold ${isBlock ? 'opacity-90' : 'opacity-80'}`}>
                       <p>Date: {PREVIEW_DATA.date}</p>
                       <p>Valid: {PREVIEW_DATA.validity}</p>
                    </div>
                   </>
                )}
             </div>
          </div>

          {/* Wrapper for content to respect padding if header was full bleed */}
          <div style={{ padding: (isBlock || isIndustrial) ? `0 ${global.margins}mm` : 0 }} className="flex-1 flex flex-col">

            {/* --- BILL TO & INFO --- */}
            <div className="grid grid-cols-2 gap-12 mb-10 relative z-10">
               <div className={`${coreStyle.container.includes('stone') ? 'bg-white/50 p-6 border border-stone-200' : ''}`}>
                  <div className={`flex items-center gap-2 mb-3 pb-2 ${config.core === 'SITE' ? 'border-b border-blue-200' : 'border-b border-slate-100'}`}>
                     <User size={12} className={coreStyle.highlightText.replace('text-', 'text-opacity-70 text-')} />
                     <p className={`text-[10px] font-black uppercase tracking-widest ${coreStyle.highlightText}`}>Prepared For</p>
                  </div>
                  <h3 className="text-xl font-bold" style={headingStyle}>{PREVIEW_DATA.client.name}</h3>
                  <p className="text-xs opacity-80 whitespace-pre-line mt-2 leading-relaxed">{PREVIEW_DATA.client.address}</p>
                  <div className="flex gap-2 mt-4">
                     {content.showVat && <span className="text-[9px] px-2 py-1 border rounded opacity-70 font-mono bg-slate-50">VAT: {PREVIEW_DATA.client.vat}</span>}
                     {content.showCr && <span className="text-[9px] px-2 py-1 border rounded opacity-70 font-mono bg-slate-50">CR: {PREVIEW_DATA.client.cr}</span>}
                  </div>
               </div>
               
               <div className={`text-right ${isIndustrial ? "flex flex-col justify-end" : ""}`}>
                  <p className={`text-[10px] font-black uppercase tracking-widest mb-3 opacity-50`}>Provider Info</p>
                  <p className="text-sm font-bold mb-1">{company.name}</p>
                  <p className="text-xs opacity-70 mb-2">{company.email}</p>
                  <p className="text-xs font-bold">{company.address}</p>
               </div>
            </div>

            {/* --- TABLE --- */}
            <div className="flex-1 relative z-10">
               <table className="w-full text-left border-collapse">
                  <thead>
                     <tr className={coreStyle.tableHeader} style={!isIndustrial && !isBlock && config.core === 'ELITEPRO' ? { borderBottom: `2px solid ${palette.primary}`, backgroundColor: 'transparent', color: palette.textHeading } : {}}>
                        <th className="py-3 px-3 text-[10px] font-black uppercase first:rounded-tl-lg">Item Description</th>
                        <th className="py-3 px-3 text-[10px] font-black uppercase text-center w-24">Qty</th>
                        <th className="py-3 px-3 text-[10px] font-black uppercase text-right w-32">Unit Price</th>
                        <th className="py-3 px-3 text-[10px] font-black uppercase text-right w-32 last:rounded-tr-lg">Total</th>
                     </tr>
                  </thead>
                  <tbody className="text-sm">
                     {PREVIEW_DATA.items.map((item, i) => (
                        <tr 
                          key={i} 
                          className={`${content.tableStyle === 'STRIPED' && i % 2 !== 0 ? 'bg-slate-50' : ''} ${config.core === 'JAG' ? 'border-b border-stone-200' : ''}`}
                          style={content.tableStyle === 'GRID' ? { border: '1px solid #e2e8f0' } : { borderBottom: config.core === 'SITE' ? '1px dashed #bfdbfe' : '1px solid #f1f5f9' }}
                        >
                           <td className="py-4 px-3">
                              <p className="font-bold" style={{ color: palette.textHeading }}>{item.title}</p>
                              <p className="text-[10px] opacity-70 mt-1">{item.desc}</p>
                           </td>
                           <td className="py-4 px-3 text-center font-bold">{item.qty}</td>
                           <td className="py-4 px-3 text-right font-mono opacity-80">{item.price}</td>
                           <td className="py-4 px-3 text-right font-mono font-bold" style={primaryStyle}>{(item.price * item.qty).toLocaleString()}</td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>

            {/* --- TOTALS --- */}
            <div className="flex justify-end mt-8 mb-12 relative z-10">
               <div className={`w-80 space-y-4 p-6 rounded-xl ${config.core === 'SITE' ? 'bg-blue-50/50' : 'bg-slate-50/50'}`}>
                  <div className="flex justify-between text-xs font-bold opacity-70">
                     <span>Subtotal</span>
                     <span>SAR {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xs font-bold opacity-70">
                     <span>VAT (15%)</span>
                     <span>SAR {vat.toLocaleString()}</span>
                  </div>
                  <div className="h-px bg-current opacity-20 my-2" />
                  <div className="flex justify-between items-end">
                     <span className="text-sm font-black uppercase opacity-80">Grand Total</span>
                     <span className={`text-3xl font-black tracking-tighter ${coreStyle.highlightText}`}>SAR {total.toLocaleString()}</span>
                  </div>
               </div>
            </div>

            {/* --- FOOTER --- */}
            <div className={`mt-auto pt-8 border-t-2 ${isIndustrial ? 'border-slate-900' : 'border-slate-100'} relative z-10`}>
               <div className="flex justify-between items-end">
                  <div className="max-w-[60%] space-y-4">
                     {footer.showBankDetails && (
                        <div className="text-[10px] opacity-80">
                           <p className="font-bold uppercase mb-2 flex items-center gap-2">
                             <Building2 size={12} /> Bank Details
                           </p>
                           <p className="font-bold text-sm">{company.bank.name}</p>
                           <p className="font-mono tracking-wide mt-1 bg-slate-100 inline-block px-2 py-1 rounded">{company.bank.iban}</p>
                        </div>
                     )}
                     {footer.showTerms && (
                        <div className="text-[9px] opacity-70 leading-relaxed max-w-sm pt-4">
                           <span className="font-bold uppercase mr-1">Terms:</span>
                           {footer.customFooterNote || "Payment due within 15 days of invoice date."}
                        </div>
                     )}
                  </div>
                  
                  <div className="flex flex-col items-end gap-6">
                     {footer.showSignature && (
                        <div className="text-center w-48">
                           <div className="h-20 border-b border-slate-300 mb-2"></div>
                           <p className="text-[9px] font-black uppercase opacity-50">Authorized Signature</p>
                        </div>
                     )}
                     <Barcode value={PREVIEW_DATA.id} width={1} height={30} displayValue={false} lineColor={coreStyle.barcodeColor} background="transparent" />
                  </div>
               </div>
               
               {/* Decorative Bottom Strip */}
               {!isBlock && !isIndustrial && <div className="absolute bottom-0 left-0 w-full h-3" style={bgPrimary} />}
            </div>
          
          </div> {/* End content wrapper */}

        </div>
      </div>
    </div>
  );
}
