
import React from 'react';
import { QuotationTheme, CoreTemplate } from '../../types/design';
import { User, ShieldCheck, Mail, MapPin } from 'lucide-react';
// @ts-ignore
import Barcode from 'react-barcode';

interface PreviewProps {
  theme: QuotationTheme;
}

// Company Profiles Data
const COMPANY_PROFILES: Record<CoreTemplate, any> = {
  JAG: {
    name: 'JAG Arabia Contracting',
    address: 'King Fahd Road, Al Khobar 31952, Saudi Arabia',
    vat: '300456789100003',
    cr: '2051056789',
    bank: 'Saudi National Bank',
    iban: 'SA88 1000 0000 5555 4444 3333'
  },
  ELITEPRO: {
    name: 'ElitePro Events & Advertising',
    address: 'Al Souq, Dammam 32242, Saudi Arabia',
    vat: '300581379100003',
    cr: '2051056789',
    bank: 'Al Rajhi Bank',
    iban: 'SA42 8000 0000 6080 1010 2200'
  },
  SITE: {
    name: 'Site Services Co.',
    address: 'Jubail Industrial City, Support Rd',
    vat: '300300300',
    cr: '1010101010',
    bank: 'Riyad Bank',
    iban: 'SA55 2000 0000 9090 1010 3030'
  },
  RIGHT: {
    name: 'Right Events Co.',
    address: 'Corniche Road, Khobar',
    vat: '310101010',
    cr: '1020304050',
    bank: 'SAB (Saudi Awwal Bank)',
    iban: 'SA12 5500 0000 7070 8080 9090'
  }
};

