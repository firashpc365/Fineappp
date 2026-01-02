
import React from 'react';
// @ts-ignore
import Barcode from 'react-barcode';
import { Building2, MapPin, Calendar, CreditCard, Hash, ShieldCheck, Mail, Phone, Globe } from 'lucide-react';
import { CompanyProfile } from '../../lib/companyConfig';
import { QuotationThemeConfig } from '../../types';

interface InvoiceItem {
  id: number;
  title: string;
  description: string;
  qty: number;
  price: number;
}

interface QuotationProps {
  company: CompanyProfile;
  customLogo?: string | null;
  logoSize?: number;
  headerImage?: string | null;
  scopeOfWork?: string;
  designOverride?: any; // kept for legacy compatibility but not used
  activeTheme?: QuotationThemeConfig; // NEW: The main config object
  data: {
    id: string;
    date: string;
    validity: string;
    clientName: string;
    clientAddress: string;
    clientVat?: string;
    clientCr?: string;
    items: InvoiceItem[];
    salesman?: string;
    commissionAmount?: number;
    terms?: string;
  };
}

export const QuotationTemplate = React.forwardRef<HTMLDivElement, QuotationProps>(
  ({ company, customLogo, logoSize = 120, headerImage, scopeOfWork, activeTheme, data }, ref) => {
    
    // Default theme fallback if activeTheme is missing
    const theme = activeTheme || {
      palette: { primary: company.color.primary.includes('#') ? company.color.primary : '#000000', textHeading: '#000000', textBody: '#333333', backgroundHeader: '#ffffff' },
      typography: { headerFont: 'Inter', bodyFont: 'Inter', baseFontSize: 12 },
      header: { layout: 'STANDARD', showLogo: true, logoPosition: 'left', logoSize: logoSize, customTitle: 'QUOTATION' },
      watermark: { enabled: false },
      content: { tableStyle: 'STRIPED', showVat: true, showCr: true },
      footer: { showBankDetails: true, showSignature: true, showTerms: true, customFooterNote: '' }
    } as QuotationThemeConfig;

    const subtotal = data.items.reduce((acc, item) => acc + (item.qty * (item.price || 0)), 0);
    const vat = subtotal * 0.15; // 15% VAT
    const total = subtotal + vat;

    // Logic to determine logo source: Custom Upload -> Theme Config -> Company Default
    const logoSource = customLogo || theme.header.logoUrl || company.logo;
    
    const fontStyle = { fontFamily: theme.typography.bodyFont, fontSize: `${theme.typography.baseFontSize}px`, color: theme.palette.textBody };
    const headingStyle = { fontFamily: theme.typography.headerFont, color: theme.palette.textHeading };
    const primaryColor = theme.palette.primary;
    const bgPrimary = { backgroundColor: primaryColor };
    const textPrimary = { color: primaryColor };
    const borderPrimary = { borderColor: primaryColor };

    // --- RENDER HELPERS ---
    const Logo = () => (
      <img 
        src={logoSource} 
        alt={company.name} 
        style={{ width: `${theme.header.logoSize}px` }} 
        className="object-contain" 
      />
    );

    return (
      <div 
        ref={ref} 
        className="w-[210mm] min-h-[297mm] bg-white mx-auto relative flex flex-col overflow-hidden"
        style={{ 
          fontFamily: theme.typography.bodyFont,
          padding: `${(theme.global?.margins || 10)}mm`,
          color: theme.palette.textBody
        }}
      >
        {/* --- WATERMARK --- */}
        {theme.watermark.enabled && (
          <div 
            className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none overflow-hidden"
            style={{ opacity: theme.watermark.opacity }}
          >
            {theme.watermark.type === 'TEXT' ? (
              <h1 className="text-[150px] font-black -rotate-45 whitespace-nowrap" style={{ color: primaryColor }}>
                {theme.watermark.text}
              </h1>
            ) : theme.watermark.imageUrl ? (
              <img src={theme.watermark.imageUrl} className="w-[80%] opacity-50 transform -rotate-12" alt="" />
            ) : null}
          </div>
        )}

        {/* --- HEADER --- */}
        <div 
            className={`flex mb-8 relative z-10 ${
              theme.header.layout === 'CENTERED' ? 'flex-col items-center text-center' : 
              theme.header.layout === 'MINIMAL' ? 'flex-row items-center justify-between border-b pb-4' : 
              theme.header.layout === 'BOLD_STRIP' ? 'flex-row justify-between items-center text-white p-8 -mx-[10mm] -mt-[10mm] mb-10' : 
              'flex-row justify-between items-start'
            }`}
            style={theme.header.layout === 'BOLD_STRIP' ? bgPrimary : { backgroundColor: theme.palette.backgroundHeader }}
          >
             {theme.header.layout === 'BOLD_STRIP' && <div className="absolute inset-0 opacity-10 bg-black mix-blend-multiply" />}

             {/* Left/Logo Area */}
             <div className={`relative z-10 ${theme.header.logoPosition === 'right' ? 'order-last' : ''} ${theme.header.logoPosition === 'center' ? 'mx-auto mb-4' : ''}`}>
               {theme.header.showLogo && <Logo />}
               {theme.header.layout !== 'BOLD_STRIP' && (
                 <div className="mt-2 text-[10px] leading-tight opacity-70">
                    <p className="font-bold">{company.name}</p>
                    <p>{company.contact.address}</p>
                 </div>
               )}
             </div>

             {/* Right/Title Area */}
             <div className={`relative z-10 ${theme.header.layout === 'CENTERED' ? 'mt-4' : 'text-right'}`}>
                <h1 className="text-4xl font-black uppercase tracking-tighter" style={theme.header.layout === 'BOLD_STRIP' ? {color: 'white'} : headingStyle}>
                  {theme.header.customTitle}
                </h1>
                <p className="font-mono text-sm font-bold opacity-70">#{data.id}</p>
                <div className="mt-2 text-[10px] font-bold opacity-80">
                   <p>Date: {data.date}</p>
                   <p>Valid: {data.validity}</p>
                </div>
             </div>
          </div>

        {/* --- BILL TO & INFO --- */}
        <div className="grid grid-cols-2 gap-8 mb-8 relative z-10">
            {/* Bill To */}
            <div>
                <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 border-b border-slate-100 pb-1">Bill To</h3>
                <div className="pl-2 border-l-2" style={borderPrimary}>
                    <p className="text-lg font-bold leading-none mb-2" style={headingStyle}>{data.clientName}</p>
                    <p className="text-xs opacity-80 whitespace-pre-line leading-relaxed mb-3">
                        {data.clientAddress || 'Address not provided'}
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {data.clientVat && theme.content.showVat && (
                            <span className="inline-flex items-center gap-1 text-[9px] font-bold bg-slate-50 px-2 py-1 rounded border border-slate-200 text-slate-600">
                                <Hash size={10} /> VAT: {data.clientVat}
                            </span>
                        )}
                        {data.clientCr && theme.content.showCr && (
                            <span className="inline-flex items-center gap-1 text-[9px] font-bold bg-slate-50 px-2 py-1 rounded border border-slate-200 text-slate-600">
                                <ShieldCheck size={10} /> CR: {data.clientCr}
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* Project Details / Salesman */}
            <div className="text-right flex flex-col items-end">
                <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 border-b border-slate-100 pb-1 w-full">Context</h3>
                <p className="text-[10px] font-bold uppercase tracking-widest mb-1 opacity-50">Prepared By</p>
                <p className="text-sm font-bold">{data.salesman || "Admin"}</p>
                <p className="text-xs opacity-70">{company.contact.email}</p>
                
                {scopeOfWork && (
                   <div className="mt-4 bg-slate-50 p-3 rounded-lg border border-slate-100 w-full text-left">
                      <p className="text-[9px] font-bold uppercase text-slate-400 mb-1">Scope Summary</p>
                      <p className="text-[10px] italic opacity-80 line-clamp-3">{scopeOfWork}</p>
                   </div>
                )}
            </div>
        </div>

        {/* --- TABLE --- */}
        <div className="flex-1 relative z-10 mt-4">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr style={theme.content.tableStyle === 'GRID' ? { backgroundColor: theme.palette.secondary, border: `1px solid ${theme.palette.secondary}` } : { borderBottom: `2px solid ${primaryColor}` }}>
                        <th className="py-2 px-2 text-[10px] font-black uppercase" style={{ color: theme.palette.textHeading }}>Item</th>
                        <th className="py-2 px-2 text-[10px] font-black uppercase text-center w-24" style={{ color: theme.palette.textHeading }}>Qty</th>
                        <th className="py-2 px-2 text-[10px] font-black uppercase text-right w-32" style={{ color: theme.palette.textHeading }}>Price</th>
                        <th className="py-2 px-2 text-[10px] font-black uppercase text-right w-32" style={{ color: theme.palette.textHeading }}>Total</th>
                    </tr>
                </thead>
                <tbody className="text-sm">
                    {data.items.map((item, i) => (
                        <tr 
                          key={i} 
                          className={theme.content.tableStyle === 'STRIPED' && i % 2 !== 0 ? 'bg-slate-50' : ''}
                          style={theme.content.tableStyle === 'GRID' ? { border: '1px solid #e2e8f0' } : { borderBottom: '1px solid #f1f5f9' }}
                        >
                            <td className="py-3 px-2 align-top">
                                <p className="font-bold" style={{ color: theme.palette.textHeading }}>{item.title}</p>
                                {item.description && (
                                    <p className="text-[10px] opacity-70 mt-1 leading-relaxed">{item.description}</p>
                                )}
                            </td>
                            <td className="py-3 px-2 text-center font-bold align-top">{item.qty}</td>
                            <td className="py-3 px-2 text-right font-mono opacity-80 align-top">{item.price.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                            <td className="py-3 px-2 text-right font-mono font-bold align-top" style={textPrimary}>{(item.qty * item.price).toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

        {/* --- TOTALS & FOOTER --- */}
        <div className="mt-8 mb-8 relative z-10">
            <div className="flex items-start justify-between gap-12">
                
                {/* Left: Bank & Signature */}
                <div className="flex-1">
                    {theme.footer.showBankDetails && company.bank && (
                        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 max-w-sm mb-6">
                            <div className="flex items-center gap-2 mb-3" style={textPrimary}>
                                <Building2 size={14} />
                                <span className="text-[10px] font-black uppercase tracking-widest">Bank Details</span>
                            </div>
                            <div className="space-y-1 text-xs opacity-80">
                                <div className="flex justify-between">
                                    <span className="opacity-70">Bank:</span>
                                    <span className="font-bold">{company.bank.name}</span>
                                </div>
                                <div className="flex justify-between pt-1 mt-1 border-t border-slate-200">
                                    <span className="opacity-70">IBAN:</span>
                                    <span className="font-mono font-bold tracking-tight">{company.bank.iban}</span>
                                </div>
                            </div>
                        </div>
                    )}
                    
                    {theme.footer.showSignature && (
                      <div className="mt-8 pt-8 w-48 border-t border-slate-400">
                          <p className="text-[10px] font-bold uppercase tracking-widest mb-1 opacity-60">Authorized Signature</p>
                          <p className="text-sm font-bold">{company.name}</p>
                      </div>
                    )}
                </div>

                {/* Right: Totals */}
                <div className="w-72 space-y-3">
                    <div className="flex justify-between text-xs font-bold opacity-70">
                        <span>Subtotal</span>
                        <span className="font-mono">{subtotal.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold opacity-70">
                        <span>VAT (15%)</span>
                        <span className="font-mono">{vat.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                    </div>
                    
                    <div className="mt-4 p-4 rounded-lg text-white" style={bgPrimary}>
                        <div className="flex justify-between items-end">
                            <span className="text-[10px] font-black uppercase tracking-widest opacity-80">Grand Total</span>
                            <span className="text-2xl font-black tracking-tight">
                                <span className="text-sm align-top font-bold opacity-70 mr-1">SAR</span>
                                {total.toLocaleString(undefined, {minimumFractionDigits: 2})}
                            </span>
                        </div>
                    </div>
                    
                    <div className="pt-4 flex justify-end opacity-70">
                        <Barcode value={data.id} width={1.2} height={35} displayValue={false} background="transparent" lineColor={primaryColor} />
                    </div>
                </div>
            </div>
        </div>

        {/* --- BOTTOM STRIP --- */}
        <div className="mt-auto bg-slate-50 border-t border-slate-200 py-4 relative z-10 -mx-[10mm] px-[10mm]">
            {theme.footer.showTerms && (
                <div className="text-[9px] opacity-60 leading-relaxed font-medium">
                    <span className="font-bold uppercase mr-2">Terms:</span>
                    {theme.footer.customFooterNote || data.terms || "Standard Terms & Conditions Apply."}
                </div>
            )}
            <div className="absolute bottom-0 left-0 w-full h-1.5" style={bgPrimary} />
        </div>
      </div>
    );
  }
);

export default QuotationTemplate;
