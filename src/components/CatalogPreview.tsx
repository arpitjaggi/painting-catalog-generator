import React from 'react';
import { useApp } from '../store/AppContext';
import { Printer, ArrowLeft } from 'lucide-react';
import type { PaintingItem } from '../types';

export const CatalogPreview: React.FC = () => {
  const { items, template, setActiveTab } = useApp();
  const { layout, brand, typography, itemCard, orientation } = template;

  const getPageDimensions = () => {
    switch (orientation) {
      case 'landscape_1920x1080':
        return 'aspect-video w-full max-w-[1280px]'; // Screen
      case 'portrait_A4':
        return 'aspect-[1/1.414] w-full max-w-[210mm]'; // A4
      case 'square_1_1':
        return 'aspect-square w-full max-w-[800px]';
      default:
        return 'aspect-[1/1.414] w-full max-w-[210mm]';
    }
  };

  const getAspectRatioClass = (ratio: string) => {
    switch (ratio) {
      case '1:1': return 'aspect-square';
      case '4:3': return 'aspect-[4/3]';
      case '3:4': return 'aspect-[3/4]';
      case '16:9': return 'aspect-video';
      default: return 'aspect-square';
    }
  };

  // Chunk items into pages
  const pages: PaintingItem[][] = [];
  for (let i = 0; i < items.length; i += layout.itemsPerPage) {
    pages.push(items.slice(i, i + layout.itemsPerPage));
  }

  // Cover Page (Page 0) - Optional but good for aesthetics
  const renderCoverPage = () => (
    <div className={`bg-white shadow-2xl mx-auto mb-12 overflow-hidden relative flex flex-col items-center justify-center text-center p-12 page-break print:shadow-none print:w-full print:h-screen print:mb-0 ${getPageDimensions()}`}
      style={{ backgroundColor: typography.backgroundColor }}
    >
      <div className="absolute top-0 left-0 w-full h-2 bg-indigo-600 print:bg-black" style={{ backgroundColor: typography.primaryColor }} />
      
      <div className="z-10 max-w-2xl flex flex-col items-center">
        {brand.logo && (
          <img src={brand.logo} alt="Logo" className="h-24 object-contain mb-8" />
        )}
        
        <h1 className="text-6xl font-bold mb-4" style={{ fontFamily: typography.headingFont, color: typography.primaryColor }}>
          {brand.title}
        </h1>
        <p className="text-2xl mb-12 opacity-80" style={{ fontFamily: typography.bodyFont, color: typography.secondaryColor }}>
          {brand.subtitle}
        </p>
        
        {items.length > 0 && (
          <div className={`w-64 mx-auto mb-12 shadow-xl rotate-3 border-4 border-white ${getAspectRatioClass(itemCard.aspectRatio || '1:1')}`}>
            <img src={items[0].imageReference} className="w-full h-full object-cover" alt="Cover" />
          </div>
        )}

        <div className="mt-12 pt-12 border-t w-48 mx-auto" style={{ borderColor: typography.secondaryColor }}>
           <p className="uppercase tracking-widest text-sm font-semibold" style={{ fontFamily: typography.bodyFont }}>
             {brand.name}
           </p>
           <p className="text-sm mt-2 opacity-60">{new Date().getFullYear()} Collection</p>
        </div>
      </div>
    </div>
  );

  const renderContentPage = (pageItems: PaintingItem[], pageIndex: number) => {
    // Determine header layout based on logo position
    const isTopLogo = brand.logoPosition.startsWith('top');
    const logoAlign = brand.logoPosition.split('-')[1]; // left, center, right
    
    // Flex justification for header elements
    const getHeaderJustify = () => {
       if (logoAlign === 'center') return 'justify-center';
       if (logoAlign === 'right') return 'justify-between flex-row-reverse';
       return 'justify-between';
    };

    return (
      <div 
        key={pageIndex}
        className={`bg-white shadow-2xl mx-auto mb-12 overflow-hidden relative flex flex-col p-8 md:p-12 page-break print:shadow-none print:w-full print:h-screen print:mb-0 ${getPageDimensions()}`}
        style={{ backgroundColor: typography.backgroundColor }}
      >
        {/* Header */}
        <div className={`flex items-center mb-8 pb-4 border-b shrink-0 ${getHeaderJustify()}`} style={{ borderColor: typography.secondaryColor + '33' }}>
           {isTopLogo && brand.logo ? (
             <div className="flex items-center gap-4">
                <img src={brand.logo} className="h-10 object-contain" alt="Logo" />
                {logoAlign !== 'center' && <span className="text-xs uppercase tracking-widest font-semibold" style={{ color: typography.secondaryColor }}>{brand.name}</span>}
             </div>
           ) : (
             <span className="text-xs uppercase tracking-widest font-semibold" style={{ color: typography.secondaryColor }}>{brand.name}</span>
           )}
           
           {(logoAlign !== 'right' || !isTopLogo) && (
              <span className="text-xs text-gray-400">Page {pageIndex + 1}</span>
           )}
        </div>

        {/* Grid */}
        <div 
          className="grid flex-1 content-start"
          style={{ 
            gridTemplateColumns: `repeat(${layout.columns}, minmax(0, 1fr))`,
            gap: `${layout.gap * 4}px`,
            gridAutoRows: 'min-content' // Helps in landscape to not stretch items unnecessarily
          }}
        >
          {pageItems.map((item) => (
            <div key={item.id} className={`flex flex-col min-h-0 ${itemCard.alignment === 'center' ? 'items-center' : itemCard.alignment === 'right' ? 'items-end' : 'items-start'}`}>
              <div 
                className={`w-full relative mb-4 overflow-hidden ${itemCard.showBorder ? 'border-4' : ''} ${getAspectRatioClass(itemCard.aspectRatio || '1:1')}`}
                style={{ 
                  borderColor: typography.primaryColor 
                }}
              >
                <img 
                  src={item.imageReference} 
                  className="w-full h-full"
                  style={{ objectFit: itemCard.fit }}
                  alt={item.title} 
                />
              </div>
              
              <div 
                className={`space-y-1 w-full text-${itemCard.textAlignment || 'left'}`}
              >
                {itemCard.fields.includes('title') && (
                  <h3 className="text-lg font-bold leading-tight" style={{ fontFamily: typography.headingFont, color: typography.primaryColor }}>
                    {item.title || 'Untitled'}
                  </h3>
                )}
                {itemCard.fields.includes('artist') && item.artist && (
                  <p className="text-sm" style={{ fontFamily: typography.bodyFont, color: typography.secondaryColor }}>{item.artist}</p>
                )}
                <div className="text-xs opacity-70 mt-2 space-y-0.5" style={{ fontFamily: typography.bodyFont, color: typography.secondaryColor }}>
                  {itemCard.fields.includes('medium') && item.medium && <p>{item.medium}</p>}
                  {itemCard.fields.includes('size') && item.size && <p>{item.size}</p>}
                </div>
                
                <div className={`mt-3 flex items-center gap-4 w-full ${itemCard.textAlignment === 'center' ? 'justify-center' : itemCard.textAlignment === 'right' ? 'justify-end' : 'justify-between'}`}>
                   {itemCard.fields.includes('price') && item.price && (
                      <span className="font-semibold text-md" style={{ color: typography.primaryColor }}>
                         {typography.defaultCurrency || item.currency || '₹'} {item.price}
                      </span>
                   )}
                   {itemCard.fields.includes('availability') && item.availability && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 uppercase tracking-wide">
                        {item.availability}
                      </span>
                   )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-auto pt-8 flex justify-between items-end text-xs opacity-60 shrink-0 relative" style={{ color: typography.secondaryColor }}>
          <div>
            {(brand.footer?.leftText || []).map((text: string, idx: number) => (
              <p key={idx}>{text}</p>
            ))}
          </div>
          
          {brand.footer?.showLogo && brand.logo && (
             <div className={`absolute ${
               brand.footer.logoPosition === 'left' ? 'left-0' :
               brand.footer.logoPosition === 'right' ? 'right-0' :
               'left-1/2 -translate-x-1/2'
             } bottom-0`}>
               <img src={brand.logo} className="h-8 object-contain" alt="Logo" />
             </div>
          )}

          <div className="text-right">
            {(brand.footer?.rightText || []).map((text: string, idx: number) => (
              <p key={idx}>{text}</p>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-gray-500 min-h-screen pb-32 pt-8 print:bg-white print:p-0 print:min-h-0 print:overflow-visible h-auto">
      {/* Controls */}
      <div className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 p-4 shadow-sm z-40 print:hidden flex justify-between items-center">
        <div className="flex items-center gap-4">
          <button onClick={() => setActiveTab('items')} className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
            <ArrowLeft className="w-5 h-5" /> Back to Editor
          </button>
          <h2 className="text-xl font-bold text-gray-900">Catalog Preview</h2>
        </div>
        <div className="flex gap-4">
          <div className="text-sm text-gray-500 flex items-center">
            {items.length} items • {pages.length + 1} pages
          </div>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 shadow-sm"
          >
            <Printer className="w-4 h-4" /> Export / Print PDF
          </button>
        </div>
      </div>
      
      {/* Helpful Hint */}
      <div className="fixed top-20 right-4 bg-yellow-50 border border-yellow-200 p-3 rounded-lg shadow-sm text-xs text-yellow-800 max-w-xs z-30 print:hidden">
         <strong>Tip:</strong> If export fails, ensure "Save as PDF" is selected in the print dialog and "Background graphics" is enabled.
      </div>

      <div className="container mx-auto mt-20 print:mt-0 print:w-full print:max-w-none print:m-0">
        {renderCoverPage()}
        {pages.map((pageItems, index) => renderContentPage(pageItems, index))}
      </div>
    </div>
  );
};
