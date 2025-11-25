import React, { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { PaintingItem, TemplateSettings } from '../types';
import { generateBatchTitles } from '../services/geminiService';

const defaultTemplate: TemplateSettings = {
  brand: {
    title: 'New Collection 2024',
    subtitle: 'Curated by ArtGallery',
    name: 'ArtGallery',
    logo: '',
    logoPosition: 'top-center',
    contact: {
      address: '123 Art St, Design City',
      phone: '+1 234 567 890',
      email: 'hello@artgallery.com',
      website: 'www.artgallery.com',
      socials: ['@artgallery'],
    },
    footer: {
      leftText: ['www.artgallery.com', 'hello@artgallery.com'],
      rightText: ['123 Art St, Design City', '+1 234 567 890'],
      showLogo: false,
      logoPosition: 'center',
    },
  },
  orientation: 'portrait_A4',
  layout: {
    itemsPerPage: 4,
    columns: 2,
    gap: 4,
  },
  typography: {
    headingFont: 'Playfair Display',
    bodyFont: 'Inter',
    primaryColor: '#1a1a1a',
    secondaryColor: '#6b7280',
    backgroundColor: '#ffffff',
    defaultCurrency: '₹',
  },
  itemCard: {
    showBorder: false,
    fit: 'cover',
    alignment: 'left',
    textAlignment: 'left',
    aspectRatio: '1:1',
    fields: ['title', 'artist', 'medium', 'size', 'price', 'availability'],
  },
};

interface AppState {
  items: PaintingItem[];
  template: TemplateSettings;
  isAIProcessing: boolean;
  activeTab: 'template' | 'items' | 'preview';
}

interface AppContextType extends AppState {
  setItems: (items: PaintingItem[]) => void;
  updateItem: (id: string, updates: Partial<PaintingItem>) => void;
  setTemplate: (settings: TemplateSettings) => void;
  addItems: (newItems: PaintingItem[]) => void;
  removeItems: (ids: string[]) => void;
  generateTitles: () => Promise<void>;
  setActiveTab: (tab: 'template' | 'items' | 'preview') => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<PaintingItem[]>([]);
  const [template, setTemplate] = useState<TemplateSettings>(defaultTemplate);
  const [isAIProcessing, setIsAIProcessing] = useState(false);
  const [activeTab, setActiveTab] = useState<'template' | 'items' | 'preview'>('items');

  const addItems = useCallback((newItems: PaintingItem[]) => {
    // Normalize currency to Rupee symbol
    const normalizedItems = newItems.map(item => ({
      ...item,
      currency: '₹'
    }));
    setItems((prev) => [...prev, ...normalizedItems]);
  }, []);

  const removeItems = useCallback((ids: string[]) => {
    setItems((prev) => prev.filter((item) => !ids.includes(item.id)));
  }, []);

  const updateItem = useCallback((id: string, updates: Partial<PaintingItem>) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  }, []);

  const generateTitles = useCallback(async () => {
    if (items.length === 0) return;
    
    setIsAIProcessing(true);

    try {
      // 1. Prepare data - extract base64 from items (already stored during upload)
      const itemsWithBase64 = items
        .filter(item => item.imageBase64) // Only include items with base64 data
        .map(item => {
          const base64Data = item.imageBase64!.includes(',') 
            ? item.imageBase64!.split(',')[1] // Extract after data:image/...;base64,
            : item.imageBase64!; // Already clean base64
          return {
            id: item.id,
            imageBase64: base64Data,
            mimeType: item.mimeType || 'image/jpeg'
          };
        });

      if (itemsWithBase64.length === 0) {
        throw new Error("No items with images to process. Please upload images first.");
      }

      // 2. Call Service
      const newTitles = await generateBatchTitles(itemsWithBase64);

      // 3. Update items
      setItems(prev => prev.map(item => {
        const match = newTitles.find(t => t.id === item.id);
        return match ? { ...item, title: match.title } : item;
      }));

    } catch (error: any) {
        console.error("[generateTitles] Error:", error);
    } finally {
      setIsAIProcessing(false);
    }
  }, [items]);

  return (
    <AppContext.Provider
      value={{
        items,
        template,
        isAIProcessing,
        activeTab,
        setItems,
        updateItem,
        setTemplate,
        addItems,
        removeItems,
        generateTitles,
        setActiveTab,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