export default function LivePreview({ theme }: PreviewProps) {
  const primaryColor = theme.branding.primaryColor;
  const company = COMPANY_PROFILES[theme.core];
  
  const getFontClass = (font: string) => {
    if (font === 'serif' || font === 'playfair') return 'font-serif';
    if (font === 'mono') return 'font-mono';
    if (font === 'roboto') return 'font-sans'; // Assume imported or fallback
    return 'font-sans'; // Default Inter/Roboto
  };

  const headerFont = getFontClass(theme.typography.headerFont);
  const bodyFont = getFontClass(theme.typography.bodyFont);

  // Layout Conditionals based on theme.layout.headerStyle
  const style = theme.layout.headerStyle;
  const isBlock = style === 'block';
  const isIndustrial = style === 'industrial';
  const isCentered = style === 'centered';
  const isMinimal = style === 'minimal';
  // Standard is default

  // --- Dynamic Styles based on Core Identity ---
  const getCoreStyles = () => {
    switch (theme.core) {
      case 'JAG':
        return {
          wrapper: 'border-l-[12px] border-red-700 bg-stone-50',
          headerAccent: 'border-b-4 border-red-700',
          tableHead: 'bg-stone-900 text-white uppercase tracking-wider',
          highlight: 'text-red-700',
          barcodeColor: '#b91c1c'
        };
      case 'SITE':
        return {
          wrapper: 'border-t-[8px] border-blue-600 bg-white ring-1 ring-blue-50',
          headerAccent: 'border-b-2 border-dashed border-blue-300',
          tableHead: 'bg-blue-50 text-blue-900 border-y border-blue-200 uppercase tracking-wide',
          highlight: 'text-blue-600',
          barcodeColor: '#2563eb'
        };
      case 'RIGHT':
        return {
          wrapper: 'border-x-[16px] border-black bg-stone-50',
          headerAccent: 'border-b border-black',
          tableHead: 'bg-black text-white font-serif italic tracking-widest',
          highlight: 'text-black',
          barcodeColor: '#000000'
        };
      case 'ELITEPRO':
      default:
        return {
          wrapper: 'bg-white shadow-xl',
          headerAccent: 'border-b border-gray-100',
          tableHead: 'bg-gray-100 text-gray-600 font-bold',
          highlight: 'text-teal-600',
          barcodeColor: primaryColor
        };
    }
  };

  const coreStyles = getCoreStyles();

  // Header Background & Text Logic
  const headerContainerClass = `
    relative z-10 transition-all duration-300 mb-8
    ${isBlock ? 'p-[12mm] flex items-center justify-between text-white' : ''}
    ${isIndustrial ? 'p-[12mm] flex items-start justify-between border-b-4 border-slate-800 bg-slate-100 text-slate-900' : ''}
    ${isCentered ? 'p-[12mm] flex flex-col items-center text-center' : ''}
    ${isMinimal ? 'p-[12mm] flex items-center justify-between border-b border-slate-200 pb-6 pt-4' : ''}
    ${(!isBlock && !isIndustrial && !isCentered && !isMinimal) ? 'p-[12mm] flex items-start justify-between border-b-2 border-slate-100 pb-8 pt-4' : ''} 
    ${!isBlock && !isIndustrial ? coreStyles.headerAccent : ''}
  `;

  return (
    <div 
      className={`mx-auto relative overflow-hidden transition-all duration-300 ${bodyFont} ${coreStyles.wrapper}`}
      style={{ 
        width: '210mm', 
        minHeight: '297mm', 
        padding: isBlock || isIndustrial ? '0' : '12mm', 
        fontSize: `${theme.typography.baseSize}px`
      }}
    >
      {/* WATERMARK */}
      {theme.layout.showWatermark && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden">
          <h1 
            className="text-9xl font-black text-slate-900 transform -rotate-45 whitespace-nowrap select-none" 
            style={{ opacity: theme.layout.watermarkOpacity / 100 }}
          >
            {theme.layout.watermarkText}
          </h1>
        </div>
      )}

      {/* HEADER SECTION */}
      <header 
        className={headerContainerClass}
        style={{
          backgroundColor: isBlock ? primaryColor : (isIndustrial ? '#f1f5f9' : 'transparent'),
        }}
      >
         {isBlock && <div className="absolute inset-0 opacity-10 bg-black mix-blend-multiply pointer-events-none" />}

         {/* Logo Container */}
         <div className={`
            relative z-10
            ${isCentered ? 'order-first mb-6 mx-auto' : ''}
            ${theme.branding.logoPosition === 'center' && !isCentered ? 'mx-auto order-2' : ''}
            ${theme.branding.logoPosition === 'right' && !isCentered ? 'order-last' : ''}
         `}>
            <div 
              className={`rounded flex items-center justify-center font-bold uppercase tracking-widest transition-all
                ${isBlock ? 'bg-white/20 text-white' : (isIndustrial ? 'bg-slate-800 text-white border-2 border-slate-800' : 'bg-slate-100 text-slate-400')}
              `}
              style={{ width: `${theme.branding.logoSize * 2}px`, height: `${theme.branding.logoSize * 0.7}px`, minWidth: '100px' }}
            >
                LOGO
            </div>
         </div>

         {/* Header Text Details */}
         <div className={`
            relative z-10
            ${isCentered ? 'mt-2' : ''}
            ${!isCentered && theme.branding.logoPosition === 'left' ? 'text-right' : ''}
            ${!isCentered && theme.branding.logoPosition === 'right' ? 'text-left' : ''}
            ${!isCentered && theme.branding.logoPosition === 'center' ? 'flex-1' : ''}
         `}>
            <h1 
              className={`text-4xl font-black uppercase mb-1 leading-none tracking-tight ${headerFont}`} 
              style={{ color: isBlock ? 'white' : (isIndustrial ? '#1e293b' : primaryColor) }}
            >
              {company.name}
            </h1>
            
            <div className={`mt-3 space-y-0.5 text-xs font-medium ${isBlock ? 'text-white/80' : 'text-slate-500'}`}>
               <div className={`flex items-center gap-2 ${isCentered ? 'justify-center' : (!isCentered && theme.branding.logoPosition === 'left' ? 'justify-end' : 'justify-start')}`}>
                 <span className="font-bold bg-black/10 px-2 rounded">QT-2025-001</span>
               </div>
               <p>{company.address}</p>
               <p>CR: {company.cr} | VAT: {company.vat}</p>
            </div>
         </div>
      </header>

      {/* Content Wrapper (Padding applied if header was full width) */}
      <div style={{ padding: isBlock || isIndustrial ? '0 12mm 12mm' : '0' }}>

        {/* CLIENT INFO */}
        <div className="grid grid-cols-2 gap-8 mb-10 relative z-10">
           <div className={`border rounded p-5 bg-slate-50/50 ${theme.layout.tableStyle === 'clean' ? 'border-transparent pl-0' : 'border-slate-200'}`}>
              <div className={`flex items-center gap-2 mb-3 text-[10px] font-black uppercase tracking-widest ${coreStyles.highlight}`}>
                 <User size={12} /> Prepared For
              </div>
              <p className="font-bold text-xl mb-1 text-slate-900" style={{ fontFamily: theme.typography.headerFont }}>Aramco Services</p>
              <p className="text-sm text-slate-600">Attn: Procurement Dept</p>
              <div className="flex gap-2 mt-2">
                 <span className="text-[10px] font-mono bg-white border px-2 py-0.5 rounded text-slate-500">VAT: 300012345</span>
                 <span className="text-[10px] font-mono bg-white border px-2 py-0.5 rounded text-slate-500">CR: 10102020</span>
              </div>
           </div>
           
           <div className="flex flex-col items-end justify-start pt-2">
              <div className="text-right mb-4">
                 <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Date Issued</p>
                 <p className="text-sm font-medium">October 24, 2025</p>
              </div>
              <div className="text-right">
                 <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Valid Until</p>
                 <p className="text-sm font-medium">November 23, 2025</p>
              </div>
              <div className="mt-4">
                 <Barcode value="QT-2025-001" width={1.2} height={35} displayValue={false} lineColor={coreStyles.barcodeColor} background="transparent" />
              </div>
           </div>
        </div>

        {/* TABLE */}
        <div className="mb-8 relative z-10">
          <table className="w-full text-sm">
            <thead>
               <tr className={
                 isMinimal ? 'border-b-2 border-slate-200' :
                 coreStyles.tableHead
               }>
                  <th className="p-3 text-left font-bold uppercase text-xs tracking-wide first:rounded-tl-lg" style={{ color: isMinimal ? primaryColor : undefined }}>Description</th>
                  <th className="p-3 text-center w-24 font-bold uppercase text-xs tracking-wide" style={{ color: isMinimal ? primaryColor : undefined }}>Qty</th>
                  <th className="p-3 text-right w-32 font-bold uppercase text-xs tracking-wide" style={{ color: isMinimal ? primaryColor : undefined }}>Price</th>
                  <th className="p-3 text-right w-32 font-bold uppercase text-xs tracking-wide last:rounded-tr-lg" style={{ color: isMinimal ? primaryColor : undefined }}>Total</th>
               </tr>
            </thead>
            <tbody className={theme.layout.tableStyle === 'grid' ? 'divide-y divide-x border border-t-0 border-slate-200' : 'divide-y divide-slate-100'}>
               {[1, 2, 3].map((i) => (
                  <tr key={i} className={theme.layout.tableStyle === 'striped' && i % 2 === 0 ? 'bg-slate-50' : ''}>
                     <td className="p-4 font-medium text-slate-700">
                        Industrial Equipment Rental Item #{i}
                        <p className="text-[10px] text-slate-400 font-normal mt-0.5">Specifications and details regarding item...</p>
                     </td>
                     <td className="p-4 text-center text-slate-500 font-mono">1</td>
                     <td className="p-4 text-right font-mono text-slate-600">1,000.00</td>
                     <td className="p-4 text-right font-mono font-bold text-slate-900">1,000.00</td>
                  </tr>
               ))}
            </tbody>
          </table>
        </div>

        {/* FOOTER & TOTALS */}
        <div className="mt-auto relative z-10">
           <div className="flex justify-end mb-8">
              <div className="w-72 space-y-3">
                 <div className="flex justify-between text-sm">
                    <span className="text-slate-500 font-medium">Subtotal</span>
                    <span className="font-mono font-bold text-slate-700">3,000.00</span>
                 </div>
                 <div className="flex justify-between text-sm">
                    <span className="text-slate-500 font-medium">VAT (15%)</span>
                    <span className="font-mono font-bold text-slate-700">450.00</span>
                 </div>
                 <div className="h-px bg-slate-200" />
                 <div className={`flex justify-between text-xl font-black pt-1 ${coreStyles.highlight}`}>
                    <span>Total</span>
                    <span className="font-mono">3,450.00</span>
                 </div>
              </div>
           </div>

           <div className="border-t border-slate-200 pt-6 grid grid-cols-2 gap-12">
              <div className="text-xs text-slate-500 space-y-2">
                 <strong className="text-slate-900 block uppercase tracking-wide text-[10px]">Terms & Conditions</strong>
                 <p className="whitespace-pre-wrap leading-relaxed">{theme.footer.customTerms}</p>
                 {theme.footer.showBankDetails && (
                    <div className="mt-4 pt-4 border-t border-slate-100">
                       <strong className="text-slate-900 block uppercase tracking-wide text-[10px] mb-1">Bank Details</strong>
                       <p>{company.bank} - {company.iban}</p>
                    </div>
                 )}
              </div>
              {theme.footer.showSignature && (
                 <div className="flex flex-col items-center justify-end h-32 pb-2 w-full">
                    <div className="h-20 w-40 border-b border-slate-300 mb-2"></div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Authorized Signature</span>
                 </div>
              )}
           </div>
           
           {/* Page Footer Bar */}
           {!isBlock && !isIndustrial && (
             <div 
               className="mt-8 -mx-[12mm] -mb-[12mm] py-3 px-[12mm] flex justify-between text-[10px] text-white opacity-90" 
               style={{ backgroundColor: primaryColor }}
             >
                <span className="font-medium tracking-wide">System Generated</span>
                <span className="font-mono">Page 1 of 1</span>
             </div>
           )}
        </div>
      </div>
    </div>
  );
}
