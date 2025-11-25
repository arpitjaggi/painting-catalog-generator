export type OrientationMode = 'landscape_1920x1080' | 'portrait_A4' | 'square_1_1';

export interface FooterSettings {
  leftText: string[];
  rightText: string[];
  showLogo: boolean;
  logoPosition: 'left' | 'center' | 'right';
}

export interface BrandDetails {
  title: string;
  subtitle: string;
  name: string;
  logo?: string; // Base64 or URL
  logoPosition: 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-right';
  contact: {
    address: string;
    phone: string;
    email: string;
    website: string;
    socials: string[];
  };
  footer?: FooterSettings;
}

export interface TemplateSettings {
  brand: BrandDetails;
  orientation: OrientationMode;
  layout: {
    itemsPerPage: number;
    columns: number;
    gap: number;
  };
  typography: {
    headingFont: string;
    bodyFont: string;
    primaryColor: string;
    secondaryColor: string;
    backgroundColor: string;
    defaultCurrency?: string;
  };
  itemCard: {
    showBorder: boolean;
    fit: 'cover' | 'contain';
    fields: string[]; // Order of fields
    alignment: 'left' | 'center' | 'right'; // Flex alignment (block)
    textAlignment: 'left' | 'center' | 'right' | 'justify'; // Text content alignment
    aspectRatio: '1:1' | '4:3' | '3:4' | '16:9';
  };
}

export interface PaintingItem {
  id: string;
  imageReference: string; // URL or filename
  sku: string;
  title: string;
  artist: string;
  collection: string;
  size: string;
  medium: string;
  price: string;
  currency: string;
  availability: string;
  description: string;
  imageBase64?: string; // Optional: base64-encoded image for AI processing
  mimeType?: string; // Optional: MIME type of the image
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'ai';
  text: string;
  timestamp: number;
}
