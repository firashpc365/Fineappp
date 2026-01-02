
export type FontType = 'inter' | 'roboto' | 'playfair' | 'mono' | 'serif' | 'sans';
export type CoreTemplate = 'JAG' | 'ELITEPRO' | 'SITE' | 'RIGHT';

export interface QuotationTheme {
  core: CoreTemplate;
  
  branding: {
    primaryColor: string; // Hex code
    secondaryColor: string;
    logoUrl: string | null;
    logoPosition: 'left' | 'center' | 'right';
    logoSize: number; // Percentage
  };

  typography: {
    headerFont: FontType;
    bodyFont: FontType;
    baseSize: number; // px
  };

  layout: {
    headerStyle: 'standard' | 'minimal' | 'centered' | 'industrial' | 'block';
    tableStyle: 'grid' | 'clean' | 'striped';
    showWatermark: boolean;
    watermarkText: string;
    watermarkOpacity: number;
    orientation: 'portrait' | 'landscape';
  };

  footer: {
    showSignature: boolean;
    showBankDetails: boolean;
    customTerms: string;
  };
}

export const DEFAULT_THEME: QuotationTheme = {
  core: 'ELITEPRO',
  branding: {
    primaryColor: '#0D9488', // Teal
    secondaryColor: '#F1F5F9',
    logoUrl: null,
    logoPosition: 'left',
    logoSize: 40,
  },
  typography: {
    headerFont: 'inter',
    bodyFont: 'inter',
    baseSize: 12,
  },
  layout: {
    headerStyle: 'standard',
    tableStyle: 'striped',
    showWatermark: false,
    watermarkText: 'DRAFT',
    watermarkOpacity: 10,
    orientation: 'portrait',
  },
  footer: {
    showSignature: true,
    showBankDetails: true,
    customTerms: 'Standard Terms & Conditions apply.',
  }
};
